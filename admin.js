/* =========================================================
   MCQ PRACTICE PLATFORM
   ADMIN JAVASCRIPT
   Firebase Authentication + Firestore
   ========================================================= */

"use strict";

/* =========================================================
   FIREBASE CONFIG
   ========================================================= */

const firebaseConfig = {
  apiKey: "AIzaSyBfGRzd0zYLfDa2YFAFtsryTkD7jx4AXOM",
  authDomain: "mcq-platform-a08cc.firebaseapp.com",
  projectId: "mcq-platform-a08cc",
  storageBucket: "mcq-platform-a08cc.firebasestorage.app",
  messagingSenderId: "1028116014295",
  appId: "1:1028116014295:web:7bfc56b259d4f58be93c92"
};


/* =========================================================
   NCSM SUBJECTS
   ========================================================= */

const NCSM_SUBJECTS = [
  "Mathematics",
  "Reasoning",
  "English",
  "Polity",
  "Economics",
  "Geography",
  "History",
  "Biology",
  "Chemistry",
  "Physics",
  "GK/CA",
  "1ST MOCK TEST"
];

const QUESTION_CATEGORIES = [
  "General Knowledge",
  "Competitive Exams",
  "NCSM"
];


const NCSM_CHAPTERS = {
  "GK/CA": [
    "Current Appointment (বর্তমান নিয়োগ)",
    "Dams (বাঁধ)",
    "Lakes (হ্রদ)",
    "Waterfalls (জলপ্রপাত)",
    "Riverside Cities (নদী তীরবর্তী শহর)",
    "Ports (বন্দর)",
    "Mountain Pass (গিরিপথ)",
    "Desert (মরুভূমি)",
    "Mountain Peak (পর্বতশৃঙ্গ)",
    "Strait (প্রণালী)",
    "International Border (আন্তর্জাতিক সীমানা)",
    "Abbreviations (সংক্ষিপ্তরূপ)",
    "National Park (জাতীয় উদ্যান)",
    "Country, Capital & Currency (দেশ, রাজধানী ও মুদ্রা)",
    "Important Festivals and Fairs (গুরুত্বপূর্ণ উৎসব ও মেলা)",
    "Famous Musicians & Their Instruments (বিখ্যাত সংগীতশিল্পী ও তাঁদের বাদ্যযন্ত্র)",
    "Inventions & Their Inventors (আবিষ্কার ও আবিষ্কারক)",
    "Classical & Folk Dances in India (ভারতের শাস্ত্রীয় ও লোকনৃত্য)",
    "Historical Books & Authors (ঐতিহাসিক বই ও লেখক)",
    "Nicknames - Cities (ডাকনাম - শহর)",
    "Countries & Persons (দেশ ও ব্যক্তি)",
    "Famous Personalities Associated with Various Dance Forms (বিভিন্ন নৃত্যশৈলীর সাথে যুক্ত বিখ্যাত ব্যক্তিত্ব)",
    "Awards & Their Fields (পুরস্কার ও তাদের ক্ষেত্র)"
  ],
  "Mathematics": [
    "Number System (সংখ্যাতত্ত্ব)",
    "LCM & HCF (গসাগু এবং লসাগু)",
    "Simplification (সরলীকরণ)",
    "Application of Algebraic Formulae (বীজগাণিতিক সূত্রের প্রয়োগ)",
    "Ratio & Proportion (অনুপাত ও সমানুপাত)",
    "Partnership (অংশীদারি কারবার)",
    "Average (গড়)",
    "Time & Work (সময় ও কার্য)",
    "Pipe & Cistern (নল এবং চৌবাচ্চা)",
    "Time & Distance (সময় এবং দূরত্ব)",
    "Time & Distance Related to Trains (ট্রেন সংক্রান্ত সময় ও দূরত্ব)",
    "Boat & Stream (নৌকা এবং স্রোত)",
    "Percentage (শতকরা)",
    "Profit & Loss (লাভ ও ক্ষতি)",
    "Mixture (মিশ্রণ)"
  ],
  "Reasoning": [
    "Coding-Decoding (কোডিং-ডিকোডিং)",
    "Direction Test (দিক নির্ণয়)",
    "Letter Series (বর্ণমালা ধারা)",
    "Number Series",
    "Missing Number (লুপ্ত সংখ্যা)",
    "Blood Relation (রক্তের সম্পর্ক)",
    "Dice & Cube (পাশা ও ঘনক)",
    "Analogy",
    "Classification (শ্রেণীবিভাগ)",
    "Calendar",
    "Clock (ঘড়ি)",
    "Number Ranking & Time Sequence",
    "Venn Diagram (ভেন চিত্র)",
    "Syllogism",
    "Sitting Arrangement (বসার বিন্যাস)"
  ],
  "English": [
    "Noun",
    "Pronoun",
    "Adjective",
    "Subject-Verb Agreement",
    "Articles and Determiners",
    "Adverb",
    "Verb and Tense",
    "Preposition",
    "Group Verbs/Phrasal Verbs",
    "Conjunction and Interjection",
    "Question Tags & Foreign Words",
    "Misc. Error Detection",
    "One Word Substitution",
    "Idioms and Phrase"
  ],
  "Polity": [
    "Historical background, making Constituent Assembly of India (ঐতিহাসিক পটভূমি এবং ভারতীয় গণপরিষদ গঠন)",
    "Parts and schedules of the Constitution (সংবিধানের অংশ ও তফশিল)",
    "Preamble (প্রস্তাবনা)",
    "Citizenship (নাগরিকত্ব)",
    "Fundamental Rights, DPSP & Fundamental Duties (মৌলিক অধিকার, নির্দেশমূলক নীতি এবং মৌলিক কর্তব্য)",
    "Parliament of India (ভারতীয় সংসদ)",
    "State Legislature (রাজ্য আইনসভা)",
    "President & Vice-President of India (ভারতের রাষ্ট্রপতি ও উপ-রাষ্ট্রপতি)",
    "Governor of a State (অঙ্গরাজ্যের রাজ্যপাল)"
  ],
  "Economics": [
    "Basic Economics (মৌলিক অর্থনীতি)",
    "Reserve Bank of India (ভারতীয় রিজার্ভ ব্যাঙ্ক)",
    "National Income (জাতীয় আয়)",
    "Five-Year Planning & NITI Aayog (পঞ্চবার্ষিকী পরিকল্পনা এবং নীতি আয়োগ)"
  ],
  "Geography": [
    "Latitude and Longitude of Earth (পৃথিবীর অক্ষাংশ ও দ্রাঘিমাংশ)",
    "Location and Introduction of India (ভারতবর্ষের অবস্থান এবং পরিচিতি)",
    "Physiography of India (ভারতের ভূপ্রকৃতি)",
    "Drainage System of India (ভারতের নদ-নদী ও জলনির্গমন প্রণালী)",
    "Climate of India (ভারতের জলবায়ু)",
    "Natural Vegetation of India (ভারতের স্বাভাবিক উদ্ভিদ)"
  ],
  "History": [
    "Indus Valley Civilisation (সিন্ধু সভ্যতা)",
    "Vedic Civilisation (বৈদিক সভ্যতা)",
    "Rise of Magadh (মগধের উত্থান)",
    "Buddhism (বৌদ্ধ ধর্ম)",
    "Jainism (জৈন ধর্ম)",
    "Maurya Empire (মৌর্য সাম্রাজ্য)",
    "Kushan Empire (কুশান সাম্রাজ্য)",
    "Gupta Dynasty (গুপ্ত বংশ)",
    "Delhi Sultanate (দিল্লির সুলতানি যুগ)",
    "Vijayanagar Empire (বিজয়নগর সাম্রাজ্য)"
  ],
  "Biology": [
    "Cytology - Cell & Cell Division (কোষবিদ্যা - কোষ এবং কোষ বিভাজন)",
    "Classification System [Animal & Plant] (শ্রেণীবিন্যাস পদ্ধতি [প্রাণী এবং উদ্ভিদ])",
    "Tissues (Plant & Animal), Transpiration & Nitrogen Cycle (কলা (উদ্ভিদ ও প্রাণী), প্রস্বেদন এবং নাইট্রোজেন চক্র)",
    "Structure & Nature of Chromosomes & Genetics, Mendelian Inheritance (ক্রোমোজোমের গঠন ও প্রকৃতি এবং বংশগতিবিদ্যা,N মেন্ডেলের বংশগতি সূত্র)"
  ],
  "Chemistry": [
    "States of Matter (পদার্থের অবস্থা)",
    "Atomic Structure (পরমাণুর গঠন)",
    "Periodic Table (পর্যায় সারণী)",
    "Chemical Bonding & Chemical Reactions (রাসায়নিক বন্ধন এবং রাসায়নিক বিক্রিয়া)"
  ],
  "Physics": [
    "Unit and Dimensions (একক ও মাত্রা)",
    "Work, Power & Energy (কার্য, ক্ষমতা ও শক্তি)",
    "Lever (লিভার)",
    "Newton's Laws of Motion (নিউটনের গতি সূত্র)",
    "Fluid Mechanics (প্রবাহী বলবিজ্ঞান)",
    "Gravitation (মহাকর্ষ)",
    "Fluid Mechanics (প্রবাহী বলবিজ্ঞান)"
  ],
  "1ST MOCK TEST": [
   "Chapter 1 - Basic Concepts",
    "Chapter 2 - Fundamentals",
    "Chapter 3 - Intermediate Practice",
    "Chapter 4 - Advanced Practice",
    "Chapter 5 - Revision Test"
  ]
};


/* =========================================================
   GLOBAL VARIABLES
   ========================================================= */

let db = null;
let auth = null;
let currentAdmin = null;
let currentAdminData = null;

let allQuestions = [];
let allUsers = [];
let allResults = [];
const selectedQuestionIds = new Set();
let questionSerialMode = "original";

const MIN_QUESTION_OPTIONS = 2;
const DEFAULT_QUESTION_OPTIONS = 4;
const MAX_QUESTION_OPTIONS = 10;
const QUESTION_SERIAL_MODE_KEY = "adminQuestionSerialMode";

let editingQuestionId = null;
let pendingConfirmAction = null;


/* =========================================================
   FIREBASE INITIALIZATION
   ========================================================= */

function initializeFirebase() {

  try {

    if (typeof firebase === "undefined") {
      throw new Error("Firebase SDK did not load.");
    }

    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }

    auth = firebase.auth();
    db = firebase.firestore();

    console.log("Firebase initialized successfully.");

    setupAuthenticationListener();

  } catch (error) {

    console.error("Firebase initialization error:", error);

    showToast(
      "Firebase Error",
      "Firebase could not be initialized.",
      "error"
    );

    showAdminLogin();

  }
}


/* =========================================================
   AUTHENTICATION LISTENER
   ========================================================= */

function setupAuthenticationListener() {

  if (!auth) return;

  auth.onAuthStateChanged(async user => {

    hideElement("authLoadingScreen");

    if (!user) {

      currentAdmin = null;
      currentAdminData = null;

      showAdminLogin();

      return;
    }

    currentAdmin = user;

    console.log("Firebase user detected:", user.uid);

    await verifyAdmin(user);

  });
}


/* =========================================================
   VERIFY ADMIN
   ========================================================= */

async function verifyAdmin(user) {

  try {

    showElement("authLoadingScreen");

    hideElement("adminLoginScreen");
    hideElement("accessDeniedScreen");
    hideElement("adminApp");

    /*
      Admin document structure:

      admins/{UID}

      {
        name: "Administrator",
        email: "admin@example.com",
        role: "admin",
        active: true
      }
    */

    const adminRef = db
      .collection("admins")
      .doc(user.uid);

    const adminSnapshot = await adminRef.get();

    if (!adminSnapshot.exists) {

      console.warn(
        "User authenticated but not present in admins collection."
      );

      showAccessDenied(
        "Your account is authenticated, but it does not have administrator privileges."
      );

      return;
    }

    const adminData = adminSnapshot.data();

    if (adminData.active === false) {

      showAccessDenied(
        "This administrator account has been disabled."
      );

      return;
    }

    currentAdminData = {
      ...adminData,
      uid: user.uid,
      email: user.email
    };

    console.log(
      "Administrator verified:",
      currentAdminData
    );

    showAdminApplication();

    updateAdminProfile();

    loadDashboard();

  } catch (error) {

    console.error(
      "Admin verification error:",
      error
    );

    showAccessDenied(
      "Unable to verify administrator access. Check your Firestore configuration and security rules."
    );

  } finally {

    hideElement("authLoadingScreen");

  }
}


/* =========================================================
   SCREEN MANAGEMENT
   ========================================================= */

function showAdminLogin() {

  hideElement("authLoadingScreen");
  hideElement("adminApp");
  hideElement("accessDeniedScreen");

  showElement("adminLoginScreen");

}


function showAdminApplication() {

  hideElement("authLoadingScreen");
  hideElement("adminLoginScreen");
  hideElement("accessDeniedScreen");

  showElement("adminApp");

}


function showAccessDenied(message) {

  hideElement("authLoadingScreen");
  hideElement("adminLoginScreen");
  hideElement("adminApp");

  const messageElement =
    document.getElementById("accessDeniedMessage");

  if (messageElement) {
    messageElement.textContent = message;
  }

  showElement("accessDeniedScreen");

}


/* =========================================================
   LOGIN
   ========================================================= */

async function handleAdminLogin(event) {

  event.preventDefault();

  if (!auth) {

    showLoginError(
      "Firebase Authentication is not available."
    );

    return;
  }

  const email =
    document.getElementById("adminEmail")?.value.trim();

  const password =
    document.getElementById("adminPassword")?.value;

  if (!email || !password) {

    showLoginError(
      "Please enter your email and password."
    );

    return;
  }

  hideLoginMessages();

  setLoginLoading(true);

  try {

    await auth.signInWithEmailAndPassword(
      email,
      password
    );

    showLoginSuccess(
      "Login successful. Checking administrator access..."
    );

  } catch (error) {

    console.error(
      "Admin login error:",
      error
    );

    let message =
      "Unable to sign in. Please check your credentials.";

    switch (error.code) {

      case "auth/invalid-email":
        message = "Please enter a valid email address.";
        break;

      case "auth/user-not-found":
        message = "No account exists with this email.";
        break;

      case "auth/wrong-password":
        message = "Incorrect password.";
        break;

      case "auth/invalid-credential":
        message = "Incorrect email or password.";
        break;

      case "auth/user-disabled":
        message = "This Firebase account has been disabled.";
        break;

      case "auth/too-many-requests":
        message =
          "Too many failed attempts. Please try again later.";
        break;

      case "auth/network-request-failed":
        message =
          "Network error. Check your internet connection.";
        break;

    }

    showLoginError(message);

  } finally {

    setLoginLoading(false);

  }
}


/* =========================================================
   LOGOUT
   ========================================================= */

async function logoutAdmin() {

  if (!auth) return;

  try {

    await auth.signOut();

    currentAdmin = null;
    currentAdminData = null;

    showToast(
      "Signed Out",
      "You have been securely signed out.",
      "success"
    );

  } catch (error) {

    console.error(
      "Logout error:",
      error
    );

    showToast(
      "Logout Error",
      "Unable to sign out.",
      "error"
    );

  }
}


/* =========================================================
   LOGIN UI
   ========================================================= */

function setLoginLoading(isLoading) {

  const button =
    document.getElementById("adminLoginBtn");

  const text =
    document.getElementById("adminLoginBtnText");

  const spinner =
    document.getElementById("adminLoginSpinner");

  if (button) {
    button.disabled = isLoading;
  }

  if (text) {
    text.textContent =
      isLoading ? "Signing In..." : "Sign In";
  }

  if (spinner) {

    if (isLoading) {
      spinner.classList.remove("hidden");
    } else {
      spinner.classList.add("hidden");
    }

  }

}


function showLoginError(message) {

  const element =
    document.getElementById("adminLoginError");

  if (!element) return;

  element.textContent = message;

  element.classList.remove("hidden");

}


function showLoginSuccess(message) {

  const element =
    document.getElementById("adminLoginSuccess");

  if (!element) return;

  element.textContent = message;

  element.classList.remove("hidden");

}


function hideLoginMessages() {

  hideElement("adminLoginError");
  hideElement("adminLoginSuccess");

}


/* =========================================================
   PASSWORD VISIBILITY
   ========================================================= */

function togglePasswordVisibility() {

  const input =
    document.getElementById("adminPassword");

  const button =
    document.getElementById("toggleAdminPassword");

  if (!input) return;

  if (input.type === "password") {

    input.type = "text";

    if (button) {
      button.textContent = "🙈";
    }

  } else {

    input.type = "password";

    if (button) {
      button.textContent = "👁";
    }

  }

}


/* =========================================================
   ADMIN PROFILE
   ========================================================= */

function updateAdminProfile() {

  if (!currentAdminData) return;

  const name =
    currentAdminData.name ||
    currentAdmin?.displayName ||
    "Administrator";

  const email =
    currentAdminData.email ||
    currentAdmin?.email ||
    "-";

  const uid =
    currentAdminData.uid ||
    currentAdmin?.uid ||
    "-";

  setText("sidebarAdminName", name);
  setText("sidebarAdminEmail", email);

  setText("topbarAdminName", name);

  setText("settingsAdminName", name);
  setText("settingsAdminEmail", email);
  setText("settingsAdminUid", uid);

  setText(
    "settingsAdminRole",
    currentAdminData.role || "Admin"
  );

  const status =
    currentAdminData.active === false
      ? "Inactive"
      : "Active";

  setText(
    "settingsAdminStatus",
    status
  );

  const avatars = [
    "sidebarAdminAvatar",
    "topbarAdminAvatar"
  ];

  const initial =
    name.charAt(0).toUpperCase();

  avatars.forEach(id => {

    const element =
      document.getElementById(id);

    if (element) {
      element.textContent = initial;
    }

  });

}


/* =========================================================
   NAVIGATION
   ========================================================= */

function initializeNavigation() {

  document
    .querySelectorAll(".admin-nav-item")
    .forEach(button => {

      button.addEventListener(
        "click",
        () => {

          const section =
            button.dataset.section;

          if (section) {
            navigateToSection(section);
          }

        }
      );

    });


  document
    .querySelectorAll("[data-section]")
    .forEach(button => {

      if (
        button.classList.contains("admin-nav-item")
      ) {
        return;
      }

      button.addEventListener(
        "click",
        () => {

          const section =
            button.dataset.section;

          if (section) {
            navigateToSection(section);
          }

        }
      );

    });

}


function navigateToSection(sectionName) {

  document
    .querySelectorAll(".admin-section")
    .forEach(section => {

      section.classList.remove("active");

    });


  const target =
    document.getElementById(sectionName);

  if (target) {
    target.classList.add("active");
  }


  document
    .querySelectorAll(".admin-nav-item")
    .forEach(item => {

      item.classList.remove("active");

      if (
        item.dataset.section === sectionName
      ) {
        item.classList.add("active");
      }

    });


  updatePageHeading(sectionName);


  closeMobileSidebar();


  if (sectionName === "dashboard") {
    loadDashboard();
  }

  if (sectionName === "questions") {
    loadQuestions();
  }

  if (sectionName === "reportedQuestions") {
    loadQuestions();
  }

  if (sectionName === "liveQuiz") {
    loadQuestions().then(() => {
      if (window.AdminLiveQuiz) {
        window.AdminLiveQuiz.renderQuestionBank();
      }
    });

    if (window.AdminLiveQuiz) {
      window.AdminLiveQuiz.resumeHostSession();
    }
  }

  if (sectionName === "users") {
    loadUsers();
  }

  if (sectionName === "results") {
    loadResults();
  }

}


/* =========================================================
   PAGE HEADINGS
   ========================================================= */

function updatePageHeading(sectionName) {

  const titles = {

    dashboard: [
      "Dashboard",
      "Overview of your MCQ platform"
    ],

    questions: [
      "Question Bank",
      "View, edit and manage all MCQ questions"
    ],

    reportedQuestions: [
      "Reported Questions",
      "Review and resolve questions flagged by students"
    ],

    liveQuiz: [
      "Live Quiz",
      "Create and host real-time quiz rooms"
    ],

    addQuestion: [
      "Add Question",
      "Create a new MCQ question"
    ],

    users: [
      "Users",
      "Manage registered student accounts"
    ],

    results: [
      "Results",
      "Review student quiz performance"
    ],

    importExport: [
      "Import / Export",
      "Manage your question bank data"
    ],

    settings: [
      "Settings",
      "Administrator account settings"
    ]

  };

  const data =
    titles[sectionName] ||
    titles.dashboard;

  setText("pageTitle", data[0]);
  setText("pageSubtitle", data[1]);

}


/* =========================================================
   MOBILE SIDEBAR
   ========================================================= */

function openMobileSidebar() {

  const sidebar =
    document.getElementById("adminSidebar");

  if (sidebar) {
    sidebar.classList.add("mobile-open");
  }

}


function closeMobileSidebar() {

  const sidebar =
    document.getElementById("adminSidebar");

  if (sidebar) {
    sidebar.classList.remove("mobile-open");
  }

}


/* =========================================================
   LOAD DASHBOARD
   ========================================================= */

async function loadDashboard() {

  if (!db || !currentAdmin) return;

  setDashboardDate();

  try {

    await Promise.all([
      loadQuestions(),
      loadUsers(),
      loadResults()
    ]);

    updateDashboardStatistics();
    renderCategoryDistribution();
    renderDashboardResults();

  } catch (error) {

    console.error(
      "Dashboard loading error:",
      error
    );

  }

}


/* =========================================================
   LOAD QUESTIONS
   ========================================================= */

async function loadQuestions() {

  if (!db) return;

  try {

    const snapshot =
      await db.collection("questions").get();

    allQuestions = [];

    snapshot.forEach(doc => {

      allQuestions.push({
        id: doc.id,
        ...doc.data()
      });

    });

    allQuestions = sortQuestionsByOrder(allQuestions);

    if (!editingQuestionId) {
      setValue(
        "newPosition",
        String(allQuestions.length + 1)
      );
    }

    const loadedQuestionIds = new Set(
      allQuestions.map(question => question.id)
    );

    selectedQuestionIds.forEach(questionId => {
      if (!loadedQuestionIds.has(questionId)) {
        selectedQuestionIds.delete(questionId);
      }
    });

    console.log(
      `Loaded ${allQuestions.length} questions.`
    );

    updateDashboardStatistics();

    renderQuestionsTable();
    renderReportedQuestions();

    updateQuestionFilters();

    setText(
      "exportQuestionCount",
      allQuestions.length
    );

  } catch (error) {

    console.error(
      "Question loading error:",
      error
    );

    showToast(
      "Question Error",
      "Unable to load questions.",
      "error"
    );

  }

}


function renderReportedQuestions() {

  const container =
    document.getElementById("reportedQuestionsList");

  const badge =
    document.getElementById("reportedQuestionsBadge");

  if (!container) return;

  const reportedQuestions =
    allQuestions.filter(
      question => question.adminReviewFlagged === true
    );

  if (badge) {
    badge.textContent = String(reportedQuestions.length);
    badge.classList.toggle(
      "hidden",
      reportedQuestions.length === 0
    );
  }

  if (reportedQuestions.length === 0) {
    container.innerHTML = `
      <div class="dashboard-card reported-empty-state">
        <div class="reported-empty-icon">✓</div>
        <h3>You're all caught up</h3>
        <p>There are no reported questions to review right now.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = reportedQuestions.map(question => {
    const category = escapeHTML(question.category || "Uncategorized");
    const subject = question.subject
      ? `<span>${escapeHTML(question.subject)}</span>`
      : "";
    const chapter = question.chapter
      ? `<span>${escapeHTML(question.chapter)}</span>`
      : "";
    const reportedAt = formatFirestoreDate(question.adminReviewAt);
    const options = Array.isArray(question.options)
      ? question.options
      : [];
    const optionItems = options
      .map((option, index) => `
        <li class="${Number(question.correct) === index ? "reported-correct-option" : ""}">
          <span>${getQuestionOptionLetter(index)}</span>
          ${escapeHTML(option || "")}
        </li>
      `)
      .join("");

    return `
      <article class="reported-question-card">
        <div class="reported-question-topline">
          <span class="reported-status"><span aria-hidden="true">⚑</span> Needs review</span>
          <span class="reported-date">Reported ${escapeHTML(reportedAt)}</span>
        </div>
        <div class="reported-question-meta">
          <span>${category}</span>
          ${subject}
          ${chapter}
        </div>
        <h3>${escapeHTML(question.question || "Untitled question")}</h3>
        ${optionItems ? `<ol class="reported-options">${optionItems}</ol>` : ""}
        ${question.explanation
          ? `<p class="reported-explanation"><strong>Explanation:</strong> ${escapeHTML(question.explanation)}</p>`
          : ""}
        <div class="reported-question-actions">
          <button
            class="btn btn-primary"
            type="button"
            data-edit-question="${escapeHTML(question.id)}"
          >
            ✎ Edit question
          </button>
          <button
            class="btn btn-secondary"
            type="button"
            data-resolve-report="${escapeHTML(question.id)}"
          >
            ✓ Mark resolved
          </button>
        </div>
      </article>
    `;
  }).join("");

}


async function resolveReportedQuestion(questionId) {

  const question =
    allQuestions.find(item => item.id === questionId);

  if (!question) {
    showToast(
      "Question Not Found",
      "Refresh the report queue and try again.",
      "error"
    );
    return;
  }

  if (!db || !currentAdmin) {
    console.error("Cannot resolve a report without an active admin session.");
    showToast(
      "Could Not Resolve",
      "Your admin session is not ready. Please refresh and try again.",
      "error"
    );
    return;
  }

  try {
    await db
      .collection("questions")
      .doc(questionId)
      .update({
        adminReviewFlagged: false,
        adminReviewClearedAt:
          firebase.firestore.FieldValue.serverTimestamp(),
        adminReviewClearedBy: currentAdmin.uid
      });

    question.adminReviewFlagged = false;
    renderReportedQuestions();
    renderQuestionsTable();

    showToast(
      "Report Resolved",
      "The question has been removed from the review queue.",
      "success"
    );
  } catch (error) {
    console.error("Resolve reported question error:", error);
    showToast(
      "Could Not Resolve",
      getFirebaseErrorMessage(error),
      "error"
    );
  }

}


/* =========================================================
   RENDER QUESTIONS TABLE
   ========================================================= */

function renderQuestionsTable() {

  const tbody =
    document.getElementById("questionsTableBody");

  if (!tbody) return;

  const search =
    document
      .getElementById("questionSearch")
      ?.value
      .toLowerCase()
      .trim() || "";

  const category =
    document
      .getElementById("questionCategoryFilter")
      ?.value || "all";

  const subject =
    document
      .getElementById("questionSubjectFilter")
      ?.value || "all";

  const chapter =
    document
      .getElementById("questionChapterFilter")
      ?.value || "all";


  let questions =
    [...allQuestions];


  if (search) {

    questions =
      questions.filter(question => {

        const text =
          String(
            question.question || ""
          ).toLowerCase();

        const subject =
          String(
            question.subject || ""
          ).toLowerCase();

        const chapter =
          String(
            question.chapter || ""
          ).toLowerCase();

        return (
          text.includes(search) ||
          subject.includes(search) ||
          chapter.includes(search)
        );

      });

  }


  if (category !== "all") {

    questions =
      questions.filter(
        question =>
          question.category === category
      );

  }


  if (category === "NCSM" && subject !== "all") {

    questions = questions.filter(
      question => question.subject === subject
    );

  }


  if (category === "NCSM" && chapter !== "all") {

    questions = questions.filter(
      question => question.chapter === chapter
    );

  }


  if (!questions.length) {

    tbody.innerHTML = `
      <tr>
        <td colspan="6">
          <div class="empty-state">
            <div class="empty-state-icon">☷</div>
            <h3>No questions found</h3>
            <p>
              Try changing your search or filter.
            </p>
          </div>
        </td>
      </tr>
    `;

    updateQuestionSelectionUI([]);

    return;
  }


  tbody.innerHTML =
    questions
      .map((question, index) =>
        createQuestionRow(question, index)
      )
      .join("");

  updateQuestionSelectionUI(questions);

}


function createQuestionRow(question, visibleIndex) {

  const questionText =
    escapeHTML(
      question.question || "Untitled question"
    );

  const category =
    escapeHTML(
      question.category || "-"
    );

  const subject =
    escapeHTML(
      question.subject || "-"
    );

  const correctIndex =
    Number.isInteger(
      Number(question.correct)
    )
      ? Number(question.correct)
      : null;

  const correctLetter =
    correctIndex !== null
      ? getQuestionOptionLetter(correctIndex)
      : "-";

  const needsAdminReview =
    question.adminReviewFlagged === true;
  const serial =
    questionSerialMode === "restart"
      ? visibleIndex + 1
      : allQuestions.findIndex(
          item => item.id === question.id
        ) + 1;

  return `
    <tr>

      <td class="selection-cell">
        <input
          type="checkbox"
          data-select-question="${escapeHTML(question.id)}"
          aria-label="Select question"
          ${selectedQuestionIds.has(question.id) ? "checked" : ""}
        >
      </td>

      <td>
        ${serial}
      </td>

      <td>
        <div class="question-preview">
          ${questionText}
        </div>
      </td>

      <td>
        <span class="category-badge">
          ${category}
        </span>
      </td>

      <td>
        ${subject}
      </td>

      <td>
        ${
          needsAdminReview
            ? `<span class="correct-badge review-badge">
                 ⚑ Needs Review
               </span>`
            : "-"
        }
      </td>

      <td>
        <span class="correct-badge">
          ${correctLetter}
        </span>
      </td>

      <td>

        <div class="table-actions">

          <button
            class="table-action-btn edit"
            type="button"
            data-edit-question="${escapeHTML(question.id)}"
            title="Edit"
          >
            ✎
          </button>

          <button
            class="table-action-btn delete"
            type="button"
            data-delete-question="${escapeHTML(question.id)}"
            title="Delete"
          >
            ×
          </button>

        </div>

      </td>

    </tr>
  `;

}


function updateQuestionSelectionUI(visibleQuestions) {

  const selectedCount = selectedQuestionIds.size;
  const selectAll = document.getElementById("selectAllQuestions");
  const count = document.getElementById("questionSelectionCount");
  const clearButton = document.getElementById("clearQuestionSelectionBtn");
  const deleteButton = document.getElementById("deleteSelectedQuestionsBtn");
  const chapterSelect = document.getElementById("bulkQuestionChapter");
  const updateChapterButton = document.getElementById("bulkUpdateQuestionChapterBtn");
  const selectedQuestions = allQuestions.filter(question =>
    selectedQuestionIds.has(question.id)
  );
  const selectedSubject = selectedQuestions[0]?.subject;
  const canUpdateChapter =
    selectedQuestions.length > 0 &&
    selectedQuestions.length === selectedCount &&
    selectedQuestions.every(question =>
      question.category === "NCSM" &&
      question.subject === selectedSubject
    ) &&
    Array.isArray(NCSM_CHAPTERS[selectedSubject]);
  const visibleSelectedCount = visibleQuestions.filter(question =>
    selectedQuestionIds.has(question.id)
  ).length;

  if (count) {
    count.textContent = `${selectedCount} selected`;
  }

  if (clearButton) {
    clearButton.disabled = selectedCount === 0;
  }

  if (deleteButton) {
    deleteButton.disabled = selectedCount === 0;
  }

  if (chapterSelect) {
    if (canUpdateChapter) {
      const currentChapter = chapterSelect.value;

      if (chapterSelect.dataset.subject !== selectedSubject) {
        chapterSelect.innerHTML = `
          <option value="">Choose chapter...</option>
          ${NCSM_CHAPTERS[selectedSubject]
            .map(chapter => `<option value="${escapeHTML(chapter)}">${escapeHTML(chapter)}</option>`)
            .join("")}
        `;
        chapterSelect.dataset.subject = selectedSubject;
        chapterSelect.value = NCSM_CHAPTERS[selectedSubject].includes(currentChapter)
          ? currentChapter
          : "";
      }

      chapterSelect.disabled = false;
    } else {
      chapterSelect.innerHTML =
        "<option value=''>Select NCSM questions from one subject</option>";
      chapterSelect.dataset.subject = "";
      chapterSelect.disabled = true;
    }
  }

  if (updateChapterButton) {
    updateChapterButton.disabled =
      !canUpdateChapter || !chapterSelect?.value;
  }

  if (selectAll) {
    selectAll.checked =
      visibleQuestions.length > 0 &&
      visibleSelectedCount === visibleQuestions.length;
    selectAll.indeterminate =
      visibleSelectedCount > 0 &&
      visibleSelectedCount < visibleQuestions.length;
    selectAll.disabled = visibleQuestions.length === 0;
  }

  updateExportSelectionControls();

}


function updateExportSelectionControls() {
  const scopeSelect = document.getElementById("exportScope");
  const hint = document.getElementById("exportScopeHint");
  const exportButton = document.getElementById("exportBtn");

  if (!scopeSelect) return;

  const selectedCount = selectedQuestionIds.size;
  const selectedOption =
    scopeSelect.querySelector('option[value="selected"]');
  if (selectedOption) {
    selectedOption.disabled = selectedCount === 0;
  }

  if (scopeSelect.value === "selected") {
    if (hint) {
      hint.textContent = `${selectedCount} question${selectedCount === 1 ? "" : "s"} selected in the Question Bank.`;
    }
    if (exportButton) {
      exportButton.textContent = "Export Selected Questions";
    }
  } else if (scopeSelect.value === "chapter") {
    if (hint) {
      hint.textContent = "Choose an NCSM subject and chapter to export only that chapter.";
    }
    if (exportButton) {
      exportButton.textContent = "Export Chapter";
    }
  } else {
    if (hint) {
      hint.textContent = "Export every question in the question bank.";
    }
    if (exportButton) {
      exportButton.textContent = "Export All Questions";
    }
  }

  document
    .getElementById("exportChapterFilters")
    ?.classList.toggle("hidden", scopeSelect.value !== "chapter");
}


/* =========================================================
   QUESTION FILTERS
   ========================================================= */

function updateQuestionFilters() {

  const select =
    document.getElementById(
      "questionCategoryFilter"
    );

  if (!select) return;

  const current =
    select.value;

  const additionalCategories = [
    ...new Set(
      allQuestions
        .map(question => question.category)
        .filter(category => category && !QUESTION_CATEGORIES.includes(category))
    )
  ].sort();

  const categories = [
    ...QUESTION_CATEGORIES,
    ...additionalCategories
  ];


  select.innerHTML = `
    <option value="all">
      All Categories
    </option>
  `;

  categories.forEach(category => {

    const option =
      document.createElement("option");

    option.value = category;
    option.textContent = category;

    select.appendChild(option);

  });


  if (
    categories.includes(current)
  ) {
    select.value = current;
  }

  updateQuestionSubfilters();

}


function updateQuestionSubfilters() {

  const category =
    document.getElementById("questionCategoryFilter")?.value || "all";

  const subjectSelect =
    document.getElementById("questionSubjectFilter");

  const chapterSelect =
    document.getElementById("questionChapterFilter");

  if (!subjectSelect || !chapterSelect) return;

  const currentSubject = subjectSelect.value;
  const subjects = [
    ...new Set([
      ...NCSM_SUBJECTS,
      ...allQuestions
        .filter(question => question.category === "NCSM")
        .map(question => question.subject)
        .filter(Boolean)
    ])
  ];

  subjectSelect.innerHTML = "<option value=\"all\">All NCSM Subjects</option>";

  subjects.forEach(subject => {
    const option = document.createElement("option");
    option.value = subject;
    option.textContent = subject;
    subjectSelect.appendChild(option);
  });

  subjectSelect.value = subjects.includes(currentSubject)
    ? currentSubject
    : "all";

  const selectedSubject = subjectSelect.value;
  const currentChapter = chapterSelect.value;
  const chapters = selectedSubject === "all"
    ? []
    : [
        ...new Set([
          ...(NCSM_CHAPTERS[selectedSubject] || []),
          ...allQuestions
            .filter(question =>
              question.category === "NCSM" &&
              question.subject === selectedSubject
            )
            .map(question => question.chapter)
            .filter(Boolean)
        ])
      ];

  chapterSelect.innerHTML = "<option value=\"all\">All Chapters</option>";

  chapters.forEach(chapter => {
    const option = document.createElement("option");
    option.value = chapter;
    option.textContent = chapter;
    chapterSelect.appendChild(option);
  });

  chapterSelect.value = chapters.includes(currentChapter)
    ? currentChapter
    : "all";

  subjectSelect.classList.toggle("hidden", category !== "NCSM");
  chapterSelect.classList.toggle(
    "hidden",
    category !== "NCSM" || selectedSubject === "all"
  );

}


/* =========================================================
   NCSM SUBJECT DROPDOWN
   ========================================================= */

function populateNCSMSubjects() {

  const select =
    document.getElementById("newSubject");

  if (select) {
    select.innerHTML = `
      <option value="">
        Select NCSM Subject
      </option>
    `;

    NCSM_SUBJECTS.forEach(subject => {
      const option = document.createElement("option");
      option.value = subject;
      option.textContent = subject;
      select.appendChild(option);
    });
  }

  const exportSubject = document.getElementById("exportSubject");
  if (exportSubject) {
    exportSubject.innerHTML = '<option value="">Choose subject...</option>';
    NCSM_SUBJECTS.forEach(subject => {
      const option = document.createElement("option");
      option.value = subject;
      option.textContent = subject;
      exportSubject.appendChild(option);
    });
  }

}


function updateExportChapterOptions() {
  const subjectSelect = document.getElementById("exportSubject");
  const chapterSelect = document.getElementById("exportChapter");
  if (!subjectSelect || !chapterSelect) return;

  const chapters = NCSM_CHAPTERS[subjectSelect.value] || [];
  chapterSelect.innerHTML = chapters.length
    ? '<option value="">Choose chapter...</option>'
    : '<option value="">Choose subject first...</option>';

  chapters.forEach(chapter => {
    const option = document.createElement("option");
    option.value = chapter;
    option.textContent = chapter;
    chapterSelect.appendChild(option);
  });
  chapterSelect.disabled = chapters.length === 0;
}


function initializeQuestionSerialPreference() {
  const modeSelect = document.getElementById("questionSerialMode");
  if (!modeSelect) return;

  try {
    const savedMode = localStorage.getItem(QUESTION_SERIAL_MODE_KEY);
    questionSerialMode =
      savedMode === "restart" ? "restart" : "original";
  } catch (error) {
    console.error("Unable to read question serial preference:", error);
    questionSerialMode = "original";
  }

  modeSelect.value = questionSerialMode;
  modeSelect.addEventListener("change", () => {
    questionSerialMode =
      modeSelect.value === "restart" ? "restart" : "original";

    try {
      localStorage.setItem(QUESTION_SERIAL_MODE_KEY, questionSerialMode);
    } catch (error) {
      console.error("Unable to save question serial preference:", error);
      showToast(
        "Setting Not Saved",
        "Serial numbering changed for this session, but could not be saved on this device.",
        "error"
      );
    }

    renderQuestionsTable();
  });
}


function populateNCSMChapters() {

  const subjectSelect = document.getElementById("newSubject");
  const chapterSelect = document.getElementById("newChapter");

  if (!chapterSelect) return;

  const subject = subjectSelect?.value || "Mathematics";
  const chapters = NCSM_CHAPTERS[subject] || [];

  chapterSelect.innerHTML = `
    <option value="">
      Select NCSM Chapter
    </option>
  `;

  chapters.forEach(chapter => {

    const option = document.createElement("option");

    option.value = chapter;
    option.textContent = chapter;

    chapterSelect.appendChild(option);

  });

}


/* =========================================================
   CATEGORY / SUBJECT / CHAPTER LOGIC
   ========================================================= */

function handleCategoryChange() {

  const category =
    document.getElementById("newCategory")?.value;

  const subjectGroup =
    document.getElementById("subjectGroup");

  const chapterGroup =
    document.getElementById("chapterGroup");

  const subject =
    document.getElementById("newSubject");

  const chapter =
    document.getElementById("newChapter");

  if (category === "NCSM") {

    if (subjectGroup) {
      subjectGroup.classList.remove("hidden");
    }

    if (chapterGroup) {
      chapterGroup.classList.remove("hidden");
    }

    if (subject) {
      subject.required = true;
    }

    if (chapter) {
      chapter.required = true;
    }

    populateNCSMChapters();

  } else {

    if (subjectGroup) {
      subjectGroup.classList.add("hidden");
    }

    if (chapterGroup) {
      chapterGroup.classList.add("hidden");
    }

    if (subject) {
      subject.required = false;
      subject.value = "";
    }

    if (chapter) {
      chapter.required = false;
      chapter.value = "";
    }

  }

}


function getQuestionOptionLetter(index) {
  return String.fromCharCode(65 + index);
}


function renderQuestionOptions(options, correctIndex = 0) {

  const container =
    document.getElementById("questionOptions");

  const correctSelect =
    document.getElementById("newCorrect");

  if (!container || !correctSelect) {
    console.error("Question option editor elements are missing.");
    return;
  }

  const loadedOptions =
    Array.isArray(options)
      ? options.slice(0, MAX_QUESTION_OPTIONS)
      : [];

  const optionValues =
    loadedOptions.length >= MIN_QUESTION_OPTIONS
      ? loadedOptions
      : Array(DEFAULT_QUESTION_OPTIONS).fill("");

  container.innerHTML = "";
  correctSelect.innerHTML = "";

  optionValues.forEach((value, index) => {
    const field = document.createElement("div");
    field.className = "form-group option-field";

    const label = document.createElement("label");
    label.htmlFor = `opt${index + 1}`;
    label.textContent = `Option ${index + 1}`;

    const inputWrapper = document.createElement("div");
    inputWrapper.className = "option-input";

    const letter = document.createElement("span");
    letter.textContent = getQuestionOptionLetter(index);

    const input = document.createElement("input");
    input.type = "text";
    input.id = `opt${index + 1}`;
    input.dataset.optionInput = "";
    input.placeholder = `Option ${index + 1}`;
    input.required = true;
    input.value = String(value ?? "");

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "option-remove-btn";
    removeButton.dataset.removeOption = String(index);
    removeButton.setAttribute(
      "aria-label",
      `Remove option ${index + 1}`
    );
    removeButton.title = `Remove option ${index + 1}`;
    removeButton.textContent = "×";
    removeButton.hidden =
      optionValues.length <= MIN_QUESTION_OPTIONS;

    inputWrapper.append(letter, input, removeButton);
    field.append(label, inputWrapper);
    container.appendChild(field);

    const correctOption = document.createElement("option");
    correctOption.value = String(index);
    correctOption.textContent =
      `Option ${index + 1} — ${getQuestionOptionLetter(index)}`;
    correctSelect.appendChild(correctOption);
  });

  const selectedCorrect =
    Number.isInteger(Number(correctIndex)) &&
    Number(correctIndex) >= 0 &&
    Number(correctIndex) < optionValues.length
      ? Number(correctIndex)
      : 0;

  correctSelect.value = String(selectedCorrect);

  const countLabel =
    document.getElementById("questionOptionCount");

  if (countLabel) {
    countLabel.textContent =
      `${optionValues.length} options`;
  }

  const addButton =
    document.getElementById("addQuestionOptionBtn");

  if (addButton) {
    addButton.disabled =
      optionValues.length >= MAX_QUESTION_OPTIONS;
  }

}


function addQuestionOption() {

  const options = Array.from(
    document.querySelectorAll("#questionOptions [data-option-input]"),
    input => input.value
  );

  if (options.length >= MAX_QUESTION_OPTIONS) {
    showToast(
      "Option Limit Reached",
      `A question can have up to ${MAX_QUESTION_OPTIONS} options.`,
      "error"
    );
    return;
  }

  const correctIndex =
    Number(document.getElementById("newCorrect")?.value || 0);

  options.push("");
  renderQuestionOptions(options, correctIndex);

  document
    .querySelector(`#opt${options.length}`)
    ?.focus();

}


function removeQuestionOption(index) {

  const options = Array.from(
    document.querySelectorAll("#questionOptions [data-option-input]"),
    input => input.value
  );

  if (
    options.length <= MIN_QUESTION_OPTIONS ||
    !Number.isInteger(index) ||
    index < 0 ||
    index >= options.length
  ) {
    return;
  }

  let correctIndex =
    Number(document.getElementById("newCorrect")?.value || 0);

  options.splice(index, 1);

  if (correctIndex === index) {
    correctIndex = Math.max(0, index - 1);
  } else if (correctIndex > index) {
    correctIndex -= 1;
  }

  renderQuestionOptions(options, correctIndex);

}


function initializeQuestionOptionEditor() {

  const container =
    document.getElementById("questionOptions");

  const addButton =
    document.getElementById("addQuestionOptionBtn");

  if (!container || !addButton) {
    console.error("Question option editor could not be initialized.");
    return;
  }

  addButton.addEventListener(
    "click",
    addQuestionOption
  );

  container.addEventListener(
    "click",
    event => {
      const removeButton =
        event.target.closest("[data-remove-option]");

      if (removeButton) {
        removeQuestionOption(
          Number(removeButton.dataset.removeOption)
        );
      }
    }
  );

  renderQuestionOptions(
    Array(DEFAULT_QUESTION_OPTIONS).fill("")
  );

}


/* =========================================================
   SAVE QUESTION
   ========================================================= */

async function handleQuestionSubmit(event) {

  event.preventDefault();

  if (!db || !currentAdmin) {

    showToast(
      "Not Authorized",
      "Administrator authentication is required.",
      "error"
    );

    return;
  }


  const category =
    document.getElementById(
      "newCategory"
    )?.value;

  const subject =
    document.getElementById(
      "newSubject"
    )?.value || "";

  const chapter =
    document.getElementById(
      "newChapter"
    )?.value || "";

  const question =
    document.getElementById(
      "newQuestion"
    )?.value.trim();

  const options = Array.from(
    document.querySelectorAll("#questionOptions [data-option-input]"),
    input => input.value.trim()
  );

  const correct =
    Number(
      document.getElementById(
        "newCorrect"
      )?.value
    );

  const explanation =
    document.getElementById(
      "newExplanation"
    )?.value.trim() || "";

  const position =
    Number(
      document.getElementById(
        "newPosition"
      )?.value
    );


  if (
    !category ||
    !question ||
    options.length < MIN_QUESTION_OPTIONS ||
    options.length > MAX_QUESTION_OPTIONS ||
    options.some(option => !option)
  ) {

    showToast(
      "Missing Information",
      `Complete the question and every option. Questions need ${MIN_QUESTION_OPTIONS} to ${MAX_QUESTION_OPTIONS} options.`,
      "error"
    );

    return;
  }

  if (
    !Number.isInteger(position) ||
    position < 1
  ) {

    showToast(
      "Invalid Serial Number",
      "Serial number must be a positive whole number.",
      "error"
    );

    return;
  }


  if (
    category === "NCSM" &&
    !subject
  ) {

    showToast(
      "Subject Required",
      "Please select an NCSM subject.",
      "error"
    );

    return;
  }


  if (
    category === "NCSM" &&
    !chapter
  ) {

    showToast(
      "Chapter Required",
      "Please select an NCSM chapter.",
      "error"
    );

    return;
  }


  if (
    !Number.isInteger(correct) ||
    correct < 0 ||
    correct >= options.length
  ) {

    showToast(
      "Invalid Answer",
      "Choose a correct answer from the available options.",
      "error"
    );

    return;
  }


  const questionData = {

    question,

    options,

    correct,

    category,

    subject:
      category === "NCSM"
        ? subject
        : "",

    chapter:
      category === "NCSM"
        ? chapter
        : "",

    explanation,

    adminReviewFlagged:
      false,

    adminReviewResolvedAt:
      firebase.firestore.FieldValue.serverTimestamp(),

    adminReviewResolvedBy:
      currentAdmin.uid,

    updatedAt:
      firebase.firestore.FieldValue.serverTimestamp(),

    updatedBy:
      currentAdmin.uid

  };


  try {

    if (editingQuestionId) {

      await moveQuestionAndUpdateOrders(
        editingQuestionId,
        position,
        questionData
      );

      showToast(
        "Question Updated",
        "The question has been updated successfully.",
        "success"
      );

    } else {

      questionData.createdAt =
        firebase.firestore.FieldValue.serverTimestamp();

      questionData.createdBy =
        currentAdmin.uid;

      await insertQuestionAndUpdateOrders(
        position,
        questionData
      );

      showToast(
        "Question Added",
        "The question has been added successfully.",
        "success"
      );

    }


    clearQuestionForm();

    editingQuestionId = null;

    await loadQuestions();

    navigateToSection("questions");

  } catch (error) {

    console.error(
      "Question save error:",
      error
    );

    showToast(
      "Save Failed",
      getFirebaseErrorMessage(error),
      "error"
    );

  }

}


/* =========================================================
   EDIT QUESTION
   ========================================================= */

function editQuestion(questionId) {

  const question =
    allQuestions.find(
      item => item.id === questionId
    );

  if (!question) return;

  editingQuestionId = questionId;

  setValue(
    "newCategory",
    question.category || "General Knowledge"
  );

  handleCategoryChange();

  setValue(
    "newSubject",
    question.subject || ""
  );

  setValue(
    "newChapter",
    question.chapter || ""
  );

  setValue(
    "newQuestion",
    question.question || ""
  );

  const options =
    Array.isArray(question.options)
      ? question.options
      : [];

  renderQuestionOptions(
    options,
    question.correct
  );

  setValue(
    "newCorrect",
    String(
      Number.isInteger(Number(question.correct))
        ? Number(question.correct)
        : 0
    )
  );

  setValue(
    "newExplanation",
    question.explanation || ""
  );

  const currentPosition =
    allQuestions.findIndex(
      item => item.id === questionId
    ) + 1;

  setValue(
    "newPosition",
    String(
      currentPosition > 0
        ? currentPosition
        : 1
    )
  );


  navigateToSection("addQuestion");

  const heading =
    document.querySelector(
      "#addQuestion .section-intro h2"
    );

  if (heading) {
    heading.textContent =
      "Edit Question";
  }


  const submitButton =
    document.querySelector(
      "#questionForm button[type='submit']"
    );

  if (submitButton) {
    submitButton.textContent =
      "Update Question";
  }

}


/* =========================================================
   DELETE QUESTION
   ========================================================= */

function requestDeleteQuestion(questionId) {

  const question =
    allQuestions.find(
      item => item.id === questionId
    );

  if (!question) return;

  pendingConfirmAction =
    async () => {

      try {

        await db
          .collection("questions")
          .doc(questionId)
          .delete();

        showToast(
          "Question Deleted",
          "The question was permanently deleted.",
          "success"
        );

        await loadQuestions();

      } catch (error) {

        console.error(
          "Delete question error:",
          error
        );

        showToast(
          "Delete Failed",
          getFirebaseErrorMessage(error),
          "error"
        );

      }

    };


  showConfirmModal(
    "Delete Question?",
    "This question will be permanently removed from the question bank."
  );

}


function clearQuestionSelection() {

  selectedQuestionIds.clear();
  renderQuestionsTable();

}


function requestBulkQuestionChapterUpdate() {

  const questionIds = [...selectedQuestionIds];
  const chapter = document.getElementById("bulkQuestionChapter")?.value;
  const questions = allQuestions.filter(question =>
    questionIds.includes(question.id)
  );
  const subject = questions[0]?.subject;
  const isValidSelection =
    questions.length > 0 &&
    questions.length === questionIds.length &&
    questions.every(question =>
      question.category === "NCSM" &&
      question.subject === subject
    ) &&
    NCSM_CHAPTERS[subject]?.includes(chapter);

  if (!isValidSelection) return;

  pendingConfirmAction = async () => {
    try {
      for (let offset = 0; offset < questionIds.length; offset += 450) {
        const batch = db.batch();
        const batchQuestionIds = questionIds.slice(offset, offset + 450);

        batchQuestionIds.forEach(questionId => {
          batch.update(db.collection("questions").doc(questionId), {
            chapter,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedBy: currentAdmin.uid
          });
        });

        await batch.commit();
      }

      showToast(
        "Chapter Updated",
        `Chapter changed for ${questionIds.length} selected question${questionIds.length === 1 ? "" : "s"}.`,
        "success"
      );

      await loadQuestions();
    } catch (error) {
      console.error("Bulk chapter update error:", error);
      showToast(
        "Chapter Update Failed",
        getFirebaseErrorMessage(error),
        "error"
      );
      await loadQuestions();
    }
  };

  showConfirmModal(
    `Change chapter for ${questionIds.length} selected question${questionIds.length === 1 ? "" : "s"}?`,
    `All selected ${subject} questions will be assigned to ${chapter}.`
  );

}


function requestDeleteSelectedQuestions() {

  const questionIds = [...selectedQuestionIds];

  if (!questionIds.length) return;

  pendingConfirmAction = async () => {

    try {

      for (let offset = 0; offset < questionIds.length; offset += 450) {

        const batch = db.batch();
        const batchQuestionIds = questionIds.slice(offset, offset + 450);

        batchQuestionIds.forEach(questionId => {
          batch.delete(
            db.collection("questions").doc(questionId)
          );
        });

        await batch.commit();

      }

      questionIds.forEach(questionId => {
        selectedQuestionIds.delete(questionId);
      });

      showToast(
        "Questions Deleted",
        `${questionIds.length} questions were permanently deleted.`,
        "success"
      );

      await loadQuestions();

    } catch (error) {

      console.error("Bulk question deletion error:", error);

      showToast(
        "Delete Failed",
        getFirebaseErrorMessage(error),
        "error"
      );

      await loadQuestions();

    }

  };

  showConfirmModal(
    `Delete ${questionIds.length} selected question${questionIds.length === 1 ? "" : "s"}?`,
    "These questions will be permanently removed from the question bank."
  );

}


/* =========================================================
   CLEAR QUESTION FORM
   ========================================================= */

function clearQuestionForm() {

  const form =
    document.getElementById(
      "questionForm"
    );

  if (form) {
    form.reset();
  }

  renderQuestionOptions(
    Array(DEFAULT_QUESTION_OPTIONS).fill("")
  );

  editingQuestionId = null;

  setValue(
    "newPosition",
    String(
      allQuestions.length + 1
    )
  );

  const heading =
    document.querySelector(
      "#addQuestion .section-intro h2"
    );

  if (heading) {
    heading.textContent =
      "Add Question";
  }


  const submitButton =
    document.querySelector(
      "#questionForm button[type='submit']"
    );

  if (submitButton) {
    submitButton.textContent =
      "Save Question";
  }

  handleCategoryChange();

}


/* =========================================================
   LOAD USERS
   ========================================================= */

async function loadUsers() {

  if (!db) return;

  try {

    const snapshot =
      await db
        .collection("users")
        .get();

    allUsers = [];

    snapshot.forEach(doc => {

      allUsers.push({
        id: doc.id,
        ...doc.data()
      });

    });

    console.log(
      `Loaded ${allUsers.length} users.`
    );

    setText(
      "totalUsers",
      allUsers.length
    );

    renderUsersTable();

  } catch (error) {

    console.error(
      "Users loading error:",
      error
    );

    showToast(
      "User Error",
      "Unable to load users.",
      "error"
    );

  }

}


/* =========================================================
   RENDER USERS
   ========================================================= */

function renderUsersTable() {

  const tbody =
    document.getElementById(
      "usersTableBody"
    );

  if (!tbody) return;

  const search =
    document
      .getElementById("userSearch")
      ?.value
      .toLowerCase()
      .trim() || "";


  let users =
    [...allUsers];


  if (search) {

    users =
      users.filter(user => {

        const name =
          String(
            user.name ||
            user.fullName ||
            ""
          ).toLowerCase();

        const username =
          String(
            user.username || ""
          ).toLowerCase();

        return (
          name.includes(search) ||
          username.includes(search)
        );

      });

  }


  if (!users.length) {

    tbody.innerHTML = `
      <tr>
        <td colspan="4">
          <div class="empty-state">
            <div class="empty-state-icon">♙</div>
            <h3>No users found</h3>
            <p>No registered student accounts match your search.</p>
          </div>
        </td>
      </tr>
    `;

    return;
  }


  tbody.innerHTML =
    users
      .map(user => {

        const name =
          escapeHTML(
            user.name ||
            user.fullName ||
            "Unknown"
          );

        const username =
          escapeHTML(
            user.username || "-"
          );

        const created =
          formatFirestoreDate(
            user.createdAt
          );

        return `
          <tr>

            <td>
              <strong>${name}</strong>
            </td>

            <td>
              ${username}
            </td>

            <td>
              ${created}
            </td>

            <td>
              <span class="status-badge active">
                Active
              </span>
            </td>

          </tr>
        `;

      })
      .join("");

}


/* =========================================================
   LOAD RESULTS
   ========================================================= */

async function loadResults() {

  if (!db) return;

  try {

    const snapshot =
      await db
        .collection("results")
        .get();

    allResults = [];

    snapshot.forEach(doc => {

      allResults.push({
        id: doc.id,
        ...doc.data()
      });

    });


    allResults.sort(
      (a, b) =>
        getTimestampValue(b.createdAt) -
        getTimestampValue(a.createdAt)
    );


    console.log(
      `Loaded ${allResults.length} results.`
    );

    setText(
      "totalResults",
      allResults.length
    );

    renderResultsTable();

  } catch (error) {

    console.error(
      "Results loading error:",
      error
    );

    showToast(
      "Results Error",
      "Unable to load results.",
      "error"
    );

  }

}


/* =========================================================
   RENDER RESULTS
   ========================================================= */

function renderResultsTable() {

  const tbody =
    document.getElementById(
      "resultsTableBody"
    );

  if (!tbody) return;

  const search =
    document
      .getElementById("resultSearch")
      ?.value
      .toLowerCase()
      .trim() || "";

  const category =
    document
      .getElementById("resultCategoryFilter")
      ?.value || "all";


  let results =
    [...allResults];


  if (search) {

    results =
      results.filter(result => {

        const student =
          String(
            result.userName ||
            result.name ||
            result.username ||
            ""
          ).toLowerCase();

        const resultCategory =
          String(
            result.category || ""
          ).toLowerCase();

        const subject =
          String(
            result.subject || ""
          ).toLowerCase();

        return (
          student.includes(search) ||
          resultCategory.includes(search) ||
          subject.includes(search)
        );

      });

  }


  if (category !== "all") {

    results =
      results.filter(
        result =>
          result.category === category
      );

  }


  if (!results.length) {

    tbody.innerHTML = `
      <tr>
        <td colspan="6">
          <div class="empty-state">
            <div class="empty-state-icon">▥</div>
            <h3>No results found</h3>
            <p>No quiz results match your search.</p>
          </div>
        </td>
      </tr>
    `;

    return;
  }


  tbody.innerHTML =
    results
      .map(result =>
        createResultRow(result)
      )
      .join("");

}


function createResultRow(result) {

  const student =
    escapeHTML(
      result.userName ||
      result.name ||
      result.username ||
      "Unknown"
    );

  const category =
    escapeHTML(
      result.category || "-"
    );

  const subject =
    escapeHTML(
      result.subject || "-"
    );

  const score =
    result.score ??
    result.correct ??
    0;

  const total =
    result.totalQuestions ??
    result.total ??
    0;

  let percentage =
    result.percentage;

  if (
    percentage === undefined &&
    total > 0
  ) {

    percentage =
      (Number(score) / Number(total)) * 100;

  }

  percentage =
    Number(percentage || 0).toFixed(1);

  const date =
    formatFirestoreDate(
      result.createdAt ||
      result.timestamp ||
      result.date
    );


  return `
    <tr>

      <td>
        <strong>${student}</strong>
      </td>

      <td>
        <span class="category-badge">
          ${category}
        </span>
      </td>

      <td>
        ${subject}
      </td>

      <td>
        ${score} / ${total}
      </td>

      <td>
        <span class="score-badge">
          ${percentage}%
        </span>
      </td>

      <td>
        ${date}
      </td>

    </tr>
  `;

}


/* =========================================================
   DASHBOARD STATISTICS
   ========================================================= */

function updateDashboardStatistics() {

  setText(
    "totalQuestions",
    allQuestions.length
  );

  setText(
    "totalUsers",
    allUsers.length
  );

  setText(
    "totalResults",
    allResults.length
  );


  const ncsmCount =
    allQuestions.filter(
      question =>
        question.category === "NCSM"
    ).length;

  setText(
    "ncsmQuestions",
    ncsmCount
  );

  setText(
    "exportQuestionCount",
    allQuestions.length
  );

}


/* =========================================================
   CATEGORY DISTRIBUTION
   ========================================================= */

function renderCategoryDistribution() {

  const container =
    document.getElementById(
      "categoryDistribution"
    );

  if (!container) return;


  const counts = {};


  allQuestions.forEach(question => {

    const category =
      question.category ||
      "Uncategorized";

    counts[category] =
      (counts[category] || 0) + 1;

  });


  const categories =
    Object.keys(counts);


  if (!categories.length) {

    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">
          ☷
        </div>

        <p>
          No questions have been added yet.
        </p>
      </div>
    `;

    return;
  }


  const max =
    Math.max(
      ...Object.values(counts)
    );


  container.innerHTML =
    categories
      .map(category => {

        const count =
          counts[category];

        const percentage =
          max > 0
            ? (count / max) * 100
            : 0;

        return `
          <div class="distribution-item">

            <div class="distribution-header">

              <span>
                ${escapeHTML(category)}
              </span>

              <strong>
                ${count}
              </strong>

            </div>

            <div class="distribution-bar">

              <div
                class="distribution-progress"
                style="width:${percentage}%"
              ></div>

            </div>

          </div>
        `;

      })
      .join("");

}


/* =========================================================
   DASHBOARD RECENT RESULTS
   ========================================================= */

function renderDashboardResults() {

  const tbody =
    document.getElementById(
      "dashboardResultsTable"
    );

  if (!tbody) return;


  const results =
    allResults.slice(0, 5);


  if (!results.length) {

    tbody.innerHTML = `
      <tr>
        <td colspan="6">
          <div class="empty-state">
            <p>
              No quiz results available yet.
            </p>
          </div>
        </td>
      </tr>
    `;

    return;
  }


  tbody.innerHTML =
    results
      .map(result =>
        createResultRow(result)
      )
      .join("");

}


/* =========================================================
   DASHBOARD DATE
   ========================================================= */

function setDashboardDate() {

  const element =
    document.getElementById(
      "dashboardDate"
    );

  if (!element) return;

  const now =
    new Date();

  element.textContent =
    now.toLocaleDateString(
      "en-IN",
      {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      }
    );

}


/* =========================================================
   IMPORT QUESTIONS
   ========================================================= */

function getImportedQuestionText(question) {
  const questionText =
    question.question ??
    question.question_text ??
    question.questionText ??
    question.text ??
    question.prompt ??
    "";
  const statements =
    question.statements ??
    question.statement ??
    question.premises;
  const conclusions =
    question.conclusions ??
    question.conclusion;
  const toLines = value =>
    (Array.isArray(value) ? value : [value])
      .filter(item => item !== undefined && item !== null && String(item).trim())
      .map(item => {
        const text =
          item && typeof item === "object"
            ? item.text ?? item.statement ?? item.conclusion ?? ""
            : item;
        return String(text).trim();
      })
  const statementLines = toLines(statements);
  const conclusionLines = toLines(conclusions);

  if (String(questionText).trim()) {
    const parts = [String(questionText).trim()];
    const addMissingLines = (lines, heading) => {
      const currentText = parts.join("\n").toLowerCase();
      const missingLines = lines.filter(
        line => !currentText.includes(line.toLowerCase())
      );
      if (missingLines.length) {
        parts.push(`${heading}:\n${missingLines.join("\n")}`);
      }
    };

    addMissingLines(statementLines, "Statements");
    addMissingLines(conclusionLines, "Conclusions");

    if (parts.length > 1) {
      return parts.join("\n\n");
    }

    return parts[0];
  }

  const parts = [];
  if (statementLines.length) {
    parts.push(`Statements:\n${statementLines.join("\n")}`);
  }
  if (conclusionLines.length) {
    parts.push(`Conclusions:\n${conclusionLines.join("\n")}`);
  }
  return parts.join("\n\n");
}


function getImportedOptions(question) {
  const source =
    question.options ??
    question.choices ??
    question.answerOptions ??
    (Array.isArray(question.answers) || typeof question.answers === "object"
      ? question.answers
      : null) ??
    (Array.from("ABCDEFGHIJ").some(letter => question[letter])
      ? Object.fromEntries(
          Array.from("ABCDEFGHIJ")
            .filter(letter => question[letter] !== undefined)
            .map(letter => [letter, question[letter]])
        )
      : null);
  const optionText = option => {
    if (option && typeof option === "object") {
      return option.text ?? option.label ?? option.value ?? "";
    }
    return option;
  };

  if (Array.isArray(source)) {
    return source.map(option => String(optionText(option)).trim());
  }

  if (source && typeof source === "object") {
    return Object.keys(source)
      .sort((first, second) =>
        first.localeCompare(second, undefined, { numeric: true })
      )
      .map(key => String(optionText(source[key])).trim());
  }

  return [];
}


function getImportedCorrectIndex(question, options) {
  const answer =
    question.correct ??
    question.correctAnswer ??
    question.correctOption ??
    question.correct_answer ??
    question.answerIndex ??
    question.answerKey ??
    question.answer_key ??
    question.answer;

  if (answer === undefined || answer === null || answer === "") {
    return 0;
  }

  if (Number.isInteger(answer)) {
    return answer;
  }

  if (typeof answer === "number") {
    return answer;
  }

  if (typeof answer === "string") {
    const normalized = answer.trim();
    const letterMatch = normalized.match(/^(?:option\s*)?([A-J])(?:\s*[:.)-].*)?$/i);

    if (letterMatch) {
      return letterMatch[1].toUpperCase().charCodeAt(0) - 65;
    }

    const numberedOptionMatch = normalized.match(/^option\s+(\d+)$/i);
    if (numberedOptionMatch) {
      return Number(numberedOptionMatch[1]) - 1;
    }

    if (/^\d+$/.test(normalized)) {
      return Number(normalized);
    }

    const matchingOption = options.findIndex(
      option => option.toLowerCase() === normalized.toLowerCase()
    );
    if (matchingOption !== -1) {
      return matchingOption;
    }
  }

  return -1;
}


function normalizeImportedQuestion(question) {
  if (!question || typeof question !== "object" || Array.isArray(question)) {
    return null;
  }

  const options = getImportedOptions(question);
  const text = getImportedQuestionText(question);
  const category =
    String(question.category ?? question.examCategory ?? (question.subject ? "NCSM" : "General Knowledge")).trim();
  const correct = getImportedCorrectIndex(question, options);

  if (
    !text.trim() ||
    options.length < MIN_QUESTION_OPTIONS ||
    options.length > MAX_QUESTION_OPTIONS ||
    options.some(option => !option) ||
    !Number.isInteger(correct) ||
    correct < 0 ||
    correct >= options.length
  ) {
    return null;
  }

  return {
    question: text,
    options,
    correct,
    category,
    subject: String(question.subject ?? "").trim(),
    chapter: String(question.chapter ?? question.topic ?? "").trim(),
    explanation: String(question.explanation ?? "").trim(),
    type: String(question.type ?? question.questionType ?? question.question_type ?? "").trim()
  };
}


async function importQuestions() {

  if (!db || !currentAdmin) {

    showToast(
      "Not Authorized",
      "Administrator authentication is required.",
      "error"
    );

    return;
  }


  const textarea =
    document.getElementById(
      "importTextarea"
    );

  if (!textarea) return;


  const raw =
    textarea.value.trim();


  if (!raw) {

    showToast(
      "No Data",
      "Paste a JSON question array first.",
      "error"
    );

    return;
  }


  let importData;

  try {

    importData = JSON.parse(raw);

  } catch (error) {

    showToast(
      "Invalid JSON",
      "The imported text is not valid JSON.",
      "error"
    );

    return;
  }


  const questions =
    Array.isArray(importData)
      ? importData
      : Array.isArray(importData?.questions)
        ? importData.questions
        : null;

  if (!questions) {

    showToast(
      "Invalid Format",
      "JSON must be a question array or an object containing a questions array.",
      "error"
    );

    return;
  }


  if (!questions.length) {

    showToast(
      "Empty Import",
      "The JSON array contains no questions.",
      "error"
    );

    return;
  }


  try {

    const existingSnapshot =
      await db.collection("questions").get();

    const exactMatches = new Map();
    const looseMatches = new Map();
    const matchedQuestionIds = new Set();
    let nextQuestionOrder = Date.now();

    existingSnapshot.forEach(doc => {
      const existingQuestion = {
        id: doc.id,
        ...doc.data()
      };

      const exactKey =
        getQuestionIdentityKey(existingQuestion);

      const looseKey =
        getQuestionIdentityKey(existingQuestion, false);

      exactMatches.set(
        exactKey,
        [...(exactMatches.get(exactKey) || []), existingQuestion]
      );

      looseMatches.set(
        looseKey,
        [...(looseMatches.get(looseKey) || []), existingQuestion]
      );

      nextQuestionOrder = Math.max(
        nextQuestionOrder,
        getQuestionOrderValue(existingQuestion) + 1
      );
    });

    let batch =
      db.batch();

    let operationCount = 0;
    let importedCount = 0;
    let skippedCount = 0;


    for (const rawQuestion of questions) {
      const question = normalizeImportedQuestion(rawQuestion);

      if (!question) {
        skippedCount++;
        continue;
      }

      const category = question.category;

      const data = {

        question:
          question.question,

        options:
          question.options,

        correct:
          question.correct,

        category,

        order:
          nextQuestionOrder++,

        subject:
          category === "NCSM"
            ? String(question.subject || "").trim()
            : "",

        chapter:
          category === "NCSM"
            ? question.chapter
            : "",

        explanation:
          question.explanation,

        updatedAt:
          firebase.firestore.FieldValue.serverTimestamp(),

        updatedBy:
          currentAdmin.uid

      };

      if (question.type) {
        data.type = question.type;
      }


      const exactKey =
        getQuestionIdentityKey(data);

      const looseKey =
        getQuestionIdentityKey(data, false);

      const exactCandidates = exactMatches.get(exactKey) || [];
      let existingQuestion = null;

      while (exactCandidates.length && !existingQuestion) {
        const candidate = exactCandidates.shift();

        if (!matchedQuestionIds.has(candidate.id)) {
          existingQuestion = candidate;
        }
      }

      if (!existingQuestion) {
        const unmatchedLooseCandidates =
          (looseMatches.get(looseKey) || []).filter(
            candidate => !matchedQuestionIds.has(candidate.id)
          );

        if (unmatchedLooseCandidates.length === 1) {
          existingQuestion = unmatchedLooseCandidates[0];
        }
      }

      const ref = existingQuestion
        ? db.collection("questions").doc(existingQuestion.id)
        : db.collection("questions").doc();

      if (existingQuestion) {
        matchedQuestionIds.add(existingQuestion.id);
        batch.set(ref, data, { merge: true });
      } else {
        batch.set(ref, {
          ...data,
          createdAt:
            firebase.firestore.FieldValue.serverTimestamp(),
          createdBy: currentAdmin.uid
        });
      }

      operationCount++;
      importedCount++;


      /*
        Firestore batch writes are limited to 500 operations.
      */

      if (operationCount >= 450) {

        await batch.commit();

        batch =
          db.batch();

        operationCount = 0;

      }

    }


    if (operationCount > 0) {

      await batch.commit();

    }

    if (importedCount === 0) {
      showToast(
        "No Valid Questions",
        `No questions were imported. ${skippedCount} question${skippedCount === 1 ? " was" : "s were"} skipped; check that each has question text, 2–${MAX_QUESTION_OPTIONS} options, and a valid answer.`,
        "error"
      );
      return;
    }

    textarea.value = "";

    showToast(
      "Import Complete",
      `${importedCount} questions imported or updated; ${skippedCount} invalid question${skippedCount === 1 ? "" : "s"} skipped.`,
      "success"
    );


    await loadQuestions();

  } catch (error) {

    console.error(
      "Import error:",
      error
    );

    showToast(
      "Import Failed",
      getFirebaseErrorMessage(error),
      "error"
    );

  }

}


/* =========================================================
   EXPORT QUESTIONS
   ========================================================= */

function exportQuestions() {

  const scope =
    document.getElementById("exportScope")?.value || "all";
  let questionsToExport = allQuestions;
  let exportLabel = "all";

  if (scope === "chapter") {
    const subject =
      document.getElementById("exportSubject")?.value || "";
    const chapter =
      document.getElementById("exportChapter")?.value || "";

    if (!subject || !chapter) {
      showToast(
        "Choose a Chapter",
        "Select both an NCSM subject and chapter to export.",
        "error"
      );
      return;
    }

    questionsToExport = allQuestions.filter(question =>
      question.category === "NCSM" &&
      question.subject === subject &&
      question.chapter === chapter
    );
    exportLabel = `${subject}-${chapter}`;
  } else if (scope === "selected") {
    questionsToExport = allQuestions.filter(question =>
      selectedQuestionIds.has(question.id)
    );
    exportLabel = "selected";
  }

  if (!questionsToExport.length) {

    showToast(
      "Nothing to Export",
      scope === "selected"
        ? "Select one or more questions in the Question Bank first."
        : scope === "chapter"
          ? "There are no questions in the selected chapter."
          : "There are no questions in the question bank.",
      "error"
    );

    return;
  }


  const exportData =
    questionsToExport.map(
      question => {

        const data = {
          question:
            question.question || "",

          options:
            question.options || [],

          correct:
            Number(question.correct || 0),

          category:
            question.category || "",

          subject:
            question.subject || "",

          chapter:
            question.chapter || "",

          explanation:
            question.explanation || "",

        };

        if (question.type) {
          data.type = question.type;
        }

        return data;

      }
    );


  const json =
    JSON.stringify(
      exportData,
      null,
      2
    );


  const blob =
    new Blob(
      [json],
      {
        type: "application/json"
      }
    );


  const url =
    URL.createObjectURL(blob);


  const link =
    document.createElement("a");

  link.href = url;

  const safeExportLabel =
    exportLabel
      .replace(/[<>:"/\\|?*]+/g, "-")
      .replace(/\s+/g, "-");

  link.download =
    `mcq-question-bank-${safeExportLabel}-${getDateFileName()}.json`;

  document.body.appendChild(link);

  link.click();

  link.remove();

  URL.revokeObjectURL(url);


  showToast(
    "Export Complete",
    `${exportData.length} question${exportData.length === 1 ? "" : "s"} downloaded successfully.`,
    "success"
  );

}


/* =========================================================
   CONFIRM MODAL
   ========================================================= */

function showConfirmModal(
  title,
  message
) {

  setText(
    "confirmModalTitle",
    title
  );

  setText(
    "confirmModalMessage",
    message
  );

  showElement(
    "adminConfirmModal"
  );

}


function closeConfirmModal() {

  hideElement(
    "adminConfirmModal"
  );

  pendingConfirmAction = null;

}


async function executeConfirmedAction() {

  if (
    typeof pendingConfirmAction !==
    "function"
  ) {
    closeConfirmModal();
    return;
  }


  const action =
    pendingConfirmAction;

  pendingConfirmAction = null;

  closeConfirmModal();

  await action();

}


/* =========================================================
   TOAST
   ========================================================= */

function showToast(
  title,
  message,
  type = "success"
) {

  const toast =
    document.getElementById(
      "adminToast"
    );

  if (!toast) return;


  const titleElement =
    toast.querySelector(
      "strong"
    );

  const messageElement =
    toast.querySelector(
      "p"
    );

  const icon =
    toast.querySelector(
      ".toast-icon"
    );


  if (titleElement) {
    titleElement.textContent =
      title;
  }

  if (messageElement) {
    messageElement.textContent =
      message;
  }


  toast.classList.remove(
    "success",
    "error",
    "warning"
  );

  toast.classList.add(type);

  if (icon) {

    icon.textContent =
      type === "error"
        ? "!"
        : type === "warning"
          ? "!"
          : "✓";

  }


  toast.classList.remove(
    "hidden"
  );


  clearTimeout(
    window.adminToastTimer
  );


  window.adminToastTimer =
    setTimeout(
      () => {

        toast.classList.add(
          "hidden"
        );

      },
      4000
    );

}


/* =========================================================
   NOTIFICATIONS
   ========================================================= */

function showNotifications() {

  const panel =
    document.getElementById(
      "notificationPanel"
    );

  if (!panel) return;

  panel.classList.toggle(
    "hidden"
  );

}


function closeNotifications() {

  hideElement(
    "notificationPanel"
  );

}


/* =========================================================
   FIREBASE ERROR MESSAGES
   ========================================================= */

function getFirebaseErrorMessage(error) {

  if (!error) {
    return "An unknown error occurred.";
  }


  switch (error.code) {

    case "permission-denied":
      return "Permission denied by Firestore security rules.";

    case "unavailable":
      return "Firebase is temporarily unavailable.";

    case "failed-precondition":
      return "The requested operation could not be completed.";

    case "network-request-failed":
      return "Network connection failed.";

    default:
      return error.message ||
        "An unexpected Firebase error occurred.";

  }

}


/* =========================================================
   EVENT DELEGATION
   ========================================================= */

function initializeQuestionTableActions() {

  document.addEventListener(
    "click",
    event => {

      const resolveButton =
        event.target.closest(
          "[data-resolve-report]"
        );

      if (resolveButton) {
        resolveReportedQuestion(
          resolveButton.dataset.resolveReport
        );
        return;
      }


      const editButton =
        event.target.closest(
          "[data-edit-question]"
        );

      if (editButton) {

        editQuestion(
          editButton.dataset.editQuestion
        );

        return;
      }


      const deleteButton =
        event.target.closest(
          "[data-delete-question]"
        );

      if (deleteButton) {

        requestDeleteQuestion(
          deleteButton.dataset.deleteQuestion
        );

      }

    }
  );

  document.addEventListener(
    "change",
    event => {

      const target = event.target;

      if (target.id === "selectAllQuestions") {

        const visibleQuestionIds = Array.from(
          document.querySelectorAll("[data-select-question]"),
          checkbox => checkbox.dataset.selectQuestion
        );

        visibleQuestionIds.forEach(questionId => {
          if (target.checked) {
            selectedQuestionIds.add(questionId);
          } else {
            selectedQuestionIds.delete(questionId);
          }
        });

      } else {

        const questionId = target.dataset?.selectQuestion;

        if (!questionId) return;

        if (target.checked) {
          selectedQuestionIds.add(questionId);
        } else {
          selectedQuestionIds.delete(questionId);
        }

      }

      document
        .querySelectorAll("[data-select-question]")
        .forEach(checkbox => {
          checkbox.checked = selectedQuestionIds.has(
            checkbox.dataset.selectQuestion
          );
        });

      const visibleQuestions = Array.from(
        document.querySelectorAll("[data-select-question]"),
        checkbox => allQuestions.find(
          question => question.id === checkbox.dataset.selectQuestion
        )
      ).filter(Boolean);

      updateQuestionSelectionUI(visibleQuestions);

    }
  );

}


/* =========================================================
   SEARCH EVENTS
   ========================================================= */

function initializeSearchEvents() {

  const questionSearch =
    document.getElementById(
      "questionSearch"
    );

  if (questionSearch) {

    questionSearch.addEventListener(
      "input",
      renderQuestionsTable
    );

  }


  const questionFilter =
    document.getElementById(
      "questionCategoryFilter"
    );

  if (questionFilter) {

    questionFilter.addEventListener(
      "change",
      () => {
        updateQuestionSubfilters();
        renderQuestionsTable();
      }
    );

  }


  const questionSubjectFilter =
    document.getElementById("questionSubjectFilter");

  if (questionSubjectFilter) {
    questionSubjectFilter.addEventListener(
      "change",
      () => {
        updateQuestionSubfilters();
        renderQuestionsTable();
      }
    );
  }


  const questionChapterFilter =
    document.getElementById("questionChapterFilter");

  if (questionChapterFilter) {
    questionChapterFilter.addEventListener(
      "change",
      renderQuestionsTable
    );
  }


  const userSearch =
    document.getElementById(
      "userSearch"
    );

  if (userSearch) {

    userSearch.addEventListener(
      "input",
      renderUsersTable
    );

  }


  const resultSearch =
    document.getElementById(
      "resultSearch"
    );

  if (resultSearch) {

    resultSearch.addEventListener(
      "input",
      renderResultsTable
    );

  }


  const resultFilter =
    document.getElementById(
      "resultCategoryFilter"
    );

  if (resultFilter) {

    resultFilter.addEventListener(
      "change",
      renderResultsTable
    );

  }

}


/* =========================================================
   GLOBAL EVENT INITIALIZATION
   ========================================================= */

function initializeEventListeners() {

  const loginForm =
    document.getElementById(
      "adminLoginForm"
    );

  if (loginForm) {

    loginForm.addEventListener(
      "submit",
      handleAdminLogin
    );

  }


  const logoutButtons = [

    "logoutBtn",
    "settingsLogoutBtn",
    "deniedLogoutBtn"

  ];

  logoutButtons.forEach(id => {

    const button =
      document.getElementById(id);

    if (button) {

      button.addEventListener(
        "click",
        logoutAdmin
      );

    }

  });


  const togglePassword =
    document.getElementById(
      "toggleAdminPassword"
    );

  if (togglePassword) {

    togglePassword.addEventListener(
      "click",
      togglePasswordVisibility
    );

  }


  const questionForm =
    document.getElementById(
      "questionForm"
    );

  if (questionForm) {

    questionForm.addEventListener(
      "submit",
      handleQuestionSubmit
    );

  }


  const clearQuestionButton =
    document.getElementById(
      "clearQuestionBtn"
    );

  if (clearQuestionButton) {

    clearQuestionButton.addEventListener(
      "click",
      clearQuestionForm
    );

  }


  const category =
    document.getElementById(
      "newCategory"
    );

  if (category) {

    category.addEventListener(
      "change",
      handleCategoryChange
    );

  }


  const importButton =
    document.getElementById(
      "importBtn"
    );

  if (importButton) {

    importButton.addEventListener(
      "click",
      importQuestions
    );

  }


  const exportButton =
    document.getElementById(
      "exportBtn"
    );

  if (exportButton) {

    exportButton.addEventListener(
      "click",
      exportQuestions
    );

  }

  const exportScope = document.getElementById("exportScope");
  if (exportScope) {
    exportScope.addEventListener(
      "change",
      updateExportSelectionControls
    );
  }

  const exportSubject = document.getElementById("exportSubject");
  if (exportSubject) {
    exportSubject.addEventListener(
      "change",
      updateExportChapterOptions
    );
  }


  const refreshQuestions =
    document.getElementById(
      "refreshQuestionsBtn"
    );

  if (refreshQuestions) {

    refreshQuestions.addEventListener(
      "click",
      loadQuestions
    );

  }

  const refreshReportedQuestions =
    document.getElementById("refreshReportedQuestionsBtn");

  if (refreshReportedQuestions) {
    refreshReportedQuestions.addEventListener(
      "click",
      loadQuestions
    );
  }


  const deleteSelectedQuestions =
    document.getElementById("deleteSelectedQuestionsBtn");

  if (deleteSelectedQuestions) {
    deleteSelectedQuestions.addEventListener(
      "click",
      requestDeleteSelectedQuestions
    );
  }


  const clearQuestionSelectionButton =
    document.getElementById("clearQuestionSelectionBtn");

  if (clearQuestionSelectionButton) {
    clearQuestionSelectionButton.addEventListener(
      "click",
      clearQuestionSelection
    );
  }


  const bulkQuestionChapter =
    document.getElementById("bulkQuestionChapter");

  if (bulkQuestionChapter) {
    bulkQuestionChapter.addEventListener(
      "change",
      () => {
        const updateButton = document.getElementById(
          "bulkUpdateQuestionChapterBtn"
        );
        const selectedQuestions = allQuestions.filter(question =>
          selectedQuestionIds.has(question.id)
        );
        const subject = selectedQuestions[0]?.subject;
        const validSelection =
          selectedQuestions.length === selectedQuestionIds.size &&
          selectedQuestions.length > 0 &&
          selectedQuestions.every(question =>
            question.category === "NCSM" &&
            question.subject === subject
          ) &&
          NCSM_CHAPTERS[subject]?.includes(bulkQuestionChapter.value);

        if (updateButton) {
          updateButton.disabled = !validSelection;
        }
      }
    );
  }


  const bulkUpdateQuestionChapterButton =
    document.getElementById("bulkUpdateQuestionChapterBtn");

  if (bulkUpdateQuestionChapterButton) {
    bulkUpdateQuestionChapterButton.addEventListener(
      "click",
      requestBulkQuestionChapterUpdate
    );
  }


  const confirmButton =
    document.getElementById(
      "confirmActionBtn"
    );

  if (confirmButton) {

    confirmButton.addEventListener(
      "click",
      executeConfirmedAction
    );

  }


  const cancelConfirm =
    document.getElementById(
      "cancelConfirmBtn"
    );

  if (cancelConfirm) {

    cancelConfirm.addEventListener(
      "click",
      closeConfirmModal
    );

  }


  document
    .querySelectorAll(".modal-close")
    .forEach(button => {

      button.addEventListener(
        "click",
        closeConfirmModal
      );

    });


  const mobileMenu =
    document.getElementById(
      "mobileMenuBtn"
    );

  if (mobileMenu) {

    mobileMenu.addEventListener(
      "click",
      openMobileSidebar
    );

  }


  const closeSidebar =
    document.getElementById(
      "closeSidebarBtn"
    );

  if (closeSidebar) {

    closeSidebar.addEventListener(
      "click",
      closeMobileSidebar
    );

  }


  const notification =
    document.getElementById(
      "notificationBtn"
    );

  if (notification) {

    notification.addEventListener(
      "click",
      showNotifications
    );

  }


  const closeNotification =
    document.getElementById(
      "closeNotificationBtn"
    );

  if (closeNotification) {

    closeNotification.addEventListener(
      "click",
      closeNotifications
    );

  }


  const closeToast =
    document.getElementById(
      "closeToastBtn"
    );

  if (closeToast) {

    closeToast.addEventListener(
      "click",
      () => {

        hideElement(
          "adminToast"
        );

      }
    );

  }


  const ncsmSubject =
    document.getElementById("newSubject");

  if (ncsmSubject) {

    ncsmSubject.addEventListener(
      "change",
      populateNCSMChapters
    );

  }

}


/* =========================================================
   UTILITY FUNCTIONS
   ========================================================= */

function showElement(id) {

  const element =
    document.getElementById(id);

  if (element) {
    element.classList.remove(
      "hidden"
    );
  }

}


function hideElement(id) {

  const element =
    document.getElementById(id);

  if (element) {
    element.classList.add(
      "hidden"
    );
  }

}


function setText(
  id,
  value
) {

  const element =
    document.getElementById(id);

  if (element) {
    element.textContent =
      value;
  }

}


function setValue(
  id,
  value
) {

  const element =
    document.getElementById(id);

  if (element) {
    element.value =
      value;
  }

}


function getTimestampValue(timestamp) {

  if (!timestamp) {
    return 0;
  }

  if (
    typeof timestamp.toMillis ===
    "function"
  ) {
    return timestamp.toMillis();
  }

  if (
    timestamp instanceof Date
  ) {
    return timestamp.getTime();
  }

  if (
    typeof timestamp === "number"
  ) {
    return timestamp;
  }

  return 0;

}


function getQuestionOrderValue(question) {

  if (
    question.order !== undefined &&
    question.order !== null &&
    question.order !== "" &&
    Number.isFinite(Number(question.order))
  ) {
    return Number(question.order);
  }

  return getTimestampValue(question.createdAt);

}


function getQuestionIdentityKey(question, includeChapter = true) {

  const identity = [
    question.category || "",
    question.subject || ""
  ];

  if (includeChapter) {
    identity.push(question.chapter || "");
  }

  identity.push(question.question || "");

  return JSON.stringify(
    identity.map(value => String(value).trim())
  );

}


function sortQuestionsByOrder(questions) {

  return [...questions].sort((first, second) => {

    const orderDifference =
      getQuestionOrderValue(first) -
      getQuestionOrderValue(second);

    if (orderDifference !== 0) {
      return orderDifference;
    }

    return String(first.id || "").localeCompare(
      String(second.id || "")
    );

  });

}


function getNextQuestionOrder() {

  const highestExistingOrder = allQuestions.reduce(
    (highest, question) => Math.max(
      highest,
      getQuestionOrderValue(question)
    ),
    Date.now()
  );

  return highestExistingOrder + 1;

}


async function commitQuestionOrderBatches(entries) {

  const batchSize = 450;

  for (let start = 0; start < entries.length; start += batchSize) {

    const batch = db.batch();

    entries
      .slice(start, start + batchSize)
      .forEach(entry => {
        if (entry.create) {
          batch.set(entry.ref, entry.data);
        } else {
          batch.update(entry.ref, entry.data);
        }
      });

    await batch.commit();
  }
}


async function insertQuestionAndUpdateOrders(position, questionData) {

  const orderedQuestions =
    sortQuestionsByOrder(allQuestions);

  const newPosition =
    Math.min(
      position,
      orderedQuestions.length + 1
    );

  const newQuestionRef =
    db.collection("questions").doc();

  questionData.order = newPosition;

  const finalQuestions =
    [...orderedQuestions];

  finalQuestions.splice(
    newPosition - 1,
    0,
    { id: newQuestionRef.id, ...questionData }
  );

  const entries = [{
    create: true,
    ref: newQuestionRef,
    data: questionData
  }];

  finalQuestions.forEach((question, index) => {

    const ref =
      db.collection("questions").doc(question.id);

    if (question.id !== newQuestionRef.id) {
      entries.push({
        ref,
        data: { order: index + 1 }
      });
    }
  });

  await commitQuestionOrderBatches(entries);
}


async function moveQuestionAndUpdateOrders(questionId, position, questionData) {

  const orderedQuestions =
    sortQuestionsByOrder(allQuestions);

  const currentIndex =
    orderedQuestions.findIndex(
      question => question.id === questionId
    );

  if (currentIndex === -1) {
    throw new Error("Question could not be found.");
  }

  const movedQuestion =
    orderedQuestions.splice(currentIndex, 1)[0];

  const newPosition =
    Math.min(
      position,
      orderedQuestions.length + 1
    );

  orderedQuestions.splice(
    newPosition - 1,
    0,
    movedQuestion
  );

  const entries = [{
    ref: db.collection("questions").doc(questionId),
    data: {
      ...questionData,
      order: newPosition
    }
  }];

  orderedQuestions.forEach((question, index) => {
    if (question.id !== questionId) {
      entries.push({
        ref: db.collection("questions").doc(question.id),
        data: { order: index + 1 }
      });
    }
  });

  await commitQuestionOrderBatches(entries);
}


function formatFirestoreDate(value) {

  if (!value) {
    return "-";
  }


  let date;


  if (
    typeof value.toDate ===
    "function"
  ) {

    date =
      value.toDate();

  } else if (
    value instanceof Date
  ) {

    date =
      value;

  } else if (
    typeof value === "string"
  ) {

    date =
      new Date(value);

  } else {

    return "-";

  }


  if (
    Number.isNaN(
      date.getTime()
    )
  ) {
    return "-";
  }


  return date.toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric"
    }
  );

}


function getDateFileName() {

  const date =
    new Date();

  return [
    date.getFullYear(),
    String(
      date.getMonth() + 1
    ).padStart(2, "0"),
    String(
      date.getDate()
    ).padStart(2, "0")
  ].join("-");

}


function escapeHTML(value) {

  return String(value)
    .replace(
      /&/g,
      "&amp;"
    )
    .replace(
      /</g,
      "&lt;"
    )
    .replace(
      />/g,
      "&gt;"
    )
    .replace(
      /"/g,
      "&quot;"
    )
    .replace(
      /'/g,
      "&#039;"
    );

}


function initializeFontPreferences() {

  const englishSelect =
    document.getElementById("englishFontPreference");

  const bengaliSelect =
    document.getElementById("bengaliFontPreference");

  if (!englishSelect || !bengaliSelect) return;

  if (!window.MCQFontPreferences) {
    console.error("Font preferences could not be initialized.");
    showToast(
      "Font Settings Unavailable",
      "Refresh the page and try again.",
      "error"
    );
    return;
  }

  const preferences =
    window.MCQFontPreferences.read();

  englishSelect.value = preferences.english;
  bengaliSelect.value = preferences.bengali;

  const savePreferences = () => {
    try {
      window.MCQFontPreferences.save({
        english: englishSelect.value,
        bengali: bengaliSelect.value
      });

      showToast(
        "Font Preferences Saved",
        "Your font choices are applied across the platform.",
        "success"
      );
    } catch (error) {
      console.error("Unable to save font preferences.", error);
      window.MCQFontPreferences.apply({
        english: englishSelect.value,
        bengali: bengaliSelect.value
      });
      showToast(
        "Font Preferences Not Saved",
        "The font changed for this session, but could not be saved on this device.",
        "error"
      );
    }
  };

  englishSelect.addEventListener("change", savePreferences);
  bengaliSelect.addEventListener("change", savePreferences);

}


/* =========================================================
   INITIALIZATION
   ========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  () => {

    populateNCSMSubjects();
    populateNCSMChapters();
    updateExportChapterOptions();
    initializeQuestionSerialPreference();
    updateExportSelectionControls();

    initializeQuestionOptionEditor();

    initializeFontPreferences();

    initializeEventListeners();

    initializeNavigation();

    initializeQuestionTableActions();

    initializeSearchEvents();

    handleCategoryChange();

    initializeFirebase();

    if (window.AdminLiveQuiz) {
      window.AdminLiveQuiz.initialize();
    }

  }
);
