"use strict";

(function () {
  const MAX_LIVE_QUESTIONS = 50;
  const hostSessionStorageKey = "mcqLiveQuizHostSession";
  const hostAnswerStoragePrefix = "mcqLiveQuizAnswerKey:";

  let selectedBankQuestionIds = new Set();
  let hostSessionId = null;
  let hostSession = null;
  let hostAnswerKey = [];
  let hostPlayers = [];
  let hostAnswers = [];
  let hostUnsubscribers = [];
  let hostTimer = null;
  let hostAdvancePending = false;
  let hostDeadlineBlocked = false;

  function getElement(id) {
    return document.getElementById(id);
  }

  function setStatus(message) {
    const status = getElement("liveQuizSetupStatus");
    if (status) status.textContent = message;
  }

  function validQuestion(question) {
    if (!question || typeof question.question !== "string") return false;
    if (!Array.isArray(question.options) || question.options.length < 2 || question.options.length > 10) {
      return false;
    }

    const correct = Number(question.correct);
    return question.question.trim().length > 0 &&
      question.options.every(option => String(option || "").trim().length > 0) &&
      Number.isInteger(correct) &&
      correct >= 0 &&
      correct < question.options.length;
  }

  function normalizeQuestion(question) {
    if (!validQuestion(question)) return null;

    return {
      id: question.id || "",
      question: String(question.question).trim(),
      options: question.options.map(option => String(option).trim()),
      correct: Number(question.correct),
      explanation: String(question.explanation || ""),
      category: String(question.category || ""),
      subject: String(question.subject || ""),
      chapter: String(question.chapter || question.topic || question.subcategory || "")
    };
  }

  function initializeSubjects() {
    const select = getElement("liveQuizSubject");
    if (!select || !Array.isArray(NCSM_SUBJECTS)) return;

    select.innerHTML = NCSM_SUBJECTS.map(subject =>
      `<option value="${escapeHTML(subject)}">${escapeHTML(subject)}</option>`
    ).join("");

    renderChapters();
  }

  function renderChapters() {
    const subjectSelect = getElement("liveQuizSubject");
    const container = getElement("liveQuizChapterList");
    if (!subjectSelect || !container) return;

    const chapters = NCSM_CHAPTERS[subjectSelect.value] || [];
    if (!chapters.length) {
      container.innerHTML = `<p class="form-hint">No chapters are configured for this subject.</p>`;
      return;
    }

    container.innerHTML = chapters.map((chapter, index) => {
      const id = `liveQuizChapter${index}`;
      return `
        <label class="live-quiz-chapter-option" for="${id}">
          <input id="${id}" type="checkbox" value="${escapeHTML(chapter)}" data-live-quiz-chapter>
          <span>${escapeHTML(chapter)}</span>
        </label>
      `;
    }).join("");
  }

  function renderSourcePanel() {
    const source = getElement("liveQuizSource")?.value || "random";
    [
      ["random", "liveQuizRandomSource"],
      ["bank", "liveQuizBankSource"],
      ["custom", "liveQuizCustomSource"]
    ].forEach(([value, id]) => {
      const panel = getElement(id);
      if (panel) panel.classList.toggle("hidden", source !== value);
    });
  }

  function renderQuestionBank() {
    const container = getElement("liveQuizBankQuestionList");
    const search = (getElement("liveQuizBankSearch")?.value || "").trim().toLowerCase();
    if (!container) return;

    const questions = (Array.isArray(allQuestions) ? allQuestions : [])
      .filter(question => validQuestion(question))
      .filter(question => {
        const searchText = [
          question.question,
          question.category,
          question.subject,
          question.chapter,
          question.topic
        ].join(" ").toLowerCase();
        return searchText.includes(search);
      });

    if (!questions.length) {
      container.innerHTML = `<p class="form-hint">No matching questions with valid options were found.</p>`;
      updateBankSelectionCount();
      return;
    }

    container.innerHTML = questions.map(question => {
      const id = String(question.id || "");
      const meta = [question.category, question.subject, question.chapter || question.topic]
        .filter(Boolean)
        .map(value => escapeHTML(value))
        .join(" · ");

      return `
        <label class="live-quiz-bank-question">
          <input type="checkbox" data-live-bank-question="${escapeHTML(id)}"
            ${selectedBankQuestionIds.has(id) ? "checked" : ""}>
          <span>
            <strong>${escapeHTML(question.question || "Untitled question")}</strong>
            <small>${meta || "Question bank"}</small>
          </span>
        </label>
      `;
    }).join("");

    updateBankSelectionCount();
  }

  function updateBankSelectionCount() {
    const counter = getElement("liveQuizBankSelectionCount");
    if (counter) {
      counter.textContent = `${selectedBankQuestionIds.size} selected. Select up to ${MAX_LIVE_QUESTIONS} questions.`;
    }
  }

  function getSelectedQuestions() {
    const source = getElement("liveQuizSource")?.value || "random";
    let questions = [];

    if (source === "random") {
      const selectedChapters = Array.from(
        document.querySelectorAll("[data-live-quiz-chapter]:checked")
      ).map(input => input.value);
      const subject = getElement("liveQuizSubject")?.value || "";
      const requestedCount = Number(getElement("liveQuizQuestionCount")?.value);

      if (!selectedChapters.length) {
        throw new Error("Select at least one chapter for the randomized quiz.");
      }

      if (!Number.isInteger(requestedCount) || requestedCount < 1 || requestedCount > MAX_LIVE_QUESTIONS) {
        throw new Error(`Choose between 1 and ${MAX_LIVE_QUESTIONS} questions.`);
      }

      questions = (Array.isArray(allQuestions) ? allQuestions : [])
        .filter(question =>
          question.category === "NCSM" &&
          question.subject === subject &&
          selectedChapters.includes(question.chapter) &&
          validQuestion(question)
        );

      for (let index = questions.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [questions[index], questions[randomIndex]] = [questions[randomIndex], questions[index]];
      }

      if (!questions.length) {
        throw new Error("No valid questions were found in the selected chapters.");
      }

      if (questions.length < requestedCount) {
        showToast(
          "Fewer Questions Available",
          `Only ${questions.length} valid questions were found. The room will use those questions.`,
          "info"
        );
      }

      questions = questions.slice(0, requestedCount);
    } else if (source === "bank") {
      questions = (Array.isArray(allQuestions) ? allQuestions : [])
        .filter(question => selectedBankQuestionIds.has(String(question.id || "")) && validQuestion(question));

      if (!questions.length) {
        throw new Error("Select at least one valid question from the question bank.");
      }
    } else {
      const raw = (getElement("liveQuizCustomQuestions")?.value || "").trim();
      if (!raw) throw new Error("Add at least one room-only question as JSON.");

      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch (error) {
        throw new Error("The room-only questions are not valid JSON.");
      }

      if (!Array.isArray(parsed) || parsed.length < 1 || parsed.length > MAX_LIVE_QUESTIONS) {
        throw new Error(`Enter a JSON array containing 1–${MAX_LIVE_QUESTIONS} questions.`);
      }

      questions = parsed.map((question, index) => {
        const normalized = normalizeQuestion(question);
        if (!normalized) {
          throw new Error(`Custom question ${index + 1} needs a question, 2–10 non-empty options, and a valid zero-based correct index.`);
        }
        return normalized;
      });
    }

    const normalized = questions.map(normalizeQuestion);
    if (normalized.some(question => !question)) {
      throw new Error("One or more selected questions do not have valid options or an answer key.");
    }

    if (normalized.length > MAX_LIVE_QUESTIONS) {
      throw new Error(`A live quiz can contain at most ${MAX_LIVE_QUESTIONS} questions.`);
    }

    return normalized;
  }

  function createJoinCode() {
    const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const values = new Uint32Array(6);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(values);
    } else {
      for (let index = 0; index < values.length; index += 1) {
        values[index] = Math.floor(Math.random() * 0xffffffff);
      }
    }
    return Array.from(values, value => characters[value % characters.length]).join("");
  }

  async function getUniqueJoinCode() {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const code = createJoinCode();
      const matches = await db.collection("liveQuizSessions")
        .where("joinCode", "==", code)
        .limit(1)
        .get();
      if (matches.empty) return code;
    }
    throw new Error("A unique room code could not be generated. Try creating the room again.");
  }

  function publicQuestion(question) {
    return {
      question: question.question,
      options: question.options,
      category: question.category,
      subject: question.subject,
      chapter: question.chapter
    };
  }

  async function createRoom(event) {
    event.preventDefault();
    if (!db || !currentAdmin) {
      setStatus("The administrator session or Firebase connection is not ready.");
      return;
    }

    const createButton = getElement("createLiveQuizBtn");
    if (createButton) createButton.disabled = true;
    setStatus("Creating room…");

    try {
      const questions = getSelectedQuestions();
      const joinCode = await getUniqueJoinCode();
      const title = (getElement("liveQuizTitle")?.value || "").trim() || "Live quiz";
      const seconds = Number(getElement("liveQuizSeconds")?.value) || 20;
      const roomData = {
        title,
        joinCode,
        createdBy: currentAdmin.uid,
        status: "lobby",
        currentQuestionIndex: -1,
        questionDurationSeconds: seconds,
        questionDeadlineAt: null,
        questions: questions.map(publicQuestion),
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        startedAt: null,
        finishedAt: null
      };

      const roomRef = await db.collection("liveQuizSessions").add(roomData);
      hostSessionId = roomRef.id;
      hostAnswerKey = questions.map(question => question.correct);

      try {
        sessionStorage.setItem(hostSessionStorageKey, hostSessionId);
        sessionStorage.setItem(hostAnswerStoragePrefix + hostSessionId, JSON.stringify(hostAnswerKey));
      } catch (storageError) {
        console.warn("Live quiz host recovery is unavailable in this browser session.", storageError);
        showToast(
          "Host Recovery Unavailable",
          "The room will work in this tab, but reloading may stop host scoring.",
          "error"
        );
      }

      setStatus("");
      attachHostSession(hostSessionId);
      showToast("Live Room Created", `Students can join with code ${joinCode}.`, "success");
    } catch (error) {
      console.error("Could not create the live quiz room.", error);
      setStatus(error.message || "Could not create the room. Check the Firebase connection and try again.");
      showToast("Room Not Created", error.message || "Check the Firebase connection and try again.", "error");
    } finally {
      if (createButton) createButton.disabled = false;
    }
  }

  function clearHostListeners() {
    hostUnsubscribers.forEach(unsubscribe => {
      if (typeof unsubscribe === "function") unsubscribe();
    });
    hostUnsubscribers = [];
    if (hostTimer) window.clearInterval(hostTimer);
    hostTimer = null;
  }

  function attachHostSession(sessionId) {
    if (!db || !sessionId) return;
    clearHostListeners();
    hostSessionId = sessionId;

    const roomRef = db.collection("liveQuizSessions").doc(sessionId);
    const playersRef = roomRef.collection("players");
    const answersRef = roomRef.collection("answers");

    hostUnsubscribers.push(roomRef.onSnapshot(snapshot => {
      if (!snapshot.exists) {
        setStatus("This room is no longer available.");
        return;
      }
      const previousDeadline = timestampToMilliseconds(hostSession?.questionDeadlineAt);
      hostSession = { id: snapshot.id, ...snapshot.data() };
      if (timestampToMilliseconds(hostSession.questionDeadlineAt) !== previousDeadline) {
        hostDeadlineBlocked = false;
      }
      renderHostSession();
      updateHostScores();
    }, error => {
      console.error("Live quiz room listener failed.", error);
      showToast("Live Room Connection Lost", "Room updates could not be received.", "error");
    }));

    hostUnsubscribers.push(playersRef.onSnapshot(snapshot => {
      hostPlayers = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      renderHostSession();
      updateHostScores();
    }, error => {
      console.error("Live quiz participant listener failed.", error);
      showToast("Participant Updates Unavailable", "The live participant list could not be loaded.", "error");
    }));

    hostUnsubscribers.push(answersRef.onSnapshot(snapshot => {
      hostAnswers = snapshot.docs.map(doc => doc.data());
      updateHostScores();
    }, error => {
      console.error("Live quiz answer listener failed.", error);
      showToast("Answer Updates Unavailable", "The host could not receive live answers.", "error");
    }));

    hostTimer = window.setInterval(checkHostDeadline, 500);
  }

  function timestampToMilliseconds(value) {
    if (value && typeof value.toMillis === "function") return value.toMillis();
    if (value instanceof Date) return value.getTime();
    if (typeof value === "number") return value;
    return 0;
  }

  function getHostRemainingSeconds() {
    if (!hostSession || hostSession.status !== "active") return null;
    const deadline = timestampToMilliseconds(hostSession.questionDeadlineAt);
    if (!deadline) return null;
    return Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  }

  function checkHostDeadline() {
    if (!hostSession || hostSession.status !== "active" || hostAdvancePending || hostDeadlineBlocked) return;
    if (getHostRemainingSeconds() !== 0) return;

    advanceQuestion().catch(error => {
      console.error("Could not advance the timed live quiz.", error);
      hostDeadlineBlocked = true;
      showToast("Could Not Advance Quiz", error.message || "Check the room connection.", "error");
    });
  }

  function renderHostSession() {
    const setup = getElement("liveQuizSetupForm");
    const panel = getElement("liveQuizHostPanel");
    if (!setup || !panel || !hostSession) return;

    setup.classList.add("hidden");
    panel.classList.remove("hidden");

    setText("liveQuizHostTitle", hostSession.title || "Live quiz");
    setText("liveQuizHostCode", hostSession.joinCode || "------");
    setText("liveQuizHostPlayerCount", hostPlayers.length);

    const statusText = hostSession.status === "lobby"
      ? "Waiting for students to join"
      : hostSession.status === "active"
        ? "Quiz in progress"
        : "Quiz finished";
    setText("liveQuizHostStatus", statusText);

    const index = Number(hostSession.currentQuestionIndex);
    const questions = Array.isArray(hostSession.questions) ? hostSession.questions : [];
    const question = hostSession.status === "active" && questions[index] ? questions[index] : null;

    setText(
      "liveQuizHostQuestionCounter",
      question ? `Question ${index + 1} of ${questions.length}` : hostSession.status === "finished" ? "Room finished" : "Waiting to start"
    );
    setText("liveQuizHostTimer", getHostRemainingSeconds() === null ? "--" : `${getHostRemainingSeconds()}s`);
    setText(
      "liveQuizHostQuestionText",
      question ? question.question : hostSession.status === "finished" ? "The final leaderboard is shown below." : "Students will see the first question when you start."
    );

    const options = getElement("liveQuizHostQuestionOptions");
    if (options) {
      options.innerHTML = question
        ? question.options.map((option, optionIndex) => `
            <div class="live-quiz-host-option">
              <span>${String.fromCharCode(65 + optionIndex)}</span>
              <span>${escapeHTML(option)}</span>
            </div>
          `).join("")
        : "";
    }

    const startButton = getElement("startLiveQuizBtn");
    const nextButton = getElement("nextLiveQuizQuestionBtn");
    const finishButton = getElement("finishLiveQuizBtn");
    const anotherButton = getElement("createAnotherLiveQuizBtn");
    if (startButton) startButton.classList.toggle("hidden", hostSession.status !== "lobby");
    if (nextButton) {
      nextButton.classList.toggle("hidden", hostSession.status !== "active");
      nextButton.disabled = hostSession.status !== "active";
      nextButton.textContent = index >= questions.length - 1 ? "Finish quiz" : "Next question";
    }
    if (finishButton) finishButton.classList.toggle("hidden", hostSession.status === "finished");
    if (anotherButton) anotherButton.classList.toggle("hidden", hostSession.status !== "finished");

    renderLeaderboard("liveQuizHostLeaderboard", hostPlayers);
  }

  function renderLeaderboard(elementId, players) {
    const container = getElement(elementId);
    if (!container) return;

    const ranked = players.slice().sort((first, second) =>
      (Number(second.score) || 0) - (Number(first.score) || 0) ||
      (Number(first.totalResponseTimeMs) || 0) - (Number(second.totalResponseTimeMs) || 0) ||
      String(first.name || "").localeCompare(String(second.name || ""))
    );

    container.innerHTML = ranked.length
      ? ranked.map((player, index) => `
          <li>
            <span class="live-quiz-rank">${index + 1}</span>
            <strong>${escapeHTML(player.name || "Student")}</strong>
            <span>${Number(player.score) || 0} pts</span>
          </li>
        `).join("")
      : `<li class="live-quiz-empty-leaderboard">No students have joined yet.</li>`;
  }

  function updateHostScores() {
    if (!hostSessionId || !hostSession || !hostAnswerKey.length || !db) return;
    const stats = new Map();

    hostPlayers.forEach(player => {
      stats.set(player.userId, {
        player,
        score: 0,
        correctCount: 0,
        answeredCount: 0,
        totalResponseTimeMs: 0
      });
    });

    hostAnswers.forEach(answer => {
      const userId = answer.userId;
      const questionIndex = Number(answer.questionIndex);
      const stat = stats.get(userId);
      if (!stat || !Number.isInteger(questionIndex) || questionIndex < 0 || questionIndex >= hostAnswerKey.length) return;

      const answeredAt = timestampToMilliseconds(answer.answeredAt);
      const startedAt = timestampToMilliseconds(hostSession.questionStartTimes?.[questionIndex]);
      const deadline = timestampToMilliseconds(hostSession.questionDeadlines?.[questionIndex]);
      if (!answeredAt || !startedAt || !deadline || answeredAt > deadline) return;

      const durationMs = (Number(hostSession.questionDurationSeconds) || 20) * 1000;
      const elapsedMs = Math.max(0, Math.min(durationMs, answeredAt - startedAt));
      stat.answeredCount += 1;
      stat.totalResponseTimeMs += elapsedMs;
      if (Number(answer.selectedOption) === hostAnswerKey[questionIndex]) {
        stat.correctCount += 1;
        stat.score += 1000 + Math.max(0, Math.ceil((durationMs - elapsedMs) / 1000));
      }
    });

    stats.forEach((stat, userId) => {
      const patch = {
        score: stat.score,
        correctCount: stat.correctCount,
        answeredCount: stat.answeredCount,
        totalResponseTimeMs: stat.totalResponseTimeMs
      };
      const current = stat.player;
      const changed = Object.keys(patch).some(key => Number(current[key]) !== patch[key]);
      if (!changed) return;

      db.collection("liveQuizSessions")
        .doc(hostSessionId)
        .collection("players")
        .doc(encodeURIComponent(String(userId)))
        .set(patch, { merge: true })
        .catch(error => {
          console.error("Could not update a live quiz score.", error);
          showToast("Leaderboard Update Failed", "A participant score could not be saved.", "error");
        });
    });
  }

  async function startQuiz() {
    if (!hostSessionId || !hostSession || hostSession.status !== "lobby") return;
    const questions = Array.isArray(hostSession.questions) ? hostSession.questions : [];
    if (!questions.length) return;

    const duration = Number(hostSession.questionDurationSeconds) || 20;
    const startTime = firebase.firestore.Timestamp.fromDate(new Date());
    const deadline = firebase.firestore.Timestamp.fromDate(new Date(Date.now() + duration * 1000));
    await db.collection("liveQuizSessions").doc(hostSessionId).update({
      status: "active",
      currentQuestionIndex: 0,
      startedAt: firebase.firestore.FieldValue.serverTimestamp(),
      questionStartTimes: [startTime],
      questionDeadlines: [deadline],
      questionDeadlineAt: deadline
    });
  }

  async function advanceQuestion() {
    if (!hostSessionId || !hostSession || hostSession.status !== "active" || hostAdvancePending) return;
    hostAdvancePending = true;
    try {
      const nextIndex = Number(hostSession.currentQuestionIndex) + 1;
      const questions = Array.isArray(hostSession.questions) ? hostSession.questions : [];

      if (nextIndex >= questions.length) {
        await finishQuiz();
        return;
      }

      const duration = Number(hostSession.questionDurationSeconds) || 20;
      const questionStartTimes = Array.isArray(hostSession.questionStartTimes)
        ? hostSession.questionStartTimes.slice()
        : [];
      const questionDeadlines = Array.isArray(hostSession.questionDeadlines)
        ? hostSession.questionDeadlines.slice()
        : [];
      const startTime = firebase.firestore.Timestamp.fromDate(new Date());
      const deadline = firebase.firestore.Timestamp.fromDate(new Date(Date.now() + duration * 1000));
      questionStartTimes[nextIndex] = startTime;
      questionDeadlines[nextIndex] = deadline;
      await db.collection("liveQuizSessions").doc(hostSessionId).update({
        currentQuestionIndex: nextIndex,
        questionStartTimes,
        questionDeadlines,
        questionDeadlineAt: deadline
      });
    } finally {
      hostAdvancePending = false;
    }
  }

  async function finishQuiz() {
    if (!hostSessionId || !hostSession || hostSession.status === "finished") return;
    await db.collection("liveQuizSessions").doc(hostSessionId).update({
      status: "finished",
      finishedAt: firebase.firestore.FieldValue.serverTimestamp(),
      questionDeadlineAt: null
    });
  }

  async function resumeHostSession() {
    if (!db || !currentAdmin) return;
    let sessionId = "";
    try {
      sessionId = sessionStorage.getItem(hostSessionStorageKey) || "";
      if (!sessionId) return;
      const storedKey = sessionStorage.getItem(hostAnswerStoragePrefix + sessionId);
      if (!storedKey) {
        showToast(
          "Room Recovery Unavailable",
          "The local answer key for this room is missing; start a new room to host scoring.",
          "error"
        );
        return;
      }

      const sessionSnapshot = await db.collection("liveQuizSessions").doc(sessionId).get();
      if (!sessionSnapshot.exists) return;

      const session = sessionSnapshot.data();
      if (session.createdBy !== currentAdmin.uid || session.status === "finished") return;

      hostAnswerKey = JSON.parse(storedKey);
      if (!Array.isArray(hostAnswerKey)) return;
      attachHostSession(sessionId);
    } catch (error) {
      console.error("Could not restore the live quiz host session.", error);
      showToast("Room Recovery Failed", "Reopen the live quiz room from this browser session.", "error");
    }
  }

  function startAnotherRoom() {
    clearHostListeners();
    hostSessionId = null;
    hostSession = null;
    hostPlayers = [];
    hostAnswers = [];
    hostAnswerKey = [];
    selectedBankQuestionIds.clear();

    try {
      const previousSessionId = sessionStorage.getItem(hostSessionStorageKey);
      sessionStorage.removeItem(hostSessionStorageKey);
      if (previousSessionId) sessionStorage.removeItem(hostAnswerStoragePrefix + previousSessionId);
    } catch (error) {
      console.warn("Could not clear the previous host recovery data.", error);
    }

    getElement("liveQuizHostPanel")?.classList.add("hidden");
    getElement("liveQuizSetupForm")?.classList.remove("hidden");
    getElement("liveQuizSetupForm")?.reset();
    initializeSubjects();
    renderSourcePanel();
    renderQuestionBank();
    setStatus("");
  }

  function initialize() {
    initializeSubjects();
    renderSourcePanel();
    renderQuestionBank();

    getElement("liveQuizSource")?.addEventListener("change", renderSourcePanel);
    getElement("liveQuizSubject")?.addEventListener("change", renderChapters);
    getElement("liveQuizBankSearch")?.addEventListener("input", renderQuestionBank);
    getElement("liveQuizSetupForm")?.addEventListener("submit", createRoom);

    getElement("liveQuizBankQuestionList")?.addEventListener("change", event => {
      const checkbox = event.target.closest("[data-live-bank-question]");
      if (!checkbox) return;

      const questionId = checkbox.dataset.liveBankQuestion;
      if (checkbox.checked && selectedBankQuestionIds.size >= MAX_LIVE_QUESTIONS) {
        checkbox.checked = false;
        showToast("Question Limit Reached", `Choose no more than ${MAX_LIVE_QUESTIONS} questions.`, "error");
        return;
      }
      if (checkbox.checked) selectedBankQuestionIds.add(questionId);
      else selectedBankQuestionIds.delete(questionId);
      updateBankSelectionCount();
    });

    getElement("startLiveQuizBtn")?.addEventListener("click", () => {
      startQuiz().catch(error => {
        console.error("Could not start the live quiz.", error);
        showToast("Quiz Could Not Start", error.message || "Check the room connection.", "error");
      });
    });

    getElement("nextLiveQuizQuestionBtn")?.addEventListener("click", () => {
      advanceQuestion().catch(error => {
        console.error("Could not advance the live quiz.", error);
        showToast("Could Not Advance Quiz", error.message || "Check the room connection.", "error");
      });
    });

    getElement("finishLiveQuizBtn")?.addEventListener("click", () => {
      finishQuiz().catch(error => {
        console.error("Could not finish the live quiz.", error);
        showToast("Room Could Not Finish", error.message || "Check the room connection.", "error");
      });
    });

    getElement("createAnotherLiveQuizBtn")?.addEventListener("click", startAnotherRoom);
  }

  window.AdminLiveQuiz = {
    initialize,
    renderQuestionBank,
    resumeHostSession
  };
})();
