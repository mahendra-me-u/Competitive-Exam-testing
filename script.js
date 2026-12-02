/* =========================================================
   MCQ PRACTICE PLATFORM
   COMPLETE SCRIPT.JS
   ========================================================= */


/* =========================================================
   FIREBASE CONFIGURATION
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

const NCSM_SUBJECT_ICONS = [
  "∑", "⌘", "Aa", "⚖", "₹", "◈",
  "⌂", "✦", "⚗", "⚛", "◎", "✎"
];


/* =========================================================
   FIVE DEMO CHAPTERS FOR EVERY SUBJECT
   ========================================================= */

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
    "Structure & Nature of Chromosomes and Genetics, Mendelian Inheritance (ক্রোমোজোমের গঠন ও প্রকৃতি এবং বংশগতিবিদ্যা, মেন্ডেলের বংশগতি সূত্র)"
  ],
  "Chemistry": [
    "States of Matter (পদার্থের অবস্থা)",
    "Atomic Structure (পরমাণুর গঠন)",
    "Periodic Table (পর্যায় সারণী)",
    "Chemical Bonding & Chemical Reactions (রাসায়নিক বন্ধন এবং রাসায়নিক বিক্রিয়া)"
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

const DEMO_SUBJECT_DETAILS = {
  "Computer Science & IT": {
    description: "Explore computing basics, digital tools, networks, and technology concepts.",
    artClass: "art-computing",
    icon: "⌘",
    topics: [
      { title: "Computer Fundamentals", description: "Hardware, software, storage, and the parts of a computer.", icon: "▣" },
      { title: "Internet & Networks", description: "Learn about browsers, connectivity, networks, and online services.", icon: "⌁" },
      { title: "Digital Productivity", description: "Explore common tools for creating, organizing, and sharing information.", icon: "▤" }
    ]
  },
  Science: {
    description: "Build a foundation across biology, chemistry, physics, and the natural world.",
    artClass: "art-science",
    icon: "⚛",
    topics: [
      { title: "Biology", description: "Discover living systems, organisms, and the environment.", icon: "✿" },
      { title: "Chemistry", description: "Explore matter, elements, mixtures, and everyday reactions.", icon: "⚗" },
      { title: "Physics", description: "Practice core ideas about motion, energy, forces, and light.", icon: "⚛" }
    ]
  },
  "Educational Development": {
    description: "Explore learning skills, study habits, and teaching approaches.",
    artClass: "art-learning",
    icon: "✦",
    topics: [
      { title: "Learning & Memory", description: "Review attention, practice, recall, and memory strategies.", icon: "◎" },
      { title: "Teaching Methods", description: "Explore lesson planning, classroom approaches, and learning support.", icon: "▤" },
      { title: "Assessment & Evaluation", description: "Learn about feedback, assessment methods, and measuring progress.", icon: "✓" }
    ]
  },
  "Sports & Games": {
    description: "Explore sports, games, rules, and notable moments.",
    artClass: "art-sports",
    icon: "⚽",
    topics: [
      { title: "Team Sports", description: "Practice sample questions about team games and their play.", icon: "⚽" },
      { title: "Athletics", description: "Explore track, field, and individual sporting events.", icon: "↗" },
      { title: "Rules & Fair Play", description: "Review sportsmanship, rules, and fair competition.", icon: "⚑" }
    ]
  },
  Civilizations: {
    description: "Discover ancient societies, culture, and world history.",
    artClass: "art-civilizations",
    icon: "⌂",
    topics: [
      { title: "Ancient Societies", description: "Explore the people, places, and ideas of early civilizations.", icon: "⌂" },
      { title: "Culture & Heritage", description: "Learn about traditions, architecture, and cultural heritage.", icon: "✦" },
      { title: "World History", description: "Practice a sample overview of people and events through history.", icon: "◷" }
    ]
  },
  "Law & Governance": {
    description: "Try introductory samples on civic systems, public institutions, and law.",
    artClass: "art-law",
    icon: "⚖",
    topics: [
      { title: "Constitution & Rights", description: "Explore constitutional ideas, rights, and responsibilities.", icon: "⚖" },
      { title: "Government Institutions", description: "Learn about public institutions and how they serve communities.", icon: "⌂" },
      { title: "Civic Responsibilities", description: "Review participation, citizenship, and civic duties.", icon: "◎" }
    ]
  }
};


/* =========================================================
   GLOBAL VARIABLES
   ========================================================= */

let db = null;

let auth = null;

let currentUser = null;

let currentQuiz = [];

let currentQuestionIndex = 0;

let userAnswers = [];

let flaggedQuestions = new Set();

let currentMode = "exam";

let currentCategory = "";

let currentSubject = "";

let currentChapter = "";

let quizReturnScreen = "dashboardScreen";

let subjectDetailCategory = "";
let subjectDetailName = "";
let subjectDetailSource = "dashboard";

let lastQuizResult = null;

let userResultCache = [];

let isHistoricalResultView = false;

let allQuestionsCache = [];

let firebaseReady = false;
let answerRevealMode = "current";
let ncsmQuestionCountsLoaded = false;
let ncsmQuestionCountsLoading = false;
let restoringNavigation = false;

const NAVIGATION_SNAPSHOT_PREFIX =
  "mcqNavigationSnapshot:";
const ACTIVE_NAVIGATION_KEY =
  "mcqActiveNavigation";

const MIN_QUESTION_OPTIONS = 2;
const MAX_QUESTION_OPTIONS = 10;


/* =========================================================
   APPLICATION START
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  initializeApplication();

});


async function initializeApplication() {

  setupFooter();

  setupEventListeners();

  setupNCSMSubjectSelector();

  setupAdminCategorySelector();

  const sessionRestored = await restoreSession();

  await initFirebase();

  if (window.StudentLiveQuiz) {
    window.StudentLiveQuiz.initialize();
  }

  if (sessionRestored) {
    const entry = getCurrentNavigationEntry();

    if (
      entry &&
      history.state?.entryId !== entry.entryId
    ) {
      history.replaceState(
        entry,
        "",
        window.location.href
      );
    }

    const restored = entry
      ? await restoreNavigationEntry(entry)
      : false;

    if (!restored) {
      if (entry) {
        history.replaceState(null, "", window.location.href);
      }

      await afterLogin();
    }
  } else {
    showScreen("loginScreen", true);
  }

  window.addEventListener("popstate", event => {
    if (!event.state?.mcqAppNavigation) return;

    restoreNavigationEntry(event.state).then(restored => {
      if (restored) return;

      if (currentUser) {
        history.replaceState(null, "", window.location.href);
        afterLogin();
      } else {
        showScreen("loginScreen", true);
      }
    }).catch(error => {
      console.error("Could not restore the previous page.", error);

      if (currentUser) {
        history.replaceState(null, "", window.location.href);
        afterLogin();
      } else {
        showScreen("loginScreen", true);
      }
    });
  });

  window.addEventListener(
    "pagehide",
    persistCurrentNavigationSnapshot
  );

}


/* =========================================================
   FIREBASE INITIALIZATION
   ========================================================= */

async function initFirebase() {

  const status =
    document.getElementById("firebaseStatus");

  try {

    if (typeof firebase === "undefined") {

      throw new Error(
        "Firebase SDK did not load."
      );

    }


    if (!firebase.apps.length) {

      firebase.initializeApp(
        firebaseConfig
      );

    }


    db = firebase.firestore();

    auth =
      typeof firebase.auth === "function"
        ? firebase.auth()
        : null;

    firebaseReady = true;


    if (status) {

      status.textContent =
        "Firebase connected";

      status.className =
        "success-message";

      setTimeout(() => {

        status.classList.add("hidden");

      }, 1500);

    }


  } catch (error) {

    console.error(
      "Firebase initialization error:",
      error
    );

    firebaseReady = false;

    db = null;


    if (status) {

      status.textContent =
        "Firebase could not be connected.";

      status.className =
        "error-message";

    }

  }

}


/* =========================================================
   EVENT LISTENERS
   ========================================================= */

function setupEventListeners() {


  /* LOGIN */

  const loginForm =
    document.getElementById("loginForm");

  if (loginForm) {

    loginForm.addEventListener(
      "submit",
      handleLogin
    );

  }

  document
    .getElementById("googleLoginBtn")
    ?.addEventListener(
      "click",
      () => handleSocialLogin("google")
    );

  document
    .getElementById("facebookLoginBtn")
    ?.addEventListener(
      "click",
      () => handleSocialLogin("facebook")
    );


  /* SIGNUP */

  const signupForm =
    document.getElementById("signupForm");

  if (signupForm) {

    signupForm.addEventListener(
      "submit",
      handleSignup
    );

  }


  /* LOGIN / SIGNUP TOGGLE */

  document
    .getElementById("showSignup")
    ?.addEventListener(
      "click",
      () => {

        showScreen("signupScreen");

      }
    );


  document
    .getElementById("showLogin")
    ?.addEventListener(
      "click",
      () => {

        showScreen("loginScreen");

      }
    );


  /* DASHBOARD */

  document
    .getElementById("brandHomeBtn")
    ?.addEventListener(
      "click",
      event => {

        event.preventDefault();

        openDashboard();

      }
    );


  document
    .getElementById("navDashboardBtn")
    ?.addEventListener(
      "click",
      openDashboard
    );

  document
    .getElementById("dashboardSearch")
    ?.addEventListener(
      "input",
      filterDashboardQuizzes
    );

  document
    .getElementById("dashboardSearchForm")
    ?.addEventListener(
      "submit",
      event => {
        event.preventDefault();
        filterDashboardQuizzes();
        document
          .getElementById("practiceLibrary")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    );

  [
    "startPracticeBtn",
    "startPracticeBottomBtn"
  ].forEach(id => {
    document
      .getElementById(id)
      ?.addEventListener(
        "click",
        () => document
          .getElementById("practiceLibrary")
          ?.scrollIntoView({ behavior: "smooth", block: "start" })
      );
  });

  document
    .getElementById("viewResultsHeroBtn")
    ?.addEventListener(
      "click",
      openUserResults
    );


  document
    .getElementById("navResultsBtn")
    ?.addEventListener(
      "click",
      openUserResults
    );


  document
    .getElementById("navAccountBtn")
    ?.addEventListener(
      "click",
      openAccount
    );


  document
    .getElementById("accountButton")
    ?.addEventListener(
      "click",
      openAccount
    );


  /* NCSM */

  document
    .getElementById("openNcsmBtn")
    ?.addEventListener(
      "click",
      openNCSM
    );


  document
    .getElementById("backFromNcsmBtn")
    ?.addEventListener(
      "click",
      openDashboard
    );

  document
    .getElementById("subjectDetailBackBtn")
    ?.addEventListener(
      "click",
      returnFromSubjectDetails
    );

  document
    .getElementById("subjectDetailBackTopBtn")
    ?.addEventListener(
      "click",
      returnFromSubjectDetails
    );

  document
    .getElementById("subjectTopicSearch")
    ?.addEventListener(
      "input",
      filterSubjectDetailTopics
    );

  document.addEventListener(
    "click",
    event => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const demoSubjectButton =
        target.closest(".subject-open-btn");
      if (demoSubjectButton) {
        openSubjectDetails(
          demoSubjectButton.dataset.cat,
          demoSubjectButton.dataset.cat,
          "dashboard"
        );
        return;
      }

      const ncsmSubjectButton =
        target.closest(".ncsm-subject-open-btn");
      if (ncsmSubjectButton) {
        openSubjectDetails(
          "NCSM",
          ncsmSubjectButton.dataset.subject,
          "ncsm"
        );
        return;
      }

      if (target.closest(".subject-detail-browse-btn")) {
        document
          .getElementById("subjectDetailTopics")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      const topicButton =
        target.closest(".detail-topic-start-btn");
      if (!topicButton || topicButton.disabled) return;

      if (topicButton.dataset.kind === "ncsm") {
        startNCSMChapter(
          topicButton.dataset.subject,
          topicButton.dataset.topic
        );
        return;
      }

      startQuiz(
        topicButton.dataset.category,
        "practice",
        "",
        topicButton.dataset.topic
      );
    }
  );


  /* QUIZ */

  document
    .getElementById("prevBtn")
    ?.addEventListener(
      "click",
      previousQuestion
    );


  document
    .getElementById("nextBtn")
    ?.addEventListener(
      "click",
      nextQuestion
    );


  document
    .getElementById("backFromQuizBtn")
    ?.addEventListener(
      "click",
      exitQuiz
    );

  document
    .getElementById("flagQuestionBtn")
    ?.addEventListener(
      "click",
      toggleFlagQuestion
    );


  /* RESULTS */

  document
    .getElementById("reviewAnswersBtn")
    ?.addEventListener(
      "click",
      openReview
    );


  document
    .getElementById("retakeQuizBtn")
    ?.addEventListener(
      "click",
      retakeQuiz
    );


  document
    .getElementById("backToDashboardBtn")
    ?.addEventListener(
      "click",
      returnFromQuiz
    );


  document
    .getElementById("backToResultBtn")
    ?.addEventListener(
      "click",
      backFromReview
    );


  document
    .getElementById(
      "backToDashboardFromReviewBtn"
    )
    ?.addEventListener(
      "click",
      openDashboard
    );


  document
    .getElementById("reviewRetakeBtn")
    ?.addEventListener(
      "click",
      retakeQuiz
    );


  /* RESULTS PAGE */

  document
    .getElementById("scoreboardSearch")
    ?.addEventListener(
      "input",
      () => renderQuizScoreboard(userResultCache)
    );

  document
    .getElementById("scoreboardTakeQuizBtn")
    ?.addEventListener(
      "click",
      openDashboard
    );


  /* ACCOUNT */

  document
    .getElementById("profileScoresBtn")
    ?.addEventListener(
      "click",
      openUserResults
    );

  document
    .getElementById("profileHistoryBtn")
    ?.addEventListener(
      "click",
      openUserResults
    );

  document
    .getElementById("profileDashboardBtn")
    ?.addEventListener(
      "click",
      openDashboard
    );

  document
    .getElementById("profileForm")
    ?.addEventListener(
      "submit",
      saveProfileDetails
    );

  document
    .getElementById("profilePhotoButton")
    ?.addEventListener(
      "click",
      () => {
        document
          .getElementById("profilePhotoInput")
          ?.click();
      }
    );

  document
    .getElementById("profilePhotoInput")
    ?.addEventListener(
      "change",
      handleProfilePhotoSelection
    );

  document
    .querySelectorAll('input[name="answerRevealMode"]')
    .forEach(input => {
      input.addEventListener(
        "change",
        () => {
          if (input.checked) {
            saveAnswerRevealPreference(input.value);
          }
        }
      );
    });


  document
    .getElementById("logoutBtn")
    ?.addEventListener(
      "click",
      openLogoutModal
    );


  /* LOGOUT MODAL */

  document
    .getElementById("cancelLogoutBtn")
    ?.addEventListener(
      "click",
      closeLogoutModal
    );


  document
    .getElementById("confirmLogoutBtn")
    ?.addEventListener(
      "click",
      performLogout
    );


  /* ADMIN */

  document
    .getElementById("adminLogoutBtn")
    ?.addEventListener(
      "click",
      performLogout
    );


  document
    .getElementById("addQuestionForm")
    ?.addEventListener(
      "submit",
      addQuestion
    );


  document
    .getElementById("importBtn")
    ?.addEventListener(
      "click",
      importQuestions
    );


  document
    .getElementById("exportBtn")
    ?.addEventListener(
      "click",
      exportQuestions
    );


}


/* =========================================================
   BASIC SCREEN MANAGEMENT
   ========================================================= */

function showScreen(screenId, replaceHistory = false) {

  document.body.classList.toggle(
    "dashboard-page-active",
    screenId === "dashboardScreen"
  );


  document
    .querySelectorAll(".container")
    .forEach(element => {

      element.classList.add("hidden");

    });


  const target =
    document.getElementById(screenId);


  if (target) {

    target.classList.remove("hidden");

  }

  window.scrollTo({ top: 0, behavior: "instant" });

  updateNavigation(screenId);

  if (!restoringNavigation || replaceHistory) {
    updateBrowserHistory(screenId, replaceHistory);
  }

}


function getNavigationSnapshot(screenId) {

  const snapshot = { screenId };

  if (screenId === "subjectDetailScreen") {
    snapshot.subjectDetailCategory = subjectDetailCategory;
    snapshot.subjectDetailName = subjectDetailName;
    snapshot.subjectDetailSource = subjectDetailSource;
  }

  if (screenId === "quizScreen") {
    snapshot.currentQuiz = currentQuiz;
    snapshot.currentQuestionIndex = currentQuestionIndex;
    snapshot.userAnswers = userAnswers;
    snapshot.flaggedQuestions = Array.from(flaggedQuestions);
    snapshot.currentMode = currentMode;
    snapshot.currentCategory = currentCategory;
    snapshot.currentSubject = currentSubject;
    snapshot.currentChapter = currentChapter;
    snapshot.quizReturnScreen = quizReturnScreen;
  }

  if (
    screenId === "resultScreen" ||
    screenId === "reviewScreen"
  ) {
    snapshot.lastQuizResult = lastQuizResult;
    snapshot.isHistoricalResultView = isHistoricalResultView;
    snapshot.quizReturnScreen = quizReturnScreen;
  }

  return snapshot;

}


function saveNavigationSnapshot(entry) {

  if (!entry || !entry.entryId) return;

  try {
    const snapshot =
      getNavigationSnapshot(entry.screenId);

    sessionStorage.setItem(
      `${NAVIGATION_SNAPSHOT_PREFIX}${entry.entryId}`,
      JSON.stringify(snapshot)
    );

    sessionStorage.setItem(
      ACTIVE_NAVIGATION_KEY,
      JSON.stringify(entry)
    );
  } catch (error) {
    console.error(
      "Could not save the current page state.",
      error
    );
  }

}


function updateBrowserHistory(screenId, replaceHistory) {

  const currentEntry = history.state;
  const shouldReplace =
    replaceHistory ||
    !currentEntry?.mcqAppNavigation;
  const sameScreen =
    currentEntry?.mcqAppNavigation &&
    currentEntry.screenId === screenId;

  if (sameScreen && !replaceHistory) {
    const updatedEntry = {
      ...currentEntry,
      screenId
    };

    history.replaceState(
      updatedEntry,
      "",
      window.location.href
    );

    saveNavigationSnapshot(updatedEntry);
    return;
  }

  const entry = {
    mcqAppNavigation: true,
    screenId,
    entryId: `${Date.now()}-${Math.random().toString(36).slice(2)}`
  };

  history[shouldReplace ? "replaceState" : "pushState"](
    entry,
    "",
    window.location.href
  );

  saveNavigationSnapshot(entry);

}


function getCurrentNavigationEntry() {

  if (history.state?.mcqAppNavigation) {
    return history.state;
  }

  try {
    const saved =
      sessionStorage.getItem(ACTIVE_NAVIGATION_KEY);
    const entry = saved ? JSON.parse(saved) : null;

    return entry?.mcqAppNavigation
      ? entry
      : null;
  } catch (error) {
    console.error(
      "Could not read the saved page state.",
      error
    );
    return null;
  }

}


function persistCurrentNavigationSnapshot() {

  const entry = history.state;

  if (entry?.mcqAppNavigation) {
    saveNavigationSnapshot(entry);
  }

}


function clearNavigationSnapshots() {

  try {
    for (
      let index = sessionStorage.length - 1;
      index >= 0;
      index--
    ) {
      const key = sessionStorage.key(index);

      if (
        key === ACTIVE_NAVIGATION_KEY ||
        key?.startsWith(NAVIGATION_SNAPSHOT_PREFIX)
      ) {
        sessionStorage.removeItem(key);
      }
    }
  } catch (error) {
    console.error(
      "Could not clear saved page state.",
      error
    );
  }

}


async function restoreNavigationEntry(entry) {

  if (
    !entry?.mcqAppNavigation ||
    !document.getElementById(entry.screenId)
  ) {
    return false;
  }

  const isAuthScreen =
    entry.screenId === "loginScreen" ||
    entry.screenId === "signupScreen";

  if (!isAuthScreen && !currentUser) {
    showScreen("loginScreen", true);
    return true;
  }

  let snapshot = null;

  try {
    const saved =
      sessionStorage.getItem(
        `${NAVIGATION_SNAPSHOT_PREFIX}${entry.entryId}`
      );
    snapshot = saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error(
      "Could not read the saved page state.",
      error
    );
    return false;
  }

  if (snapshot) {
    if (entry.screenId === "subjectDetailScreen") {
      subjectDetailCategory =
        snapshot.subjectDetailCategory || "";
      subjectDetailName =
        snapshot.subjectDetailName || "";
      subjectDetailSource =
        snapshot.subjectDetailSource || "dashboard";
    }

    if (entry.screenId === "quizScreen") {
      currentQuiz =
        Array.isArray(snapshot.currentQuiz)
          ? snapshot.currentQuiz
          : [];
      currentQuestionIndex =
        Number(snapshot.currentQuestionIndex) || 0;
      userAnswers =
        Array.isArray(snapshot.userAnswers)
          ? snapshot.userAnswers
          : [];
      flaggedQuestions =
        new Set(snapshot.flaggedQuestions || []);
      currentMode =
        snapshot.currentMode || "exam";
      currentCategory =
        snapshot.currentCategory || "";
      currentSubject =
        snapshot.currentSubject || "";
      currentChapter =
        snapshot.currentChapter || "";
      quizReturnScreen =
        snapshot.quizReturnScreen || "dashboardScreen";
    }

    if (
      entry.screenId === "resultScreen" ||
      entry.screenId === "reviewScreen"
    ) {
      lastQuizResult =
        snapshot.lastQuizResult || null;
      isHistoricalResultView =
        Boolean(snapshot.isHistoricalResultView);
      quizReturnScreen =
        snapshot.quizReturnScreen || "dashboardScreen";
    }
  }

  restoringNavigation = true;

  try {
    switch (entry.screenId) {
      case "dashboardScreen":
        openDashboard();
        break;
      case "ncsmScreen":
        openNCSM();
        break;
      case "subjectDetailScreen":
        if (!subjectDetailName) return false;
        renderSubjectDetails();
        showScreen(entry.screenId);
        break;
      case "quizScreen":
        if (!currentQuiz.length) return false;
        setText(
          "quizTitle",
          buildQuizTitle(
            currentCategory,
            currentMode,
            currentSubject,
            currentChapter
          )
        );
        setText("totalQuestions", currentQuiz.length);
        showScreen(entry.screenId);
        renderQuestion();
        break;
      case "resultScreen":
        if (!lastQuizResult) return false;
        showResult(lastQuizResult);
        break;
      case "reviewScreen":
        if (!lastQuizResult) return false;
        openReview();
        break;
      case "userResultsScreen":
        await openUserResults();
        break;
      case "accountScreen":
        await openAccount();
        break;
      case "adminScreen":
        await openAdmin();
        break;
      case "loginScreen":
      case "signupScreen":
      case "liveQuizScreen":
        showScreen(entry.screenId);
        break;
      default:
        return false;
    }
  } finally {
    restoringNavigation = false;
  }

  persistCurrentNavigationSnapshot();
  return true;

}


function updateNavigation(screenId) {

  const navbar =
    document.getElementById("topNavbar");

  const footer =
    document.getElementById("appFooter");


  const authScreens = [
    "loginScreen",
    "signupScreen"
  ];


  const shouldHideNav =
    authScreens.includes(screenId);


  if (navbar) {

    navbar.classList.toggle(
      "hidden",
      shouldHideNav
    );

  }


  if (footer) {

    footer.classList.toggle(
      "hidden",
      shouldHideNav
    );

  }


  document
    .querySelectorAll(".nav-link")
    .forEach(link => {

      link.classList.remove("active");

    });


  if (
    screenId === "dashboardScreen" ||
    screenId === "ncsmScreen" ||
    screenId === "subjectDetailScreen"
  ) {

    document
      .getElementById("navDashboardBtn")
      ?.classList.add("active");

  }


  if (screenId === "userResultsScreen") {

    document
      .getElementById("navResultsBtn")
      ?.classList.add("active");

  }


  if (screenId === "accountScreen") {

    document
      .getElementById("navAccountBtn")
      ?.classList.add("active");

  }

  if (screenId === "liveQuizScreen") {
    document
      .getElementById("navLiveQuizBtn")
      ?.classList.add("active");
  }

}


/* =========================================================
   ERROR HELPERS
   ========================================================= */

function showError(id, message) {

  const element =
    document.getElementById(id);


  if (!element) return;


  element.textContent = message;

  element.classList.remove("hidden");

}


function hideError(id) {

  const element =
    document.getElementById(id);


  if (element) {

    element.classList.add("hidden");

  }

}


/* =========================================================
   LOGIN
   ========================================================= */

async function handleLogin(event) {

  event.preventDefault();

  hideError("loginError");


  if (!firebaseReady || !db) {

    showError(
      "loginError",
      "Firebase is not connected. Please check your internet connection and try again."
    );

    return;

  }


  const username =
    document
      .getElementById("loginUsername")
      .value
      .trim()
      .toLowerCase();


  const password =
    document
      .getElementById("loginPassword")
      .value;


  if (!username || !password) {

    showError(
      "loginError",
      "Please enter username and password."
    );

    return;

  }


  try {

    const snapshot =
      await db
        .collection("users")
        .where(
          "username",
          "==",
          username
        )
        .limit(1)
        .get();


    if (snapshot.empty) {

      showError(
        "loginError",
        "Username or password is incorrect."
      );

      return;

    }


    const doc =
      snapshot.docs[0];


    const user =
      doc.data();


    if (user.password !== password) {

      showError(
        "loginError",
        "Username or password is incorrect."
      );

      return;

    }


    currentUser = {

      id: doc.id,

      ...user

    };


    localStorage.setItem(
      "mcqCurrentUser",
      JSON.stringify(currentUser)
    );


    await updateLastLogin();


    await afterLogin();


  } catch (error) {

    console.error(
      "Login error:",
      error
    );


    showError(
      "loginError",
      "Login failed. Please try again."
    );

  }

}


async function handleSocialLogin(providerName) {

  hideError("loginError");

  if (!firebaseReady || !db) {
    showError(
      "loginError",
      "Firebase is not connected. Please check your internet connection and try again."
    );
    return;
  }

  if (!auth || typeof firebase.auth !== "function") {
    showError(
      "loginError",
      "Social sign-in is unavailable because Firebase Authentication did not load."
    );
    return;
  }

  const provider =
    providerName === "google"
      ? new firebase.auth.GoogleAuthProvider()
      : new firebase.auth.FacebookAuthProvider();

  if (providerName === "facebook") {
    provider.addScope("email");
  }

  try {
    const result =
      await auth.signInWithPopup(provider);

    const authUser = result.user;

    if (!authUser) {
      throw new Error("Firebase returned no signed-in user.");
    }

    const userRef =
      db.collection("users").doc(authUser.uid);

    const profileSnapshot =
      await userRef.get();

    const existingProfile =
      profileSnapshot.exists
        ? profileSnapshot.data()
        : {};

    const email =
      authUser.email || "";

    const username =
      existingProfile.username ||
      email.toLowerCase() ||
      authUser.uid;

    const profile = {
      name:
        existingProfile.name ||
        authUser.displayName ||
        username,
      username,
      email,
      photoURL:
        existingProfile.photoURL ||
        authUser.photoURL ||
        "",
      role:
        existingProfile.role || "student",
      authProvider: providerName,
      countryCode:
        existingProfile.countryCode || "",
      phoneNumber:
        existingProfile.phoneNumber || "",
      dateOfBirth:
        existingProfile.dateOfBirth || "",
      gender:
        existingProfile.gender || "",
      answerRevealMode:
        existingProfile.answerRevealMode === "instant"
          ? "instant"
          : "current",
      createdAt:
        existingProfile.createdAt ||
        new Date().toISOString()
    };

    const profileUpdate = {
      ...profile,
      lastLogin:
        firebase.firestore.FieldValue.serverTimestamp()
    };

    if (!profileSnapshot.exists) {
      profileUpdate.createdAt =
        firebase.firestore.FieldValue.serverTimestamp();
    }

    await userRef.set(
      profileUpdate,
      { merge: true }
    );

    currentUser = {
      id: userRef.id,
      ...profile
    };

    localStorage.setItem(
      "mcqCurrentUser",
      JSON.stringify(currentUser)
    );

    await afterLogin();

  } catch (error) {
    console.error(
      `${providerName} sign-in error:`,
      error
    );

    if (error.code === "auth/popup-closed-by-user") {
      return;
    }

    showError(
      "loginError",
      getSocialLoginErrorMessage(providerName, error)
    );
  }

}


function getSocialLoginErrorMessage(providerName, error) {

  const providerLabel =
    providerName === "google"
      ? "Google"
      : "Facebook";

  switch (error.code) {
    case "auth/operation-not-allowed":
      return `${providerLabel} sign-in is not enabled for this Firebase project.`;
    case "auth/unauthorized-domain":
      return "This website domain is not authorized for Firebase sign-in.";
    case "auth/popup-blocked":
      return "Your browser blocked the sign-in popup. Allow popups and try again.";
    case "auth/account-exists-with-different-credential":
      return "An account with this email already exists. Sign in using its original method.";
    case "auth/network-request-failed":
      return "A network error interrupted sign-in. Check your connection and try again.";
    default:
      return `${providerLabel} sign-in failed. Please try again.`;
  }

}


/* =========================================================
   SIGNUP
   ========================================================= */

async function handleSignup(event) {

  event.preventDefault();

  hideError("signupError");

  hideError("signupSuccess");


  if (!firebaseReady || !db) {

    showError(
      "signupError",
      "Firebase is not connected."
    );

    return;

  }


  const name =
    document
      .getElementById("signupName")
      .value
      .trim();


  const username =
    document
      .getElementById("signupUsername")
      .value
      .trim()
      .toLowerCase();


  const password =
    document
      .getElementById("signupPassword")
      .value;


  if (
    !name ||
    !username ||
    !password
  ) {

    showError(
      "signupError",
      "Please fill in all fields."
    );

    return;

  }


  if (password.length < 4) {

    showError(
      "signupError",
      "Password must contain at least 4 characters."
    );

    return;

  }


  try {

    const existing =
      await db
        .collection("users")
        .where(
          "username",
          "==",
          username
        )
        .limit(1)
        .get();


    if (!existing.empty) {

      showError(
        "signupError",
        "That username is already registered."
      );

      return;

    }


    const userData = {

      name,

      username,

      password,

      role: "student",

      countryCode: "",

      phoneNumber: "",

      dateOfBirth: "",

      gender: "",

      answerRevealMode: "current",

      createdAt:
        firebase.firestore.FieldValue.serverTimestamp(),

      lastLogin:
        firebase.firestore.FieldValue.serverTimestamp()

    };


    const userRef =
      await db
        .collection("users")
        .add(userData);


    currentUser = {

      id: userRef.id,

      ...userData,

      createdAt: new Date().toISOString()

    };


    localStorage.setItem(
      "mcqCurrentUser",
      JSON.stringify(currentUser)
    );


    const success =
      document.getElementById(
        "signupSuccess"
      );


    if (success) {

      success.textContent =
        "Account created successfully.";

      success.classList.remove("hidden");

    }


    setTimeout(
      afterLogin,
      700
    );


  } catch (error) {

    console.error(
      "Signup error:",
      error
    );


    showError(
      "signupError",
      "Unable to create account."
    );

  }

}


/* =========================================================
   RESTORE SESSION
   ========================================================= */

async function restoreSession() {

  const saved =
    localStorage.getItem(
      "mcqCurrentUser"
    );


  if (!saved) return false;


  try {

    currentUser =
      JSON.parse(saved);


    if (
      !currentUser ||
      !currentUser.id
    ) {

      localStorage.removeItem(
        "mcqCurrentUser"
      );

      return false;

    }


    return true;


  } catch {

    localStorage.removeItem(
      "mcqCurrentUser"
    );

    return false;

  }

}


/* =========================================================
   AFTER LOGIN
   ========================================================= */

async function afterLogin() {

  updateUserInterface();

  showScreen("dashboardScreen", true);

  await loadDashboardStats();

}


/* =========================================================
   USER UI
   ========================================================= */

function updateUserInterface() {

  if (!currentUser) return;

  const name =
    currentUser.name ||
    currentUser.username ||
    "Student";

  setText(
    "userName",
    name
  );

  setText(
    "navUserName",
    name
  );

  setText(
    "profileName",
    name
  );

  setText(
    "profileQuizCount",
    "0"
  );

  setText(
    "profileBestScore",
    "0%"
  );

  const initial =
    name
      .trim()
      .charAt(0)
      .toUpperCase() ||
    "U";

  setAvatar(
    "navAvatar",
    currentUser.photoURL,
    initial
  );

  setAvatar(
    "profileAvatar",
    currentUser.photoURL,
    initial
  );

  const email =
    currentUser.email || "";

  setText(
    "profileEmail",
    email || "No email linked"
  );

  setInputValue(
    "profileEmailInput",
    email
  );

  setInputValue(
    "profileFullName",
    name
  );

  setInputValue(
    "profileCountryCode",
    currentUser.countryCode || ""
  );

  setInputValue(
    "profilePhoneNumber",
    currentUser.phoneNumber || ""
  );

  setInputValue(
    "profileDateOfBirth",
    currentUser.dateOfBirth || ""
  );

  const dateOfBirthInput =
    document.getElementById("profileDateOfBirth");

  if (dateOfBirthInput) {
    dateOfBirthInput.max =
      new Date().toISOString().slice(0, 10);
  }

  setInputValue(
    "profileGender",
    currentUser.gender || ""
  );

  setText(
    "profileMemberSince",
    formatMemberSince(currentUser.createdAt)
  );

  answerRevealMode =
    currentUser.answerRevealMode === "instant"
      ? "instant"
      : "current";

  localStorage.setItem(
    "mcqAnswerRevealMode",
    answerRevealMode
  );

  document
    .querySelectorAll('input[name="answerRevealMode"]')
    .forEach(input => {
      input.checked =
        input.value === answerRevealMode;
    });

}


function setAvatar(containerId, photoURL, fallback) {

  const container =
    document.getElementById(containerId);

  if (!container) return;

  container.replaceChildren();

  const isSafePhoto =
    typeof photoURL === "string" &&
    (
      photoURL.startsWith("https://") ||
      /^data:image\/(?:jpeg|png|webp);base64,/i.test(photoURL)
    );

  if (!isSafePhoto) {
    container.textContent = fallback;
    return;
  }

  const image =
    document.createElement("img");

  image.alt =
    containerId === "profileAvatar"
      ? "Profile picture"
      : "";

  image.src = photoURL;

  image.addEventListener(
    "error",
    () => {
      image.remove();
      container.textContent = fallback;
    },
    { once: true }
  );

  container.appendChild(image);

}


function setInputValue(id, value) {

  const input =
    document.getElementById(id);

  if (input) {
    input.value =
      typeof value === "string"
        ? value
        : "";
  }

}


function formatMemberSince(value) {

  let date = null;

  if (value && typeof value.toDate === "function") {
    date = value.toDate();
  } else if (value && Number.isFinite(value.seconds)) {
    date = new Date(value.seconds * 1000);
  } else if (typeof value === "string" || typeof value === "number") {
    date = new Date(value);
  }

  if (!date || Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString(
    undefined,
    {
      month: "short",
      year: "numeric"
    }
  );

}


async function saveProfileDetails(event) {

  event.preventDefault();

  if (!currentUser || !db) {
    showAccountNotice(
      "Your profile cannot be saved while Firebase is disconnected.",
      "error"
    );
    return;
  }

  const name =
    document.getElementById("profileFullName").value.trim();

  if (!name) {
    showAccountNotice(
      "Enter your full name before saving.",
      "error"
    );
    return;
  }

  const dateOfBirth =
    document.getElementById("profileDateOfBirth").value;

  if (
    dateOfBirth &&
    dateOfBirth > new Date().toISOString().slice(0, 10)
  ) {
    showAccountNotice(
      "Date of birth cannot be in the future.",
      "error"
    );
    return;
  }

  const updates = {
    name,
    countryCode:
      document.getElementById("profileCountryCode").value,
    phoneNumber:
      document.getElementById("profilePhoneNumber").value.trim(),
    dateOfBirth,
    gender:
      document.getElementById("profileGender").value
  };

  try {
    await db
      .collection("users")
      .doc(currentUser.id)
      .set(updates, { merge: true });

    currentUser = {
      ...currentUser,
      ...updates
    };

    localStorage.setItem(
      "mcqCurrentUser",
      JSON.stringify(currentUser)
    );

    updateUserInterface();

    showAccountNotice(
      "Your profile has been saved.",
      "success"
    );
  } catch (error) {
    console.error(
      "Profile save error:",
      error
    );

    showAccountNotice(
      "Unable to save your profile. Please try again.",
      "error"
    );
  }

}


async function handleProfilePhotoSelection(event) {

  const input = event.currentTarget;
  const file = input.files && input.files[0];

  if (!file) return;

  if (!currentUser || !db) {
    showAccountNotice(
      "Your picture cannot be saved while Firebase is disconnected.",
      "error"
    );
    input.value = "";
    return;
  }

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (!allowedTypes.includes(file.type)) {
    showAccountNotice(
      "Choose a JPG, PNG, or WebP image.",
      "error"
    );
    input.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    showAccountNotice(
      "Choose an image smaller than 5 MB.",
      "error"
    );
    input.value = "";
    return;
  }

  try {
    const photoURL =
      await resizeProfilePhoto(file);

    await db
      .collection("users")
      .doc(currentUser.id)
      .set(
        { photoURL },
        { merge: true }
      );

    currentUser = {
      ...currentUser,
      photoURL
    };

    localStorage.setItem(
      "mcqCurrentUser",
      JSON.stringify(currentUser)
    );

    updateUserInterface();

    showAccountNotice(
      "Your profile picture has been updated.",
      "success"
    );
  } catch (error) {
    console.error(
      "Profile picture update error:",
      error
    );

    showAccountNotice(
      "Unable to update your picture. Please try a different image.",
      "error"
    );
  } finally {
    input.value = "";
  }

}


function resizeProfilePhoto(file) {

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => {
      reject(new Error("Could not read the selected image."));
    };

    reader.onload = () => {
      const image = new Image();

      image.onerror = () => {
        reject(new Error("The selected file is not a readable image."));
      };

      image.onload = () => {
        const size = 256;
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          reject(new Error("Image processing is unavailable."));
          return;
        }

        canvas.width = size;
        canvas.height = size;

        const scale = Math.max(
          size / image.width,
          size / image.height
        );
        const width = image.width * scale;
        const height = image.height * scale;

        context.drawImage(
          image,
          (size - width) / 2,
          (size - height) / 2,
          width,
          height
        );

        const photoURL =
          canvas.toDataURL("image/jpeg", 0.82);

        if (photoURL.length > 900000) {
          reject(new Error("Processed image exceeds the profile size limit."));
          return;
        }

        resolve(photoURL);
      };

      image.src = String(reader.result);
    };

    reader.readAsDataURL(file);
  });

}


async function saveAnswerRevealPreference(mode) {

  if (mode !== "instant" && mode !== "current") return;
  if (!currentUser) return;

  answerRevealMode = mode;
  currentUser.answerRevealMode = mode;

  localStorage.setItem(
    "mcqAnswerRevealMode",
    mode
  );

  localStorage.setItem(
    "mcqCurrentUser",
    JSON.stringify(currentUser)
  );

  if (!db) {
    showAccountNotice(
      "Preference saved on this device, but Firebase is disconnected.",
      "error"
    );
    return;
  }

  try {
    await db
      .collection("users")
      .doc(currentUser.id)
      .set(
        { answerRevealMode: mode },
        { merge: true }
      );

    hideAccountNotice();
  } catch (error) {
    console.error(
      "Answer reveal preference save error:",
      error
    );

    showAccountNotice(
      "Preference saved on this device, but could not sync to your account.",
      "error"
    );
  }

}


function showAccountNotice(message, type) {

  const notice =
    document.getElementById("accountNotice");

  if (!notice) return;

  notice.textContent = message;
  notice.className =
    `account-notice ${type}`;
  notice.setAttribute(
    "role",
    type === "error"
      ? "alert"
      : "status"
  );
  notice.setAttribute(
    "aria-live",
    type === "error"
      ? "assertive"
      : "polite"
  );

}


function hideAccountNotice() {

  document
    .getElementById("accountNotice")
    ?.classList.add("hidden");

}


/* =========================================================
   DASHBOARD
   ========================================================= */

function openDashboard() {

  if (!currentUser) {

    showScreen("loginScreen");

    return;

  }


  showScreen(
    "dashboardScreen"
  );


  updateUserInterface();

  loadDashboardStats();

}


function filterDashboardQuizzes() {

  const search =
    document
      .getElementById("dashboardSearch")
      ?.value
      .trim()
      .toLowerCase() || "";

  const cards =
    Array.from(
      document.querySelectorAll(
        "#practiceLibrary .category-card"
      )
    );

  let visibleCount = 0;

  cards.forEach(card => {
    const text = card.textContent.toLowerCase();
    const matches = !search || text.includes(search);

    card.hidden = !matches;

    if (matches) {
      visibleCount += 1;
    }
  });

  const ncsmSection =
    document.getElementById("ncsmLibrary");

  const ncsmMatches =
    !search ||
    (ncsmSection &&
      ncsmSection.textContent.toLowerCase().includes(search)) ||
    NCSM_SUBJECTS.some(subject =>
      subject.toLowerCase().includes(search)
    );

  if (ncsmSection) {
    ncsmSection.hidden = !ncsmMatches;
  }

  if (ncsmMatches) {
    visibleCount += 1;
  }

  const status =
    document.getElementById("dashboardSearchStatus");

  if (status) {
    status.textContent =
      search && visibleCount === 0
        ? `No subjects found for “${search}”. Try another search.`
        : search
          ? `${visibleCount} ${visibleCount === 1 ? "subject" : "subjects"} found.`
          : "";
  }

}


/* =========================================================
   NCSM SUBJECT SETUP
   ========================================================= */

function setupNCSMSubjectSelector() {

  const container =
    document.getElementById(
      "ncsmSubjects"
    );


  if (!container) return;


  container.innerHTML = "";

  NCSM_SUBJECTS.forEach(
    (subject, index) => {

      const card =
        document.createElement(
          "article"
        );


      card.className =
        "subject-card";

      const chapters =
        NCSM_CHAPTERS[subject] || [];

      const subjectQuestions =
        allQuestionsCache.filter(
          question => question.subject === subject
        );


      card.innerHTML = `

        <div class="subject-card-art ncsm-subject-art ncsm-art-${index % 6}" aria-hidden="true">
          <span>NCSM CURATED MATERIALS</span>
          <i>${NCSM_SUBJECT_ICONS[index % NCSM_SUBJECT_ICONS.length]}</i>
        </div>

        <div class="subject-top">

          <div class="subject-number">
            ${String(index + 1).padStart(2, "0")}
          </div>

          <div class="subject-title-wrap">

            <h3>
              ${escapeHTML(subject)}
            </h3>

            <p>
              ${ncsmQuestionCountsLoaded
                ? `${chapters.length} chapters · ${subjectQuestions.length} questions`
                : ncsmQuestionCountsLoading
                  ? `${chapters.length} chapters · Checking question availability...`
                  : `${chapters.length} chapters · Question count not checked`}
            </p>

          </div>

          <button
            type="button"
            class="ncsm-subject-open-btn"
            data-subject="${escapeHTML(subject)}"
          >
            View subject
            <span aria-hidden="true">→</span>
          </button>

        </div>

      `;


      container.appendChild(card);

    }
  );

}


function openSubjectDetails(category, subject, source) {

  if (!currentUser) {
    showScreen("loginScreen");
    return;
  }

  if (
    category === "NCSM"
      ? !NCSM_SUBJECTS.includes(subject)
      : !DEMO_SUBJECT_DETAILS[category]
  ) {
    return;
  }

  subjectDetailCategory = category;
  subjectDetailName = subject;
  subjectDetailSource = source;

  const search =
    document.getElementById("subjectTopicSearch");

  if (search) search.value = "";

  renderSubjectDetails();
  showScreen("subjectDetailScreen");

}


function renderSubjectDetails() {

  const hero =
    document.getElementById("subjectDetailHero");
  const topicsContainer =
    document.getElementById("subjectDetailTopics");

  if (!hero || !topicsContainer || !subjectDetailName) return;

  const isNcsm =
    subjectDetailCategory === "NCSM";
  const demoDetails =
    DEMO_SUBJECT_DETAILS[subjectDetailName];
  const chapters =
    isNcsm
      ? NCSM_CHAPTERS[subjectDetailName] || []
      : [];
  const subjectQuestions =
    isNcsm
      ? allQuestionsCache.filter(
          question => question.subject === subjectDetailName
        )
      : [];
  const detailCount =
    isNcsm ? chapters.length : demoDetails.topics.length;
  const questionCountText =
    isNcsm
      ? ncsmQuestionCountsLoaded
        ? String(subjectQuestions.length)
        : ncsmQuestionCountsLoading
          ? "Checking"
          : "Not checked"
      : String(demoDetails.topics.length);
  const artClass =
    isNcsm
      ? `ncsm-art-${Math.max(0, NCSM_SUBJECTS.indexOf(subjectDetailName)) % 6}`
      : demoDetails.artClass;
  const icon =
    isNcsm
      ? NCSM_SUBJECT_ICONS[
          Math.max(0, NCSM_SUBJECTS.indexOf(subjectDetailName)) %
            NCSM_SUBJECT_ICONS.length
        ]
      : demoDetails.icon;
  const description =
    isNcsm
      ? `Explore ${subjectDetailName} through ${chapters.length} curated chapters. Choose a chapter below to check its questions and begin practice.`
      : demoDetails.description;

  document.getElementById("subjectDetailBreadcrumb").textContent =
    subjectDetailName;
  document.getElementById("subjectDetailTopicsHeading").textContent =
    isNcsm ? "Explore chapters" : "Explore sub-categories";
  document.getElementById("subjectDetailTopicsDescription").textContent =
    isNcsm
      ? "Choose a chapter to view its availability and start practicing."
      : "Choose a demo topic to see sample questions.";
  document.getElementById("subjectTopicSearch").placeholder =
    isNcsm ? "Filter chapters..." : "Filter topics...";

  hero.innerHTML = `
    <div class="subject-detail-art ${artClass}" aria-hidden="true">
      <span>${isNcsm ? "NCSM CURATED SUBJECT" : "DEMO SUBJECT"}</span>
      <i>${icon}</i>
    </div>
    <div class="subject-detail-copy">
      <span class="category-kicker">${isNcsm ? "SPECIALIZED COLLECTION" : "SUBJECT"}</span>
      <h1 id="subjectDetailTitle">${escapeHTML(subjectDetailName)}</h1>
      <p>${escapeHTML(description)}</p>
      <button type="button" class="btn btn-primary subject-detail-browse-btn">
        Browse ${isNcsm ? "chapters" : "topics"} <span aria-hidden="true">↓</span>
      </button>
    </div>
    <aside class="subject-detail-summary">
      <div class="subject-detail-summary-heading">
        <span>${isNcsm ? "CURRICULUM" : "PRACTICE COLLECTION"}</span>
        <strong>${isNcsm ? "Subject track" : "Sample topics"}</strong>
      </div>
      <p>${isNcsm ? "Chapter-based practice" : "Topic-based demo quizzes"}</p>
      <div class="subject-detail-summary-line" aria-hidden="true"></div>
      <div class="subject-detail-summary-foot">
        <span>${isNcsm ? `${chapters.length} chapters` : `${demoDetails.topics.length} sample topics`}</span>
        <span>${isNcsm ? "Self-paced" : "Practice mode"}</span>
      </div>
    </aside>
  `;

  document.getElementById("subjectDetailStats").innerHTML = `
    <div><span>SUB-TOPICS</span><strong>${detailCount}</strong><small>${isNcsm ? "Curated chapters" : "Sample learning areas"}</small></div>
    <div><span>${isNcsm ? "QUESTIONS" : "SAMPLE QUIZZES"}</span><strong>${questionCountText}</strong><small>${isNcsm ? ncsmQuestionCountsLoaded ? "In this subject" : "Availability" : "One per topic"}</small></div>
    <div><span>FORMAT</span><strong>${isNcsm ? "Chapter" : "Demo"}</strong><small>Practice quizzes</small></div>
    <div><span>PACE</span><strong>Self-paced</strong><small>Practice in your own time</small></div>
  `;

  const topicCards =
    isNcsm
      ? chapters.map((chapter, index) => {
          const questionCount = subjectQuestions.filter(
            question => question.chapter === chapter
          ).length;
          const unavailable =
            ncsmQuestionCountsLoaded && questionCount === 0;
          const checking =
            ncsmQuestionCountsLoading;
          const availability =
            ncsmQuestionCountsLoaded
              ? unavailable
                ? "No questions available yet"
                : `${questionCount} ${questionCount === 1 ? "question" : "questions"} available`
              : checking
                ? "Checking question availability..."
                : "Question count not checked";
          const chapterStatus =
            ncsmQuestionCountsLoaded
              ? unavailable
                ? "Unavailable"
                : "Available"
              : checking
                ? "Checking"
                : "Not checked";

          return `
            <article class="subject-topic-card">
              <div class="subject-topic-art ncsm-art-${index % 6}" aria-hidden="true">
                <span>CHAPTER ${String(index + 1).padStart(2, "0")}</span>
                <i>${NCSM_SUBJECT_ICONS[index % NCSM_SUBJECT_ICONS.length]}</i>
              </div>
              <div class="subject-topic-copy">
                <span class="category-kicker">NCSM CHAPTER</span>
                <h3>${escapeHTML(chapter)}</h3>
                <p>Chapter from the ${escapeHTML(subjectDetailName)} subject track.</p>
                <div class="subject-topic-meta">
                  <span>${escapeHTML(availability)}</span>
                  <span class="subject-topic-progress">${chapterStatus}</span>
                </div>
                <button
                  type="button"
                  class="btn btn-primary detail-topic-start-btn"
                  data-kind="ncsm"
                  data-subject="${escapeHTML(subjectDetailName)}"
                  data-topic="${escapeHTML(chapter)}"
                  ${unavailable || checking ? "disabled" : ""}
                >${unavailable ? "No questions yet" : checking ? "Checking..." : "Start chapter"}</button>
              </div>
            </article>
          `;
        })
      : demoDetails.topics.map((topic, index) => `
          <article class="subject-topic-card">
            <div class="subject-topic-art ${demoDetails.artClass}" aria-hidden="true">
              <span>TOPIC ${String(index + 1).padStart(2, "0")}</span>
              <i>${topic.icon}</i>
            </div>
            <div class="subject-topic-copy">
              <span class="category-kicker">DEMO TOPIC</span>
              <h3>${escapeHTML(topic.title)}</h3>
              <p>${escapeHTML(topic.description)}</p>
              <div class="subject-topic-meta">
                <span>Sample practice quiz</span>
                <span class="subject-topic-progress">Ready to explore</span>
              </div>
              <button
                type="button"
                class="btn btn-primary detail-topic-start-btn"
                data-kind="demo"
                data-category="${escapeHTML(subjectDetailName)}"
                data-topic="${escapeHTML(topic.title)}"
              >Try topic quiz</button>
            </div>
          </article>
        `);

  topicsContainer.innerHTML = topicCards.join("");
  filterSubjectDetailTopics();

}


function filterSubjectDetailTopics() {

  const search =
    document.getElementById("subjectTopicSearch")
      ?.value
      .trim()
      .toLowerCase() || "";
  const cards =
    Array.from(
      document.querySelectorAll("#subjectDetailTopics .subject-topic-card")
    );
  const visibleCount =
    cards.filter(card => {
      const matches =
        !search || card.textContent.toLowerCase().includes(search);
      card.hidden = !matches;
      return matches;
    }).length;
  const status =
    document.getElementById("subjectTopicSearchStatus");

  if (status) {
    status.textContent =
      search && visibleCount === 0
        ? `No ${subjectDetailCategory === "NCSM" ? "chapters" : "topics"} found. Try another search.`
        : search
          ? `${visibleCount} ${visibleCount === 1 ? "result" : "results"}`
          : "";
  }

}


function returnFromSubjectDetails() {

  if (subjectDetailSource === "ncsm") {
    showScreen("ncsmScreen");
    return;
  }

  openDashboard();

}


/* =========================================================
   OPEN NCSM
   ========================================================= */

function openNCSM() {

  if (!currentUser) {

    showScreen("loginScreen");

    return;

  }


  showScreen("ncsmScreen");

  loadNCSMQuestionCounts();

}


async function loadNCSMQuestionCounts() {

  if (!firebaseReady || !db) {
    ncsmQuestionCountsLoaded = false;
    ncsmQuestionCountsLoading = false;
    setupNCSMSubjectSelector();
    return;
  }

  ncsmQuestionCountsLoading = true;
  setupNCSMSubjectSelector();

  try {
    const snapshot = await db
      .collection("questions")
      .where("category", "==", "NCSM")
      .get();

    allQuestionsCache = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    ncsmQuestionCountsLoaded = true;

  } catch (error) {
    console.error("NCSM question count loading error:", error);
    ncsmQuestionCountsLoaded = false;

  } finally {
    ncsmQuestionCountsLoading = false;
    setupNCSMSubjectSelector();
    if (subjectDetailCategory === "NCSM") {
      renderSubjectDetails();
    }
  }

}


/* =========================================================
   START NCSM CHAPTER
   ========================================================= */

async function startNCSMChapter(
  subject,
  chapter
) {

  currentCategory =
    "NCSM";

  currentSubject =
    subject;

  currentChapter =
    chapter;

  currentMode =
    "exam";


  await startQuiz(
    "NCSM",
    "exam",
    subject,
    chapter
  );

}


/* =========================================================
   GENERAL / COMPETITIVE QUIZ BUTTONS
   ========================================================= */

document.addEventListener(
  "click",
  event => {

    const button =
      event.target.closest(
        ".practice-btn, .exam-btn"
      );


    if (!button) return;


    const category =
      button.dataset.cat;


    const mode =
      button.dataset.mode;


    startQuiz(
      category,
      mode,
      "",
      ""
    );

  }
);


/* =========================================================
   START QUIZ
   ========================================================= */

async function startQuiz(
  category,
  mode = "exam",
  subject = "",
  chapter = ""
) {

  if (!currentUser) {

    showScreen("loginScreen");

    return;

  }

  const activeScreen =
    document.querySelector(".container:not(.hidden)");

  if (activeScreen && activeScreen.id !== "quizScreen") {
    quizReturnScreen = activeScreen.id;
  }

  currentCategory =
    category;

  currentMode =
    mode;

  currentSubject =
    subject;

  currentChapter =
    chapter;


  try {

    let questions = [];


    if (
      firebaseReady &&
      db
    ) {

      let query =
        db
          .collection("questions")
          .where(
            "category",
            "==",
            category
          );


      const snapshot =
        await query.get();


      questions =
        snapshot.docs.map(
          doc => ({
            id: doc.id,
            ...doc.data()
          })
        );

      if (category !== "NCSM" && chapter) {
        questions = questions.filter(
          question =>
            question.topic === chapter ||
            question.subcategory === chapter ||
            question.chapter === chapter
        );
      }


      if (category === "NCSM") {
        allQuestionsCache = questions;
        ncsmQuestionCountsLoaded = true;
      }

    }


    /*
     * Filter NCSM subject/chapter
     */

    if (
      category === "NCSM" &&
      subject
    ) {

      questions =
        questions.filter(
          question =>
            question.subject === subject
        );

    }


    if (
      category === "NCSM" &&
      chapter
    ) {

      questions =
        questions.filter(
          question =>
            question.chapter === chapter
        );

    }


    if (category === "NCSM") {
      questions = sortQuestionsByOrder(questions);
    } else {
      questions = shuffleArray(questions);
    }


    /*
     * Practice / exam question count
     */

    const questionLimit =
      questions.length;


    currentQuiz =
      questions.slice(
        0,
        questionLimit
      );


    /*
     * If Firebase has no questions,
     * create a small demo question set.
     */

    if (
      currentQuiz.length === 0
    ) {

      if (category === "NCSM") {
        openSubjectDetails(
          "NCSM",
          subject,
          "ncsm"
        );
        return;
      }

      currentQuiz =
        createDemoQuestions(
          category,
          subject,
          chapter,
          mode === "practice"
            ? 10
            : 5
        );

    }


    currentQuestionIndex = 0;


    userAnswers =
      new Array(
        currentQuiz.length
      ).fill(null);

    flaggedQuestions =
      new Set();


    const title =
      buildQuizTitle(
        category,
        mode,
        subject,
        chapter
      );


    setText(
      "quizTitle",
      title
    );


    setText(
      "totalQuestions",
      currentQuiz.length
    );


    showScreen("quizScreen");


    renderQuestion();


  } catch (error) {

    console.error(
      "Quiz loading error:",
      error
    );

    if (category === "NCSM") {
      await openNCSM();
      return;
    }


    currentQuiz =
      createDemoQuestions(
        category,
        subject,
        chapter,
        mode === "practice"
          ? 10
          : 5
      );


    currentQuestionIndex = 0;

    userAnswers =
      new Array(
        currentQuiz.length
      ).fill(null);

    flaggedQuestions =
      new Set();


    showScreen("quizScreen");

    renderQuestion();

  }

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

  const createdAt = question.createdAt;

  if (typeof createdAt?.toMillis === "function") {
    return createdAt.toMillis();
  }

  if (createdAt instanceof Date) {
    return createdAt.getTime();
  }

  if (typeof createdAt === "string") {
    const timestamp = Date.parse(createdAt);
    return Number.isNaN(timestamp) ? 0 : timestamp;
  }

  return 0;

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


/* =========================================================
   QUIZ TITLE
   ========================================================= */

function buildQuizTitle(
  category,
  mode,
  subject,
  chapter
) {

  if (category === "NCSM") {

    return (
      "NCSM • " +
      subject +
      " • " +
      chapter
    );

  }


  return (
    category +
    (
      chapter
        ? " • " + chapter
        : ""
    ) +
    " • " +
    (
      mode === "practice"
        ? "Practice Mode"
        : "Mock Exam"
    )
  );

}


/* =========================================================
   CREATE DEMO QUESTIONS
   ========================================================= */

function createDemoQuestions(
  category,
  subject,
  chapter,
  count
) {

  const questions = [];


  for (
    let i = 1;
    i <= count;
    i++
  ) {

    questions.push({

      id:
        "demo-" +
        Date.now() +
        "-" +
        i,

      question:
        category === "NCSM"
          ? `${subject} - ${chapter}: Demo Question ${i}`
          : chapter
            ? `${chapter}: Demo Question ${i}`
            : `${category}: Demo Question ${i}`,

      options: [
        "Option A",
        "Option B",
        "Option C",
        "Option D"
      ],

      correct: 0,

      explanation:
        "This is a demonstration question. Add real questions from the Admin Panel.",

      category,

      subject,

      chapter

    });

  }


  return questions;

}


/* =========================================================
   RENDER QUESTION
   ========================================================= */

function renderQuestion() {

  if (
    !currentQuiz.length
  ) return;


  const question =
    currentQuiz[
      currentQuestionIndex
    ];


  setText(
    "currentQuestion",
    currentQuestionIndex + 1
  );

  setText(
    "questionNumberBadge",
    "Q" + (currentQuestionIndex + 1)
  );


  setText(
    "totalQuestions",
    currentQuiz.length
  );


  setText(
    "questionText",
    question.question ||
    "Question unavailable"
  );

  updateFlagButton();


  const optionsContainer =
    document.getElementById(
      "optionsContainer"
    );


  if (!optionsContainer) return;


  optionsContainer.innerHTML = "";


  const options =
    Array.isArray(
      question.options
    )
      ? question.options
      : [];


  const selectedAnswer =
    userAnswers[currentQuestionIndex];

  const revealInstantly =
    answerRevealMode === "instant" &&
    selectedAnswer !== null &&
    selectedAnswer !== undefined;

  const correctAnswer =
    Number(question.correct);


  options.forEach(
    (option, index) => {

      const button =
        document.createElement(
          "button"
        );


      button.type =
        "button";


      button.className =
        "option-btn";

      button.disabled =
        revealInstantly;


      if (selectedAnswer === index) {

        button.classList.add(
          "selected"
        );

      }

      if (
        revealInstantly &&
        index === correctAnswer
      ) {
        button.classList.add("answer-correct");
      }

      if (
        revealInstantly &&
        selectedAnswer === index &&
        selectedAnswer !== correctAnswer
      ) {
        button.classList.add("answer-incorrect");
      }


      button.innerHTML = `

        <span class="option-letter">
          ${String.fromCharCode(65 + index)}
        </span>

        <span>
          ${escapeHTML(
            String(option)
          )}
        </span>

      `;


      button.addEventListener(
        "click",
        () => {

          selectAnswer(index);

        }
      );


      optionsContainer.appendChild(
        button
      );

    }
  );


  renderFeedback();


  updateQuizProgress();


  const previous =
    document.getElementById(
      "prevBtn"
    );


  const next =
    document.getElementById(
      "nextBtn"
    );


  if (previous) {

    previous.disabled =
      currentQuestionIndex === 0;

  }


  if (next) {

    next.textContent =
      currentQuestionIndex ===
      currentQuiz.length - 1
        ? "Finish Quiz"
        : "Next →";

  }

  persistCurrentNavigationSnapshot();

}


/* =========================================================
   SELECT ANSWER
   ========================================================= */

function selectAnswer(index) {

  const existingAnswer =
    userAnswers[currentQuestionIndex];

  if (
    answerRevealMode === "instant" &&
    existingAnswer !== null &&
    existingAnswer !== undefined
  ) {
    return;
  }

  userAnswers[
    currentQuestionIndex
  ] = index;


  renderQuestion();


  /*
   * Practice mode shows explanation immediately.
   */

  if (
    currentMode === "practice"
  ) {

    renderFeedback();

  }

}


/* =========================================================
   FLAG QUESTION
   ========================================================= */

async function toggleFlagQuestion() {

  const question =
    currentQuiz[
      currentQuestionIndex
    ];

  if (!question || !question.id) {
    alert(
      "This question cannot be flagged because it has no saved question ID."
    );
    return;
  }

  const isFlagged =
    flaggedQuestions.has(
      currentQuestionIndex
    );

  if (isFlagged) {
    flaggedQuestions.delete(
      currentQuestionIndex
    );
  } else {
    flaggedQuestions.add(
      currentQuestionIndex
    );
  }

  updateFlagButton();
  persistCurrentNavigationSnapshot();

  if (!db) return;

  try {

    await db
      .collection("questions")
      .doc(question.id)
      .set(
        isFlagged
          ? {
              adminReviewFlagged: false,
              adminReviewClearedAt:
                firebase.firestore.FieldValue.serverTimestamp(),
              adminReviewClearedBy:
                currentUser?.uid || ""
            }
          : {
              adminReviewFlagged: true,
              adminReviewAt:
                firebase.firestore.FieldValue.serverTimestamp(),
              adminReviewBy:
                currentUser?.uid || ""
            },
        { merge: true }
      );

  } catch (error) {

    console.error(
      "Question flag error:",
      error
    );

    alert(
      "Unable to save the admin review flag. Please try again."
    );

  }

}


function updateFlagButton() {

  const button =
    document.getElementById(
      "flagQuestionBtn"
    );

  if (!button) return;

  const isFlagged =
    flaggedQuestions.has(
      currentQuestionIndex
    );

  button.classList.toggle(
    "flagged",
    isFlagged
  );

  button.textContent =
    isFlagged
      ? "⚑ Reported"
      : "⚑ Report";

  button.setAttribute(
    "aria-pressed",
    String(isFlagged)
  );

}


/* =========================================================
   FEEDBACK
   ========================================================= */

function renderFeedback() {

  const feedback =
    document.getElementById(
      "feedback"
    );


  if (!feedback) return;


  const question =
    currentQuiz[
      currentQuestionIndex
    ];


  const answer =
    userAnswers[
      currentQuestionIndex
    ];

  const hasAnswer =
    answer !== null &&
    answer !== undefined;


  if (
    !hasAnswer ||
    (
      currentMode !== "practice" &&
      answerRevealMode !== "instant"
    )
  ) {

    feedback.classList.add(
      "hidden"
    );

    feedback.classList.remove(
      "correct",
      "incorrect"
    );

    feedback.innerHTML = "";

    return;

  }


  const correct =
    Number(question.correct);


  const isCorrect =
    answer === correct;


  feedback.classList.remove(
    "hidden"
  );


  feedback.classList.remove(
    "correct",
    "incorrect"
  );


  feedback.classList.add(
    isCorrect
      ? "correct"
      : "incorrect"
  );


  if (isCorrect) {

    feedback.innerHTML =
      `<strong>Correct!</strong> ` +
      `${escapeHTML(
        question.explanation ||
        "Good answer."
      )}`;

  } else {

    const correctText =
      question.options &&
      question.options[correct]
        ? question.options[correct]
        : "Correct answer";


    feedback.innerHTML =
      `<strong>Incorrect.</strong> ` +
      `Correct answer: ` +
      `<strong>${escapeHTML(
        String(correctText)
      )}</strong><br>` +
      `${escapeHTML(
        question.explanation ||
        ""
      )}`;

  }

}


/* =========================================================
   QUIZ PROGRESS
   ========================================================= */

function updateQuizProgress() {

  const bar =
    document.getElementById(
      "quizProgressBar"
    );


  if (!bar) return;


  const total =
    currentQuiz.length;


  const current =
    currentQuestionIndex + 1;


  const percentage =
    total
      ? (current / total) * 100
      : 0;


  bar.style.width =
    percentage + "%";

  const progressTrack =
    bar.parentElement;

  if (progressTrack) {
    progressTrack.setAttribute(
      "aria-valuenow",
      String(Math.round(percentage))
    );
  }

}


/* =========================================================
   PREVIOUS QUESTION
   ========================================================= */

function previousQuestion() {

  if (
    currentQuestionIndex <= 0
  ) return;


  currentQuestionIndex--;

  renderQuestion();

}


/* =========================================================
   NEXT QUESTION
   ========================================================= */

function nextQuestion() {

  if (
    currentQuestionIndex <
    currentQuiz.length - 1
  ) {

    currentQuestionIndex++;

    renderQuestion();

    return;

  }


  finishQuiz();

}


/* =========================================================
   FINISH QUIZ
   ========================================================= */

async function finishQuiz() {

  const total =
    currentQuiz.length;


  let score = 0;


  currentQuiz.forEach(
    (question, index) => {

      const answer =
        userAnswers[index];


      if (
        answer !== null &&
        Number(answer) ===
        Number(question.correct)
      ) {

        score++;

      }

    }
  );


  const percentage =
    total
      ? Math.round(
          (score / total) * 100
        )
      : 0;


  lastQuizResult = {

    category:
      currentCategory,

    subject:
      currentSubject,

    chapter:
      currentChapter,

    mode:
      currentMode,

    score,

    total,

    percentage,

    answers:
      [...userAnswers],

    questions:
      [...currentQuiz],

    completedAt:
      new Date().toISOString()

  };

  isHistoricalResultView = false;

  const savedResultId =
    await saveQuizResult(lastQuizResult);

  if (savedResultId) {
    lastQuizResult.resultId = savedResultId;
  }

  openReview();

}


/* =========================================================
   SHOW RESULT
   ========================================================= */

function showResult(result) {

  const score =
    `${result.score}/${result.total}`;


  setText(
    "scoreDisplay",
    score
  );


  let message = "";


  if (
    result.percentage >= 80
  ) {

    message =
      `You scored ${result.percentage}%.`;

  } else if (
    result.percentage >= 50
  ) {

    message =
      `You scored ${result.percentage}%. Keep practicing.`;

  } else {

    message =
      `You scored ${result.percentage}%. Review the answers and try again.`;

  }


  setText(
    "resultMessage",
    message
  );


  const recommendation =
    document.getElementById(
      "recommendation"
    );


  if (recommendation) {

    recommendation.innerHTML = `

      <strong>
        ${escapeHTML(
          result.category
        )}
      </strong>

      ${
        result.subject
          ? " • " +
            escapeHTML(
              result.subject
            )
          : ""
      }

      ${
        result.chapter
          ? " • " +
            escapeHTML(
              result.chapter
            )
          : ""
      }

      <br>

      ${
        result.mode === "practice"
          ? "Practice mode gives immediate explanations."
          : "Review your answers to identify areas that need more practice."
      }

    `;

  }

  const returnLabels = {
    dashboardScreen: "← Back to Dashboard",
    ncsmScreen: "← NCSM Subjects",
    subjectDetailScreen: "← Back to Subject",
    userResultsScreen: "← Score History",
    resultScreen: "← Previous Result",
    reviewScreen: "← Answer Review"
  };

  setText(
    "backToDashboardBtn",
    returnLabels[quizReturnScreen] || "← Back to Dashboard"
  );

  showScreen("resultScreen");

}


/* =========================================================
   OPEN RESULT SCREEN
   ========================================================= */

function openResultScreen() {

  isHistoricalResultView = false;

  if (!lastQuizResult) {

    openDashboard();

    return;

  }


  showResult(
    lastQuizResult
  );

}


/* =========================================================
   REVIEW
   ========================================================= */

function openReview() {

  if (!lastQuizResult) return;

  const result =
    lastQuizResult;
  const questions =
    Array.isArray(result.questions)
      ? result.questions
      : [];
  const answers =
    Array.isArray(result.answers)
      ? result.answers
      : [];

  setText(
    "backToResultBtn",
    isHistoricalResultView
      ? "← Score history"
      : "← Results"
  );

  const title =
    [
      result.category,
      result.subject,
      result.chapter
    ]
      .filter(Boolean)
      .join(" – ") ||
    "Quiz results";

  setText(
    "reviewQuizTitle",
    title
  );

  setText(
    "reviewScoredBy",
    `Scored by ${currentUser?.name || currentUser?.username || "Student"}`
  );

  setText(
    "reviewPercentage",
    `${result.percentage}%`
  );

  setText(
    "reviewFraction",
    `${result.score} / ${result.total}`
  );

  setText(
    "reviewTotal",
    result.total
  );

  setText(
    "reviewCorrect",
    result.score
  );

  setText(
    "reviewWrong",
    Math.max(0, result.total - result.score)
  );

  setText(
    "reviewQuestionCount",
    questions.length
      ? `${questions.length} questions`
      : "Score summary only"
  );

  const scoreRing =
    document.getElementById("reviewScoreRing");

  if (scoreRing) {
    scoreRing.style.setProperty(
      "--review-score",
      `${result.percentage}%`
    );

    scoreRing.setAttribute(
      "aria-label",
      `Quiz score: ${result.percentage} percent`
    );
  }

  const summaryMessage =
    !questions.length
      ? "Your score is saved. Question-by-question details are not available for this attempt."
      : result.percentage >= 80
        ? "Excellent work! Review the cards below to reinforce what you know."
        : result.percentage >= 50
          ? "Good effort. Review the answers below to strengthen your understanding."
          : "Keep practicing. The answer cards below show what to review next.";

  setText(
    "reviewSummaryMessage",
    summaryMessage
  );

  const container =
    document.getElementById(
      "reviewContainer"
    );


  if (!container) return;


  container.innerHTML = "";

  if (!questions.length) {
    container.innerHTML = `
      <div class="scoreboard-no-review">
        <strong>Answer details aren’t available</strong>
        <p>This history record contains the score summary, but not the question-by-question details.</p>
      </div>
    `;
    showScreen("reviewScreen");
    return;
  }

  questions
    .forEach(
      (question, index) => {

        const item =
          document.createElement(
            "div"
          );


        item.className =
          "review-item";


        const selected =
          answers[
            index
          ];

        const correct =
          Number(
            question.correct
          );

        const isAnswered =
          selected !== null &&
          selected !== undefined;

        const isCorrect =
          isAnswered &&
          Number(selected) ===
          correct;

        const selectedText =
          isAnswered &&
          question.options &&
          question.options[selected]
            ? question.options[selected]
            : "Not answered";

        const correctText =
          question.options &&
          question.options[correct]
            ? question.options[correct]
            : "Unavailable";

        const status =
          isCorrect
            ? "correct"
            : isAnswered
              ? "wrong"
              : "unanswered";

        const statusText =
          isCorrect
            ? "✓ Correct"
            : isAnswered
              ? "× Wrong"
              : "Not answered";

        const yourAnswerClass =
          isCorrect
            ? "review-answer-correct"
            : isAnswered
              ? "review-answer-wrong"
              : "review-answer-unanswered";


        item.className =
          `review-item review-item-${status}`;

        item.innerHTML = `
          <div class="review-item-header">
            <span class="review-question-number">Q${index + 1}</span>
            <span class="review-result-badge review-badge-${status}">
              ${statusText}
            </span>
          </div>

          <h3 class="review-question-text">
            ${escapeHTML(question.question || "Question unavailable")}
          </h3>

          <div class="review-answer-grid">
            <div class="review-answer-card ${yourAnswerClass}">
              <span>Your answer</span>
              <strong>${escapeHTML(String(selectedText))}</strong>
            </div>

            ${
              isCorrect
                ? ""
                : `
                  <div class="review-answer-card review-answer-correct">
                    <span>Correct answer</span>
                    <strong>${escapeHTML(String(correctText))}</strong>
                  </div>
                `
            }
          </div>

          ${
            question.explanation
              ? `
                <div class="review-explanation">
                  <div class="review-explanation-heading">
                    <span aria-hidden="true">i</span>
                    <strong>Explanation</strong>
                  </div>
                  <p>${escapeHTML(String(question.explanation))}</p>
                </div>
              `
              : ""
          }
        `;


        container.appendChild(
          item
        );

      }
    );


  showScreen(
    "reviewScreen"
  );

}


function backFromReview() {

  if (isHistoricalResultView) {
    isHistoricalResultView = false;
    openUserResults();
    return;
  }

  openResultScreen();

}


/* =========================================================
   RETAKE QUIZ
   ========================================================= */

function retakeQuiz() {

  if (!lastQuizResult) {

    openDashboard();

    return;

  }


  startQuiz(
    lastQuizResult.category,
    lastQuizResult.mode,
    lastQuizResult.subject,
    lastQuizResult.chapter
  );

}


/* =========================================================
   EXIT QUIZ
   ========================================================= */

function exitQuiz() {

  const shouldExit =
    confirm(
      "Are you sure you want to exit this quiz? Your current progress will not be saved."
    );


  if (shouldExit) {
    returnFromQuiz();
  }

}


function returnFromQuiz() {

  if (quizReturnScreen === "dashboardScreen") {
    openDashboard();
    return;
  }

  if (quizReturnScreen === "userResultsScreen") {
    openUserResults();
    return;
  }

  if (
    quizReturnScreen === "ncsmScreen" ||
    quizReturnScreen === "subjectDetailScreen" ||
    quizReturnScreen === "resultScreen" ||
    quizReturnScreen === "reviewScreen"
  ) {
    showScreen(quizReturnScreen);
    return;
  }

  openDashboard();

}


/* =========================================================
   SAVE RESULT
   ========================================================= */

async function saveQuizResult(
  result
) {

  if (
    !firebaseReady ||
    !db ||
    !currentUser
  ) return null;


  try {

    const savedResult =
      await db
      .collection("results")
      .add({

        userId:
          currentUser.id,

        username:
          currentUser.username ||
          "",

        name:
          currentUser.name ||
          "",

        category:
          result.category,

        subject:
          result.subject,

        chapter:
          result.chapter,

        mode:
          result.mode,

        score:
          result.score,

        total:
          result.total,

        percentage:
          result.percentage,

        completedAt:
          firebase.firestore.FieldValue.serverTimestamp()

      });

    return savedResult.id;

  } catch (error) {

    console.error(
      "Could not save result:",
      error
    );

    return null;
  }

}


/* =========================================================
   LOAD DASHBOARD STATS
   ========================================================= */

async function loadDashboardStats() {

  if (
    !currentUser ||
    !firebaseReady ||
    !db
  ) {

    return;

  }


  try {

    const snapshot =
      await db
        .collection("results")
        .where(
          "userId",
          "==",
          currentUser.id
        )
        .get();


    const results =
      snapshot.docs.map(
        doc => doc.data()
      );


    const quizzes =
      results.length;


    const questions =
      results.reduce(
        (
          total,
          result
        ) =>
          total +
          Number(
            result.total || 0
          ),
        0
      );


    const average =
      quizzes
        ? Math.round(
            results.reduce(
              (
                total,
                result
              ) =>
                total +
                Number(
                  result.percentage ||
                  0
                ),
              0
            ) / quizzes
          )
        : 0;


    const best =
      quizzes
        ? Math.max(
            ...results.map(
              result =>
                Number(
                  result.percentage ||
                  0
                )
            )
          )
        : 0;


    setText(
      "statQuizzes",
      quizzes
    );


    setText(
      "statQuestions",
      questions
    );


    setText(
      "statScore",
      average + "%"
    );


    setText(
      "statBest",
      best + "%"
    );


    setText(
      "profileQuizCount",
      quizzes
    );


    setText(
      "profileBestScore",
      best + "%"
    );


  } catch (error) {

    console.error(
      "Dashboard stats error:",
      error
    );

  }

}


/* =========================================================
   USER RESULTS PAGE
   ========================================================= */

async function openUserResults() {

  if (!currentUser) {

    showScreen("loginScreen");

    return;

  }


  showScreen(
    "userResultsScreen"
  );

  isHistoricalResultView = false;

  const container =
    document.getElementById(
      "userResultsContainer"
    );


  if (!container) return;

  updateResultSummary([]);
  userResultCache = [];
  setText("scoreboardResultsCount", "Loading quiz history...");

  container.innerHTML =
    `<div class="empty-state">
      <div class="empty-state-icon">⏳</div>
      <p>Loading results...</p>
    </div>`;


  if (
    !firebaseReady ||
    !db
  ) {

    renderResultsUnavailable("Firebase is not connected.");

    return;

  }


  try {

    const snapshot =
      await db
        .collection("results")
        .where(
          "userId",
          "==",
          currentUser.id
        )
        .get();


    const results =
      snapshot.docs
        .map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
        .sort(
          (
            a,
            b
          ) => {

            const dateA =
              getResultDate(a);

            const dateB =
              getResultDate(b);

            return dateB - dateA;

          }
        );

    userResultCache = results;

    updateResultSummary(
      results
    );

    renderQuizScoreboard(results);


  } catch (error) {

    console.error(
      "Results error:",
      error
    );


    renderResultsUnavailable("Please try again.");

  }

}


function renderResultsUnavailable(message) {

  const container =
    document.getElementById("userResultsContainer");

  if (!container) return;

  container.innerHTML = `
    <div class="empty-state">
      <div class="empty-state-icon">⚠️</div>
      <h3>Could not load results</h3>
      <p>${escapeHTML(message)}</p>
    </div>
  `;

  setText("scoreboardResultsCount", "History unavailable");

}


function renderQuizScoreboard(results) {

  const container =
    document.getElementById("userResultsContainer");

  if (!container) return;

  const searchTerm =
    document.getElementById("scoreboardSearch")?.value
      .trim()
      .toLocaleLowerCase() || "";

  const groups = new Map();

  results.forEach(result => {
    const key = JSON.stringify([
      result.category || "",
      result.subject || "",
      result.chapter || "",
      result.mode || ""
    ]);

    if (!groups.has(key)) {
      groups.set(key, {
        category: result.category || "",
        subject: result.subject || "",
        chapter: result.chapter || "",
        mode: result.mode || "",
        attempts: []
      });
    }

    groups.get(key).attempts.push(result);
  });

  const filteredGroups =
    Array.from(groups.values()).filter(group => {
      const searchable =
        [
          group.category,
          group.subject,
          group.chapter,
          group.mode
        ]
          .join(" ")
          .toLocaleLowerCase();

      return searchable.includes(searchTerm);
    });

  const visibleAttempts =
    filteredGroups.reduce(
      (count, group) => count + group.attempts.length,
      0
    );

  setText(
    "scoreboardResultsCount",
    `${filteredGroups.length} ${filteredGroups.length === 1 ? "quiz" : "quizzes"} · ${visibleAttempts} ${visibleAttempts === 1 ? "attempt" : "attempts"}`
  );

  container.innerHTML = "";

  if (!filteredGroups.length) {
    const emptyState = document.createElement("div");
    emptyState.className = "scoreboard-empty-state";
    emptyState.innerHTML = searchTerm
      ? `<strong>No matching quizzes</strong><p>Try another quiz, subject, or category name.</p>`
      : `<strong>No quiz results yet</strong><p>Complete your first quiz and your attempts will appear here.</p>`;
    container.appendChild(emptyState);
    return;
  }

  filteredGroups.forEach((group, index) => {
    const latestAttempt = group.attempts[0];
    const quizTitle =
      [group.subject || group.category || "Quiz", group.chapter]
        .filter(Boolean)
        .join(" — ");
    const quizSubtitle =
      [
        group.category && group.subject ? group.category : "",
        group.mode === "practice" ? "Practice" : "Mock test"
      ]
        .filter(Boolean)
        .join(" · ");

    const card = document.createElement("article");
    card.className = "scoreboard-quiz-card";
    card.innerHTML = `
      <div class="scoreboard-card-heading">
        <span class="scoreboard-quiz-number">${String(index + 1).padStart(2, "0")}</span>
        <div class="scoreboard-quiz-title">
          <h3>${escapeHTML(quizTitle)}</h3>
          <p>${escapeHTML(quizSubtitle)}</p>
        </div>
        <button type="button" class="scoreboard-retry-button">↻ <span>Retry</span></button>
      </div>
      <div class="scoreboard-attempts-heading">
        <strong>${group.attempts.length} ${group.attempts.length === 1 ? "Attempt" : "Attempts"}</strong>
        <span>Latest: ${escapeHTML(formatScoreAttemptDate(getResultDate(latestAttempt)))}</span>
      </div>
      <div class="scoreboard-attempt-list"></div>
    `;

    card
      .querySelector(".scoreboard-retry-button")
      .addEventListener("click", () => {
        startQuiz(
          latestAttempt.category || group.category,
          latestAttempt.mode || group.mode || "exam",
          latestAttempt.subject || group.subject,
          latestAttempt.chapter || group.chapter
        );
      });

    const attemptList =
      card.querySelector(".scoreboard-attempt-list");

    group.attempts.forEach(attempt => {
      const percentage = getSafeResultPercentage(attempt);
      const score = Number(attempt.score) || 0;
      const total = Number(attempt.total) || 0;
      const row = document.createElement("div");
      row.className = "scoreboard-attempt-row";
      row.innerHTML = `
        <div class="scoreboard-attempt-result">
          <strong>${score} / ${total}</strong>
          <span>${escapeHTML(formatScoreAttemptDate(getResultDate(attempt)))}</span>
        </div>
        <div
          class="scoreboard-progress-track${percentage < 40 ? " is-low" : percentage < 60 ? " is-mid" : ""}"
          role="progressbar"
          aria-label="Score ${percentage}%"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="${percentage}"
        ><span style="width: ${percentage}%"></span></div>
        <div class="scoreboard-attempt-grade">
          <strong>${percentage}%</strong>
          <span class="scoreboard-grade-pill${percentage < 40 ? " is-low" : percentage < 60 ? " is-mid" : ""}">${escapeHTML(getScoreLabel(percentage))}</span>
        </div>
        <button type="button" class="scoreboard-view-button">View</button>
      `;

      row
        .querySelector(".scoreboard-view-button")
        .addEventListener("click", () => viewSavedQuizResult(attempt));

      attemptList.appendChild(row);
    });

    container.appendChild(card);
  });

}


function viewSavedQuizResult(result) {

  isHistoricalResultView = true;

  if (
    lastQuizResult &&
    lastQuizResult.resultId &&
    lastQuizResult.resultId === result.id
  ) {
    openReview();
    return;
  }

  lastQuizResult = {
    ...result,
    score: Number(result.score) || 0,
    total: Number(result.total) || 0,
    percentage: getSafeResultPercentage(result),
    answers: Array.isArray(result.answers) ? result.answers : [],
    questions: Array.isArray(result.questions) ? result.questions : []
  };

  openReview();

}


function getSafeResultPercentage(result) {

  const percentage = Number(result.percentage);

  if (!Number.isFinite(percentage)) return 0;

  return Math.min(100, Math.max(0, Math.round(percentage)));

}


function getScoreLabel(percentage) {

  if (percentage >= 90) return "Excellent";
  if (percentage >= 75) return "Very good";
  if (percentage >= 60) return "Good";
  if (percentage >= 40) return "Fair";
  return "Needs work";

}


function formatScoreAttemptDate(date) {

  if (!date || isNaN(date.getTime()) || date.getTime() === 0) {
    return "Date unavailable";
  }

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });

}


/* =========================================================
   RESULT SUMMARY
   ========================================================= */

function updateResultSummary(
  results
) {

  const quizKeys = new Set(
    results.map(result =>
      JSON.stringify([
        result.category || "",
        result.subject || "",
        result.chapter || "",
        result.mode || ""
      ])
    )
  );

  const bestScore = results.reduce(
    (best, result) =>
      Math.max(best, getSafeResultPercentage(result)),
    0
  );

  const totalCorrect = results.reduce(
    (sum, result) => sum + Math.max(0, Number(result.score) || 0),
    0
  );

  const totalQuestions = results.reduce(
    (sum, result) => sum + Math.max(0, Number(result.total) || 0),
    0
  );

  const accuracy = totalQuestions
    ? Math.round((totalCorrect / totalQuestions) * 100)
    : 0;

  setText("scoreboardQuizzesTaken", quizKeys.size);
  setText("scoreboardTotalAttempts", results.length);
  setText("scoreboardBestScore", `${bestScore}%`);
  setText("scoreboardDayStreak", calculateScoreDayStreak(results));
  setText("scoreboardAccuracy", `${accuracy}%`);

}


function calculateScoreDayStreak(results) {

  const resultDays = new Set(
    results
      .map(getResultDate)
      .filter(date => date.getTime() > 0)
      .map(date =>
        `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
      )
  );

  const currentDay = new Date();
  currentDay.setHours(0, 0, 0, 0);

  const todayKey =
    `${currentDay.getFullYear()}-${currentDay.getMonth()}-${currentDay.getDate()}`;

  if (!resultDays.has(todayKey)) {
    currentDay.setDate(currentDay.getDate() - 1);
    const yesterdayKey =
      `${currentDay.getFullYear()}-${currentDay.getMonth()}-${currentDay.getDate()}`;

    if (!resultDays.has(yesterdayKey)) return 0;
  }

  let streak = 0;

  while (resultDays.has(
    `${currentDay.getFullYear()}-${currentDay.getMonth()}-${currentDay.getDate()}`
  )) {
    streak += 1;
    currentDay.setDate(currentDay.getDate() - 1);
  }

  return streak;

}


/* =========================================================
   ACCOUNT
   ========================================================= */

async function openAccount() {

  if (!currentUser) {

    showScreen("loginScreen");

    return;

  }

  hideAccountNotice();

  showScreen(
    "accountScreen"
  );


  updateUserInterface();


  await loadDashboardStats();

}


/* =========================================================
   LOGOUT MODAL
   ========================================================= */

function openLogoutModal() {

  const modal =
    document.getElementById(
      "logoutModal"
    );


  if (modal) {

    modal.classList.remove(
      "hidden"
    );

  }

}


function closeLogoutModal() {

  const modal =
    document.getElementById(
      "logoutModal"
    );


  if (modal) {

    modal.classList.add(
      "hidden"
    );

  }

}


/* =========================================================
   LOGOUT
   ========================================================= */

async function performLogout() {

  closeLogoutModal();

  if (window.StudentLiveQuiz) {
    window.StudentLiveQuiz.leaveRoom(false);
  }

  if (auth && auth.currentUser) {
    try {
      await auth.signOut();
    } catch (error) {
      console.error(
        "Firebase sign-out error:",
        error
      );

      showScreen("loginScreen");
      showError(
        "loginError",
        "Unable to sign out of your social account. Please try again."
      );
      return;
    }
  }

  currentUser = null;

  currentQuiz = [];

  userAnswers = [];

  flaggedQuestions =
    new Set();

  lastQuizResult = null;
  userResultCache = [];


  localStorage.removeItem(
    "mcqCurrentUser"
  );

  clearNavigationSnapshots();


  document
    .getElementById("loginForm")
    ?.reset();


  showScreen(
    "loginScreen"
  );

}


/* =========================================================
   ADMIN CATEGORY
   ========================================================= */

function setupAdminCategorySelector() {

  const category =
    document.getElementById(
      "newCategory"
    );


  if (!category) return;


  category.addEventListener(
    "change",
    updateAdminFields
  );


  updateAdminFields();

}


/* =========================================================
   ADMIN SUBJECTS
   ========================================================= */

function updateAdminFields() {

  const category =
    document.getElementById(
      "newCategory"
    )?.value;


  const subjectGroup =
    document.getElementById(
      "subjectGroup"
    );


  const chapterGroup =
    document.getElementById(
      "chapterGroup"
    );


  if (
    category === "NCSM"
  ) {

    subjectGroup
      ?.classList.remove(
        "hidden"
      );


    chapterGroup
      ?.classList.remove(
        "hidden"
      );


    populateAdminSubjects();


  } else {

    subjectGroup
      ?.classList.add(
        "hidden"
      );


    chapterGroup
      ?.classList.add(
        "hidden"
      );

  }

}


/* =========================================================
   POPULATE ADMIN SUBJECTS
   ========================================================= */

function populateAdminSubjects() {

  const select =
    document.getElementById(
      "newSubject"
    );


  if (!select) return;


  select.innerHTML =
    `<option value="">
      Select Subject
    </option>`;


  NCSM_SUBJECTS.forEach(
    subject => {

      const option =
        document.createElement(
          "option"
        );


      option.value =
        subject;


      option.textContent =
        subject;


      select.appendChild(
        option
      );

    }
  );


  populateAdminChapters();

}


/* =========================================================
   ADMIN CHAPTERS
   ========================================================= */

function populateAdminChapters() {

  const select =
    document.getElementById(
      "newChapter"
    );


  if (!select) return;


  select.innerHTML =
    `<option value="">
      Select Chapter
    </option>`;


  NCSM_CHAPTERS[currentUser.subject].forEach(
    chapter => {

      const option =
        document.createElement(
          "option"
        );


      option.value =
        chapter;


      option.textContent =
        chapter;


      select.appendChild(
        option
      );

    }
  );

}


/* =========================================================
   ADD QUESTION
   ========================================================= */

async function addQuestion(
  event
) {

  event.preventDefault();


  if (!firebaseReady || !db) {

    alert(
      "Firebase is not connected."
    );

    return;

  }


  if (
    !currentUser ||
    currentUser.role !== "admin"
  ) {

    alert(
      "Admin access required."
    );

    return;

  }


  const category =
    document.getElementById(
      "newCategory"
    ).value;


  const subject =
    document.getElementById(
      "newSubject"
    ).value;


  const chapter =
    document.getElementById(
      "newChapter"
    ).value;


  const question =
    document.getElementById(
      "newQuestion"
    ).value
    .trim();


  const options = [

    document.getElementById(
      "opt1"
    ).value.trim(),

    document.getElementById(
      "opt2"
    ).value.trim(),

    document.getElementById(
      "opt3"
    ).value.trim(),

    document.getElementById(
      "opt4"
    ).value.trim()

  ];


  const correct =
    Number(
      document.getElementById(
        "newCorrect"
      ).value
    );


  const explanation =
    document.getElementById(
      "newExplanation"
    ).value.trim();


  if (
    category === "NCSM" &&
    (!subject || !chapter)
  ) {

    alert(
      "Please select an NCSM subject and chapter."
    );

    return;

  }


  if (
    correct < 0 ||
    correct > 3
  ) {

    alert(
      "Correct index must be between 0 and 3."
    );

    return;

  }


  try {

    await db
      .collection("questions")
      .add({

        question,

        options,

        correct,

        explanation,

        category,

        subject:
          category === "NCSM"
            ? subject
            : "",

        chapter:
          category === "NCSM"
            ? chapter
            : "",

        createdAt:
          firebase.firestore.FieldValue.serverTimestamp(),

        createdBy:
          currentUser.id

      });


    alert(
      "Question added successfully."
    );


    document
      .getElementById(
        "addQuestionForm"
      )
      .reset();


    updateAdminFields();


  } catch (error) {

    console.error(
      "Add question error:",
      error
    );


    alert(
      "Could not add question."
    );

  }

}


/* =========================================================
   IMPORT QUESTIONS
   ========================================================= */

async function importQuestions() {

  if (!firebaseReady || !db) {

    alert(
      "Firebase is not connected."
    );

    return;

  }


  if (
    !currentUser ||
    currentUser.role !== "admin"
  ) {

    alert(
      "Admin access required."
    );

    return;

  }


  const textarea =
    document.getElementById(
      "importTextarea"
    );


  const text =
    textarea.value.trim();


  if (!text) {

    alert(
      "Paste a JSON array first."
    );

    return;

  }


  try {

    const questions =
      JSON.parse(text);


    if (
      !Array.isArray(
        questions
      )
    ) {

      throw new Error(
        "JSON must be an array."
      );

    }


    let count = 0;


    for (
      const question
      of questions
    ) {

      if (
        !question.question ||
        !Array.isArray(
          question.options
        ) ||
        question.options.length < MIN_QUESTION_OPTIONS ||
        question.options.length > MAX_QUESTION_OPTIONS
      ) {

        continue;

      }

      const correct =
        Number(question.correct || 0);

      if (
        !Number.isInteger(correct) ||
        correct < 0 ||
        correct >= question.options.length
      ) {
        continue;
      }


      await db
        .collection("questions")
        .add({

          question:
            question.question,

          options:
            question.options,

          correct:
            correct,

          category:
            question.category ||
            "General Knowledge",

          subject:
            question.subject ||
            "",

          chapter:
            question.chapter ||
            "",

          explanation:
            question.explanation ||
            "",

          createdAt:
            firebase.firestore.FieldValue.serverTimestamp(),

          createdBy:
            currentUser.id

        });


      count++;

    }


    alert(
      `${count} question(s) imported successfully.`
    );


    textarea.value = "";


  } catch (error) {

    console.error(
      "Import error:",
      error
    );


    alert(
      "Invalid JSON or import failed."
    );

  }

}


/* =========================================================
   EXPORT QUESTIONS
   ========================================================= */

async function exportQuestions() {

  if (!firebaseReady || !db) {

    alert(
      "Firebase is not connected."
    );

    return;

  }


  if (
    !currentUser ||
    currentUser.role !== "admin"
  ) {

    alert(
      "Admin access required."
    );

    return;

  }


  try {

    const snapshot =
      await db
        .collection("questions")
        .get();


    const questions =
      snapshot.docs.map(
        doc => {

          const data =
            doc.data();


          return {

            id:
              doc.id,

            question:
              data.question || "",

            options:
              data.options || [],

            correct:
              data.correct ?? 0,

            category:
              data.category || "",

            subject:
              data.subject || "",

            chapter:
              data.chapter || "",

            explanation:
              data.explanation || ""

          };

        }
      );


    const blob =
      new Blob(
        [
          JSON.stringify(
            questions,
            null,
            2
          )
        ],
        {
          type:
            "application/json"
        }
      );


    const url =
      URL.createObjectURL(
        blob
      );


    const anchor =
      document.createElement(
        "a"
      );


    anchor.href =
      url;


    anchor.download =
      "mcq_questions.json";


    document.body.appendChild(
      anchor
    );


    anchor.click();


    anchor.remove();


    URL.revokeObjectURL(
      url
    );


  } catch (error) {

    console.error(
      "Export error:",
      error
    );


    alert(
      "Could not export questions."
    );

  }

}


/* =========================================================
   ADMIN SCREEN
   ========================================================= */

async function openAdmin() {

  if (!currentUser) {

    showScreen(
      "loginScreen"
    );

    return;

  }


  if (
    currentUser.role !== "admin"
  ) {

    alert(
      "Admin access required."
    );

    return;

  }


  showScreen(
    "adminScreen"
  );


  await loadAdminStats();

}


/* =========================================================
   ADMIN STATISTICS
   ========================================================= */

async function loadAdminStats() {

  if (
    !firebaseReady ||
    !db
  ) return;


  try {

    const usersSnapshot =
      await db
        .collection("users")
        .get();


    const questionsSnapshot =
      await db
        .collection("questions")
        .get();


    const resultsSnapshot =
      await db
        .collection("results")
        .get();


    const stats =
      document.getElementById(
        "adminStats"
      );


    if (!stats) return;


    stats.innerHTML = `

      <div class="quick-stats">

        <div class="quick-stat">

          <div class="quick-stat-icon">
            👥
          </div>

          <div>

            <strong>
              ${usersSnapshot.size}
            </strong>

            <span>
              Users
            </span>

          </div>

        </div>


        <div class="quick-stat">

          <div class="quick-stat-icon">
            📚
          </div>

          <div>

            <strong>
              ${questionsSnapshot.size}
            </strong>

            <span>
              Questions
            </span>

          </div>

        </div>


        <div class="quick-stat">

          <div class="quick-stat-icon">
            📝
          </div>

          <div>

            <strong>
              ${resultsSnapshot.size}
            </strong>

            <span>
              Attempts
            </span>

          </div>

        </div>

      </div>

    `;


  } catch (error) {

    console.error(
      "Admin stats error:",
      error
    );

  }

}


/* =========================================================
   UPDATE LAST LOGIN
   ========================================================= */

async function updateLastLogin() {

  if (
    !currentUser ||
    !firebaseReady ||
    !db
  ) return;


  try {

    await db
      .collection("users")
      .doc(currentUser.id)
      .update({

        lastLogin:
          firebase.firestore.FieldValue.serverTimestamp()

      });

  } catch (error) {

    console.warn(
      "Could not update last login:",
      error
    );

  }

}


/* =========================================================
   FOOTER
   ========================================================= */

function setupFooter() {

  const year =
    document.getElementById(
      "footerYear"
    );


  if (year) {

    year.textContent =
      " • " +
      new Date().getFullYear();

  }

}


/* =========================================================
   UTILITY: SET TEXT
   ========================================================= */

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


/* =========================================================
   UTILITY: SHUFFLE
   ========================================================= */

function shuffleArray(
  array
) {

  const result =
    [...array];


  for (
    let i =
      result.length - 1;
    i > 0;
    i--
  ) {

    const j =
      Math.floor(
        Math.random() *
        (i + 1)
      );


    [
      result[i],
      result[j]
    ] =
    [
      result[j],
      result[i]
    ];

  }


  return result;

}


/* =========================================================
   UTILITY: ESCAPE HTML
   ========================================================= */

function escapeHTML(
  value
) {

  return String(
    value ?? ""
  )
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


/* =========================================================
   UTILITY: RESULT DATE
   ========================================================= */

function getResultDate(
  result
) {

  if (
    result.completedAt &&
    typeof result.completedAt.toDate ===
      "function"
  ) {

    return result.completedAt.toDate();

  }


  if (
    result.completedAt
  ) {

    const date =
      new Date(
        result.completedAt
      );


    if (
      !isNaN(
        date.getTime()
      )
    ) {

      return date;

    }

  }


  return new Date(0);

}


/* =========================================================
   UTILITY: FORMAT DATE
   ========================================================= */

function formatDate(
  date
) {

  if (
    !date ||
    isNaN(
      date.getTime()
    )
  ) {

    return "";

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

