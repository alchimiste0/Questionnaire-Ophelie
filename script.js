const questions = [
  {
    id: "q1_mood",
    type: "choice",
    title: "Pour commencer en douceur… quel est ton mood officiel là tout de suite, Ophélie ?",
    subtitle: "Sois honnête, on juge pas ✨",
    options: [
      "100% de bonne humeur 😊",
      "En mode chill / flemmarde assumée 🛋️",
      "J’ai un peu faim (comme souvent ?) 🍕",
      "Ultra curieuse de voir c’est quoi ce délire 👀"
    ]
  },
  {
    id: "q2_fou_rire",
    type: "text",
    title: "C’est quoi le truc tout bête qui te fait rire à coup sûr, même quand t’essaies de rester sérieuse ?",
    subtitle: "Une tête bizarre, un mot, un type de vidéo…",
    placeholder: "Avoue ce qui te fait craquer direct 😂"
  },
  {
    id: "q3_pouvoir",
    type: "choice",
    title: "Si tu pouvais débloquer un super-pouvoir un peu éclaté mais ultra pratique, tu prends lequel ?",
    subtitle: "Choisis sagement 😌",
    options: [
      "Manger tout ce que je veux sans jamais avoir mal au ventre 🍟",
      "Me téléporter direct dans mon lit dès que j’ai la flemme 🛏️",
      "Avoir toujours la répartie parfaite SUR LE COUP (pas 3h sous la douche) 💅",
      "Savoir exactement quand quelqu’un pense à moi 👀"
    ]
  },
  {
    id: "q4_son_honteux",
    type: "text",
    title: "Une musique que tu mets à fond quand t’es toute seule (même si tu l’assumes pas devant tout le monde) ?",
    subtitle: "Ton petit concert privé sous la douche 🎤",
    placeholder: "Balance le titre ou l’artiste…"
  },
  {
    id: "q5_bouffe",
    type: "choice",
    title: "Question de vie ou de mort : dans la vie, tu es plutôt…",
    subtitle: "C’est très sérieux comme débat",
    options: [
      "Team sucré à 200% (chocolat, crêpes, bonbons) 🍫",
      "Team salé jusqu’à la mort (pizza, pâtes, frites) 🍕",
      "Les deux en même temps, j’assume tout 🤤",
      "Ça change toutes les 10 minutes selon mon humeur 🌀"
    ]
  },
  {
    id: "q6_redflag",
    type: "text",
    title: "C’est quoi ton petit « red flag » mignon à toi ?",
    subtitle: "Un mini défaut drôle que tu fais souvent 😅",
    placeholder: "Ex : répondre dans ma tête, être toujours en retard…"
  },
  {
    id: "q7_manie",
    type: "text",
    title: "Un truc que tu fais tout le temps sans t’en rendre compte et que tes potes trouvent drôle ?",
    subtitle: "Une expression, une habitude, un tic…",
    placeholder: "Raconte 👀"
  },
  {
    id: "q8_personnage",
    type: "text",
    title: "Si tu devais te comparer à un animal ou à un personnage de film/dessin animé, ce serait qui ?",
    subtitle: "Et dis-moi pourquoi surtout !",
    placeholder: "J’attends la réf…"
  },
  {
    id: "q9_journee",
    type: "choice",
    title: "Ta journée parfaite avec zéro obligation et zéro stress, elle ressemble à quoi ?",
    subtitle: "Fais-toi ton programme de rêve ✨",
    options: [
      "Grasse mat’ + bonne bouffe + série sous un plaid 🎬",
      "Sortie improvisée, musique à fond et fous rires 🚗🎶",
      "Soleil, petite balade et un truc bon à boire/manger ☀️",
      "Juste ne rien prévoir et voir où ça nous mène 💫"
    ]
  },
  {
    id: "q10_compliment",
    type: "text",
    title: "C’est quoi le compliment qui te fait le plus plaisir quand on te le dit ?",
    subtitle: "Sur ta personnalité, ton style, ton énergie…",
    placeholder: "Ce qui te touche vraiment 🤍"
  },
  {
    id: "q11_surprise",
    type: "text",
    title: "Si je voulais te faire une petite surprise sans aucune occasion, qu’est-ce qui te ferait sourire direct ?",
    subtitle: "Prends ton temps, je prends des notes très sérieusement 📝",
    placeholder: "Une douceur, une fleur, une idée…"
  },
  {
    id: "q12_premiere_impression",
    type: "choice",
    title: "Petite pause vérité sur nous deux 👀 La toute première fois qu’on s’est parlé, t’as pensé quoi de moi ?",
    subtitle: "Promis je me vexerai pas (enfin presque) 😭",
    options: [
      "« Oh il a l’air grave sympa lui ! » 😊",
      "« Il a l’air un peu bizarre mais il est drôle » 😂",
      "« Ok lui, j’ai envie d’apprendre à le connaître » ✨",
      "« Mais qu’est-ce qu’il raconte ? » 💀"
    ]
  },
  {
    id: "q13_vanne",
    type: "text",
    title: "Avoue : c’est quoi le truc le plus drôle ou un peu nul que j’ai déjà dit ou fait devant toi ?",
    subtitle: "T’as le droit de me taquiner là-dessus 😂",
    placeholder: "Fais-toi plaisir…"
  },
  {
    id: "q14_souvenir",
    type: "text",
    title: "Un moment qu’on a passé ensemble qui te fait encore sourire quand t’y repenses ?",
    subtitle: "Même un tout petit moment tout simple 🤍",
    placeholder: "Celui qui te vient en premier…"
  },
  {
    id: "q15_sortie",
    type: "choice",
    title: "Notre prochaine vraie sortie tous les deux, tu votes pour quoi ?",
    subtitle: "On valide le programme 😉",
    options: [
      "Resto / fast-food chill où on parle pendant 3 heures 🍔",
      "Balade de nuit avec musique et fous rires 🌙",
      "Soirée film posés (avec beaucoup trop de snacks) 🍿",
      "Tu gères une surprise, je te fais confiance 🎁"
    ]
  },
  {
    id: "q16_note",
    type: "range",
    title: "Sur 10, à quel point t’aimes bien passer du temps avec moi ?",
    subtitle: "Fais glisser le curseur (aucune pression mais je regarde 👀)",
    min: 1,
    max: 10,
    defaultValue: 9
  },
  {
    id: "q17_mot_final",
    type: "text",
    title: "Dernière question Ophélie : un petit mot gentil (ou une petite vanne) avant la surprise de la fin ?",
    subtitle: "Tout ce que tu veux me dire là tout de suite ✨",
    placeholder: "Écris ton petit mot ici…"
  }
];

let currentIndex = 0;
let currentStatus = "accueil";
const answers = {};
let lastTypedAt = 0;

let isSyncing = false;
let needsResync = false;
let dbRef = null;

// Connexion Firebase silencieuse (Authentification Anonyme, pas de mode test)
const firebaseReady = (async () => {
  try {
    if (
      typeof FIREBASE_CONFIG !== "object" ||
      !FIREBASE_CONFIG.databaseURL ||
      FIREBASE_CONFIG.apiKey.includes("COLLE_")
    ) {
      return null;
    }
    if (!firebase.apps.length) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }
    await firebase.auth().signInAnonymously();
    const safePath = (typeof DB_SECRET_PATH === "string" && DB_SECRET_PATH.trim())
      ? DB_SECRET_PATH.trim()
      : "ophelie_session";
    dbRef = firebase.database().ref(`sessions/${safePath}`);
    return dbRef;
  } catch (err) {
    return null;
  }
})();

function buildPayload() {
  const q = questions[currentIndex] || questions[0];
  const detailed = questions.map((item, idx) => ({
    index: idx + 1,
    id: item.id,
    question: item.title,
    type: item.type,
    answer: answers[item.id] !== undefined ? String(answers[item.id]) : ""
  }));

  return {
    status: currentStatus,
    currentIndex: currentIndex + 1,
    totalQuestions: questions.length,
    currentQuestionTitle: q.title,
    liveInput: answers[q.id] !== undefined ? String(answers[q.id]) : "",
    lastTypedAt,
    updatedAt: Date.now(),
    answers: detailed
  };
}

async function syncNow() {
  await firebaseReady;
  if (!dbRef) return;
  if (isSyncing) {
    needsResync = true;
    return;
  }
  isSyncing = true;
  try {
    do {
      needsResync = false;
      await dbRef.set(buildPayload());
    } while (needsResync);
  } catch (err) {
    // Silencieux côté Ophélie
  } finally {
    isSyncing = false;
  }
}

// Éléments DOM du questionnaire
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const loadingScreen = document.getElementById("loading-screen");
const finalScreen = document.getElementById("final-screen");

const startBtn = document.getElementById("start-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

const questionCounter = document.getElementById("question-counter");
const progressFill = document.getElementById("progress-fill");
const questionTitle = document.getElementById("question-title");
const questionSubtitle = document.getElementById("question-subtitle");
const answerArea = document.getElementById("answer-area");
const errorMsg = document.getElementById("error-msg");
const loadingText = document.getElementById("loading-text");

// Éléments DOM de la modale d'accès au live (avec code)
const openLiveModalBtn = document.getElementById("open-live-modal-btn");
const codeModal = document.getElementById("code-modal");
const codeForm = document.getElementById("code-form");
const codeInput = document.getElementById("code-input");
const codeError = document.getElementById("code-error");
const closeModalBtn = document.getElementById("close-modal-btn");

openLiveModalBtn.addEventListener("click", () => {
  codeInput.value = "";
  codeError.textContent = "";
  codeModal.classList.add("open");
  codeModal.setAttribute("aria-hidden", "false");
  setTimeout(() => codeInput.focus(), 50);
});

function closeCodeModal() {
  codeModal.classList.remove("open");
  codeModal.setAttribute("aria-hidden", "true");
  codeInput.value = "";
  codeError.textContent = "";
}

closeModalBtn.addEventListener("click", closeCodeModal);

codeModal.addEventListener("click", (e) => {
  if (e.target === codeModal) closeCodeModal();
});

codeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const entered = codeInput.value.trim();
  const expected = typeof LIVE_ACCESS_CODE === "string" ? LIVE_ACCESS_CODE : "1234";
  if (entered === expected) {
    window.location.href = "live.html";
  } else {
    codeError.textContent = "Code incorrect.";
    codeInput.value = "";
    codeInput.focus();
  }
});

function showScreen(screen) {
  [welcomeScreen, quizScreen, loadingScreen, finalScreen].forEach((s) =>
    s.classList.remove("active")
  );
  screen.classList.add("active");
}

function renderQuestion() {
  const q = questions[currentIndex];
  errorMsg.textContent = "";

  questionCounter.textContent = `Question ${currentIndex + 1} / ${questions.length}`;
  progressFill.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;

  questionTitle.textContent = q.title;
  questionSubtitle.textContent = q.subtitle || "";
  answerArea.innerHTML = "";

  prevBtn.style.visibility = currentIndex === 0 ? "hidden" : "visible";
  nextBtn.textContent = currentIndex === questions.length - 1 ? "Terminer ✨" : "Suivant";

  if (q.type === "choice") {
    q.options.forEach((option) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.textContent = option;

      if (answers[q.id] === option) {
        btn.classList.add("selected");
      }

      btn.addEventListener("click", () => {
        answers[q.id] = option;
        lastTypedAt = Date.now();
        document.querySelectorAll(".choice-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        errorMsg.textContent = "";
        syncNow();
      });

      answerArea.appendChild(btn);
    });
  } else if (q.type === "text") {
    const textarea = document.createElement("textarea");
    textarea.placeholder = q.placeholder || "Ta réponse…";
    textarea.value = answers[q.id] || "";

    textarea.addEventListener("input", (e) => {
      answers[q.id] = e.target.value;
      lastTypedAt = Date.now();
      if (e.target.value.trim()) errorMsg.textContent = "";
      syncNow();
    });

    answerArea.appendChild(textarea);
  } else if (q.type === "range") {
    const wrapper = document.createElement("div");
    wrapper.className = "range-wrapper";

    const currentVal = answers[q.id] !== undefined ? answers[q.id] : q.defaultValue;
    answers[q.id] = currentVal;

    const valueDisplay = document.createElement("div");
    valueDisplay.className = "range-value";
    valueDisplay.textContent = `${currentVal} / ${q.max}`;

    const slider = document.createElement("input");
    slider.type = "range";
    slider.min = q.min;
    slider.max = q.max;
    slider.value = currentVal;

    slider.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      answers[q.id] = val;
      lastTypedAt = Date.now();
      valueDisplay.textContent = `${val} / ${q.max}`;
      syncNow();
    });

    const labels = document.createElement("div");
    labels.className = "range-labels";
    labels.innerHTML = `<span>${q.min} 😭</span><span>${q.max} 🥰</span>`;

    wrapper.appendChild(valueDisplay);
    wrapper.appendChild(slider);
    wrapper.appendChild(labels);
    answerArea.appendChild(wrapper);
  }
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

startBtn.addEventListener("click", () => {
  currentStatus = "en_cours";
  showScreen(quizScreen);
  renderQuestion();
  syncNow();
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
    syncNow();
  }
});

nextBtn.addEventListener("click", async () => {
  const q = questions[currentIndex];
  const val = answers[q.id];

  if (val === undefined || (typeof val === "string" && val.trim() === "")) {
    errorMsg.textContent = "Oups, mets juste une petite réponse avant de continuer ✨";
    return;
  }

  const isLast = currentIndex === questions.length - 1;

  currentStatus = "chargement";
  loadingText.textContent = isLast
    ? "Chargement de la dernière surprise…"
    : "Chargement de la question suivante…";
  showScreen(loadingScreen);

  await Promise.all([syncNow(), wait(isLast ? 1300 : 600)]);

  if (!isLast) {
    currentIndex++;
    currentStatus = "en_cours";
    showScreen(quizScreen);
    renderQuestion();
    syncNow();
  } else {
    currentStatus = "ferme_les_yeux";
    await syncNow();
    showScreen(finalScreen);
  }
});