const connDot = document.getElementById("conn-dot");
const statusText = document.getElementById("status-text");
const configWarn = document.getElementById("config-warn");
const eyesAlert = document.getElementById("eyes-alert");
const liveStep = document.getElementById("live-step");
const typingTag = document.getElementById("typing-tag");
const liveQuestion = document.getElementById("live-question");
const liveText = document.getElementById("live-text");
const answersList = document.getElementById("answers-list");
const resetBtn = document.getElementById("reset-btn");

let dbRef = null;
let lastData = null;

function showWarn(msg) {
  configWarn.textContent = msg;
  configWarn.style.display = "block";
}

function formatStatus(data) {
  if (!data) return "En attente qu’elle ouvre le lien…";
  switch (data.status) {
    case "en_cours":
      return `En cours • Question ${data.currentIndex}/${data.totalQuestions}`;
    case "chargement":
      return `Girouette vers la suite…`;
    case "ferme_les_yeux":
      return `TERMINÉ • "Ferme les yeux" affiché !`;
    default:
      return "Connecté";
  }
}

function updateTypingTag(data) {
  const recentlyTyped = data && data.lastTypedAt && Date.now() - data.lastTypedAt < 1800;
  typingTag.textContent = recentlyTyped ? "● en train d'écrire…" : "";
}

function renderData(data) {
  lastData = data;
  connDot.classList.add("online");
  statusText.textContent = formatStatus(data);

  if (!data) {
    eyesAlert.style.display = "none";
    liveStep.textContent = "En attente";
    liveQuestion.textContent = "Ophélie n'a pas encore commencé…";
    liveText.textContent = "Dès qu'elle tape ou coche quelque chose, ça apparaît ici lettre par lettre.";
    typingTag.textContent = "";
    answersList.innerHTML = "";
    return;
  }

  eyesAlert.style.display = data.status === "ferme_les_yeux" ? "block" : "none";

  liveStep.textContent = `En direct • Question ${data.currentIndex} / ${data.totalQuestions}`;
  liveQuestion.textContent = data.currentQuestionTitle || "";
  liveText.textContent = data.liveInput ? data.liveInput : "(en train de lire ou réfléchir…)";

  updateTypingTag(data);

  answersList.innerHTML = "";
  if (Array.isArray(data.answers)) {
    data.answers.forEach((item) => {
      const card = document.createElement("div");
      card.className = "item" + (item.index === data.currentIndex ? " current" : "");

      const qDiv = document.createElement("div");
      qDiv.className = "item-q";
      qDiv.textContent = `${item.index}. ${item.question}`;

      const aDiv = document.createElement("div");
      aDiv.className = "item-a" + (item.answer ? "" : " empty");
      aDiv.textContent = item.answer || "(pas encore répondu)";

      card.appendChild(qDiv);
      card.appendChild(aDiv);
      answersList.appendChild(card);
    });
  }
}

async function initLive() {
  if (
    typeof FIREBASE_CONFIG !== "object" ||
    !FIREBASE_CONFIG.databaseURL ||
    FIREBASE_CONFIG.apiKey.includes("COLLE_")
  ) {
    statusText.textContent = "Non configuré";
    showWarn("Colle ton objet FIREBASE_CONFIG dans config.js pour activer le direct.");
    return;
  }

  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }
    await firebase.auth().signInAnonymously();

    const safePath = (typeof DB_SECRET_PATH === "string" && DB_SECRET_PATH.trim())
      ? DB_SECRET_PATH.trim()
      : "ophelie_session";

    dbRef = firebase.database().ref(`sessions/${safePath}`);

    // Écoute temps réel instantanée (WebSocket)
    dbRef.on(
      "value",
      (snapshot) => {
        configWarn.style.display = "none";
        renderData(snapshot.val());
      },
      (err) => {
        connDot.classList.remove("online");
        statusText.textContent = "Accès refusé";
        showWarn("Erreur Firebase : vérifie que les Règles et l'Authentification Anonyme sont bien activées (" + err.code + ").");
      }
    );
  } catch (err) {
    connDot.classList.remove("online");
    statusText.textContent = "Erreur connexion";
    showWarn("Impossible de se connecter à Firebase : active l'authentification Anonyme dans la console Firebase.");
  }
}

resetBtn.addEventListener("click", async () => {
  if (!dbRef) return;
  if (!confirm("Effacer toutes les réponses actuelles pour repartir à zéro ?")) return;
  await dbRef.remove();
});

setInterval(() => updateTypingTag(lastData), 500);
initLive();