"use strict";

(function () {
  let roomId = null;
  let roomData = null;
  let players = [];
  let roomUnsubscribers = [];
  let countdownTimer = null;
  let answeredQuestionIndex = null;
  let answeredOptionIndex = null;
  let answerSubmitting = false;

  function getElement(id) {
    return document.getElementById(id);
  }

  function setJoinStatus(message, isError) {
    const status = getElement("liveQuizJoinStatus");
    if (!status) return;
    status.textContent = message || "";
    status.classList.toggle("live-quiz-error", Boolean(isError));
  }

  function setPlayerMessage(message, isError) {
    const status = getElement("liveQuizPlayerMessage");
    if (!status) return;
    status.textContent = message || "";
    status.classList.toggle("live-quiz-error", Boolean(isError));
  }

  function openLiveQuizScreen() {
    if (!currentUser) {
      showScreen("loginScreen");
      return;
    }
    showScreen("liveQuizScreen");
  }

  function timestampToMilliseconds(value) {
    if (value && typeof value.toMillis === "function") return value.toMillis();
    if (value instanceof Date) return value.getTime();
    if (typeof value === "number") return value;
    return 0;
  }

  function getRemainingSeconds() {
    if (!roomData || roomData.status !== "active") return null;
    const deadline = timestampToMilliseconds(roomData.questionDeadlineAt);
    if (!deadline) return null;
    return Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  }

  function renderLeaderboard() {
    const container = getElement("liveQuizPlayerLeaderboard");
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
      : `<li class="live-quiz-empty-leaderboard">Waiting for students to join.</li>`;
  }

  function renderPlayerRoom() {
    const panel = getElement("liveQuizPlayerPanel");
    const joinForm = getElement("liveQuizJoinForm");
    if (!panel || !joinForm || !roomData) return;

    panel.classList.remove("hidden");
    joinForm.classList.add("hidden");

    setText("liveQuizPlayerCode", roomData.joinCode || "------");
    setText("liveQuizPlayerTitle", roomData.title || "Live quiz");
    setText("liveQuizPlayerCount", `${players.length} ${players.length === 1 ? "player" : "players"}`);

    const questions = Array.isArray(roomData.questions) ? roomData.questions : [];
    const questionIndex = Number(roomData.currentQuestionIndex);
    const isActive = roomData.status === "active" && Number.isInteger(questionIndex) && questionIndex >= 0;
    const question = isActive ? questions[questionIndex] : null;
    let statusText = "Waiting for the host to start";
    if (roomData.status === "active") statusText = "Quiz in progress";
    if (roomData.status === "finished") statusText = "Quiz finished";
    setText("liveQuizPlayerStatus", statusText);

    setText(
      "liveQuizPlayerQuestionCounter",
      question ? `Question ${questionIndex + 1} of ${questions.length}` : roomData.status === "finished" ? "Final results" : "Waiting for the host"
    );
    setText(
      "liveQuizPlayerQuestionText",
      question
        ? question.question
        : roomData.status === "finished"
          ? "The host has finished this quiz. Check the final leaderboard."
          : "The host will start the quiz shortly."
    );

    const optionsContainer = getElement("liveQuizPlayerOptions");
    if (optionsContainer) {
      optionsContainer.innerHTML = question
        ? question.options.map((option, index) => `
            <button type="button" class="live-quiz-option-button ${answeredOptionIndex === index && answeredQuestionIndex === questionIndex ? "is-selected" : ""}"
              data-live-quiz-option="${index}">
              <span class="live-quiz-option-letter">${String.fromCharCode(65 + index)}</span>
              <span>${escapeHTML(option)}</span>
            </button>
          `).join("")
        : "";
    }

    if (roomData.status === "lobby") {
      setPlayerMessage("You are in the room. Keep this page open while the host gets ready.", false);
    } else if (roomData.status === "finished") {
      setPlayerMessage("Thanks for playing!", false);
    } else if (answeredQuestionIndex === questionIndex) {
      setPlayerMessage("Answer submitted. You cannot change it; wait for the next question.", false);
    } else if (getRemainingSeconds() === 0) {
      setPlayerMessage("Time is up for this question.", false);
    } else {
      setPlayerMessage("Choose one answer before the timer reaches zero.", false);
    }

    renderLeaderboard();
    updateCountdown();
  }

  function updateCountdown() {
    const timer = getElement("liveQuizPlayerTimer");
    const remaining = getRemainingSeconds();
    if (timer) timer.textContent = remaining === null ? "--" : `${remaining}s`;

    const disabled = !roomData ||
      roomData.status !== "active" ||
      remaining === 0 ||
      answeredQuestionIndex === Number(roomData.currentQuestionIndex) ||
      answerSubmitting;
    document.querySelectorAll("[data-live-quiz-option]").forEach(button => {
      button.disabled = disabled;
    });

    if (remaining === 0 && answeredQuestionIndex !== Number(roomData?.currentQuestionIndex)) {
      setPlayerMessage("Time is up for this question.", false);
    }
  }

  function answerDocumentId(questionIndex) {
    return `${encodeURIComponent(String(currentUser.id))}_${questionIndex}`;
  }

  async function loadExistingAnswer(expectedRoomId, questionIndex) {
    if (!db || !currentUser || !expectedRoomId || questionIndex < 0) return;
    try {
      const answerRef = db.collection("liveQuizSessions")
        .doc(expectedRoomId)
        .collection("answers")
        .doc(answerDocumentId(questionIndex));
      const snapshot = await answerRef.get();
      if (roomId !== expectedRoomId || !roomData || Number(roomData.currentQuestionIndex) !== questionIndex) return;

      if (snapshot.exists) {
        answeredQuestionIndex = questionIndex;
        answeredOptionIndex = Number(snapshot.data().selectedOption);
      }
      renderPlayerRoom();
    } catch (error) {
      console.error("Could not check the submitted live quiz answer.", error);
      setPlayerMessage("Your answer status could not be checked. Please reconnect before answering.", true);
    }
  }

  function attachRoomListeners(expectedRoomId) {
    const roomRef = db.collection("liveQuizSessions").doc(expectedRoomId);
    const playersRef = roomRef.collection("players");
    const answersRef = roomRef.collection("answers");

    roomUnsubscribers.push(roomRef.onSnapshot(snapshot => {
      if (roomId !== expectedRoomId) return;
      if (!snapshot.exists) {
        setPlayerMessage("This room is no longer available.", true);
        return;
      }

      const previousIndex = roomData ? Number(roomData.currentQuestionIndex) : null;
      roomData = { id: snapshot.id, ...snapshot.data() };
      const currentIndex = Number(roomData.currentQuestionIndex);
      if (roomData.status === "active" && currentIndex !== previousIndex) {
        answeredQuestionIndex = null;
        answeredOptionIndex = null;
        answerSubmitting = false;
        renderPlayerRoom();
        loadExistingAnswer(expectedRoomId, currentIndex);
        return;
      }

      renderPlayerRoom();
    }, error => {
      console.error("Live quiz room updates failed.", error);
      setPlayerMessage("Room updates were interrupted. Check your connection.", true);
    }));

    roomUnsubscribers.push(playersRef.onSnapshot(snapshot => {
      if (roomId !== expectedRoomId) return;
      players = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      renderPlayerRoom();
    }, error => {
      console.error("Live quiz leaderboard updates failed.", error);
      setPlayerMessage("The leaderboard could not be updated.", true);
    }));

    roomUnsubscribers.push(answersRef.onSnapshot(() => {
      if (roomId !== expectedRoomId || !roomData || roomData.status !== "active") return;
      loadExistingAnswer(expectedRoomId, Number(roomData.currentQuestionIndex));
    }, error => {
      console.error("Live quiz answer status updates failed.", error);
      setPlayerMessage("Answer status could not be updated.", true);
    }));

    countdownTimer = window.setInterval(updateCountdown, 250);
  }

  async function joinRoom(event) {
    event.preventDefault();
    setJoinStatus("", false);

    if (!currentUser || !currentUser.id) {
      showScreen("loginScreen");
      return;
    }
    if (!firebaseReady || !db) {
      setJoinStatus("The quiz service is unavailable. Please try again later.", true);
      return;
    }

    const code = (getElement("liveQuizJoinCode")?.value || "").trim().toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(code)) {
      setJoinStatus("Enter the six-character room code.", true);
      return;
    }

    const joinButton = getElement("liveQuizJoinBtn");
    if (joinButton) joinButton.disabled = true;

    try {
      leaveRoom(false);
      const matches = await db.collection("liveQuizSessions")
        .where("joinCode", "==", code)
        .limit(1)
        .get();

      if (matches.empty) {
        setJoinStatus("No room was found with that code. Check it and try again.", true);
        return;
      }

      const sessionDoc = matches.docs[0];
      const session = sessionDoc.data();
      if (!Array.isArray(session.questions) || !session.questions.length) {
        setJoinStatus("This room does not have any questions.", true);
        return;
      }
      if (session.status === "finished") {
        setJoinStatus("This quiz has already finished.", true);
        return;
      }

      roomId = sessionDoc.id;
      roomData = { id: sessionDoc.id, ...session };
      const playerId = encodeURIComponent(String(currentUser.id));
      const playerName = String(currentUser.name || currentUser.username || currentUser.displayName || "Student").slice(0, 60);
      await db.collection("liveQuizSessions")
        .doc(roomId)
        .collection("players")
        .doc(playerId)
        .set({
          userId: String(currentUser.id),
          name: playerName,
          lastSeenAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });

      setJoinStatus("", false);
      renderPlayerRoom();
      attachRoomListeners(roomId);

      if (roomData.status === "active") {
        loadExistingAnswer(roomId, Number(roomData.currentQuestionIndex));
      }
    } catch (error) {
      console.error("Could not join the live quiz room.", error);
      leaveRoom(false);
      setJoinStatus(error.message || "Could not join the room. Check your connection and try again.", true);
    } finally {
      if (joinButton) joinButton.disabled = false;
    }
  }

  async function submitAnswer(optionIndex) {
    if (!roomId || !roomData || !currentUser || answerSubmitting) return;
    if (roomData.status !== "active") return;

    const questionIndex = Number(roomData.currentQuestionIndex);
    const question = Array.isArray(roomData.questions) ? roomData.questions[questionIndex] : null;
    const remaining = getRemainingSeconds();
    if (!question || !Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex >= question.options.length) return;
    if (remaining === 0 || answeredQuestionIndex === questionIndex) return;

    answerSubmitting = true;
    updateCountdown();
    setPlayerMessage("Submitting your answer…", false);

    try {
      const answerRef = db.collection("liveQuizSessions")
        .doc(roomId)
        .collection("answers")
        .doc(answerDocumentId(questionIndex));
      const existing = await answerRef.get();
      if (existing.exists) {
        answeredQuestionIndex = questionIndex;
        answeredOptionIndex = Number(existing.data().selectedOption);
        setPlayerMessage("An answer was already submitted for this question.", false);
        renderPlayerRoom();
        return;
      }

      await answerRef.set({
        userId: String(currentUser.id),
        questionIndex,
        selectedOption: optionIndex,
        answeredAt: firebase.firestore.FieldValue.serverTimestamp()
      });

      answeredQuestionIndex = questionIndex;
      answeredOptionIndex = optionIndex;
      setPlayerMessage("Answer submitted. Wait for the next question.", false);
      renderPlayerRoom();
    } catch (error) {
      console.error("Could not submit the live quiz answer.", error);
      setPlayerMessage(error.message || "Your answer could not be submitted. Please try again.", true);
    } finally {
      answerSubmitting = false;
      updateCountdown();
    }
  }

  function clearRoomListeners() {
    roomUnsubscribers.forEach(unsubscribe => {
      if (typeof unsubscribe === "function") unsubscribe();
    });
    roomUnsubscribers = [];
    if (countdownTimer) window.clearInterval(countdownTimer);
    countdownTimer = null;
  }

  function leaveRoom(resetScreen) {
    clearRoomListeners();
    roomId = null;
    roomData = null;
    players = [];
    answeredQuestionIndex = null;
    answeredOptionIndex = null;
    answerSubmitting = false;

    getElement("liveQuizPlayerPanel")?.classList.add("hidden");
    getElement("liveQuizJoinForm")?.classList.remove("hidden");
    setPlayerMessage("", false);

    if (resetScreen) showScreen("liveQuizScreen");
  }

  function initialize() {
    getElement("navLiveQuizBtn")?.addEventListener("click", openLiveQuizScreen);
    getElement("dashboardJoinLiveBtn")?.addEventListener("click", openLiveQuizScreen);
    getElement("backFromLiveQuizBtn")?.addEventListener("click", openDashboard);
    getElement("liveQuizJoinForm")?.addEventListener("submit", joinRoom);
    getElement("leaveLiveQuizBtn")?.addEventListener("click", () => leaveRoom(true));

    getElement("liveQuizPlayerOptions")?.addEventListener("click", event => {
      const button = event.target.closest("[data-live-quiz-option]");
      if (!button || button.disabled) return;
      submitAnswer(Number(button.dataset.liveQuizOption));
    });
  }

  window.StudentLiveQuiz = {
    initialize,
    leaveRoom
  };
})();
