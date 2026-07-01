const mainText = document.getElementById("mainText");
const revealedWords = document.getElementById("revealedWords");
const hearts = document.querySelectorAll(".heart");

const introLines = [
  "Hi my angel",
  "I have a teeny-tiny quest for you to do",
  "There is a secret message hidden in this page.",
  "You will find it among the source of my love for you."
];

let introIndex = 0;
let currentHeart = 0;
let manualMode = false;
let introTimer;

function showIntroLine(index) {
  mainText.classList.remove("text-show");

  setTimeout(() => {
    mainText.textContent = introLines[index];
    mainText.classList.add("text-show");
    updateIntroButtons();
  }, 500);
}

function updateIntroButtons() {
  const backButton = document.getElementById("backIntro");
  const nextButton = document.getElementById("nextIntro");

  if (!backButton || !nextButton) return;

  backButton.style.display = introIndex > 0 ? "inline-block" : "none";
  nextButton.style.display =
    introIndex < introLines.length - 1 ? "inline-block" : "none";
}

function startIntro() {
  showIntroLine(introIndex);

  introTimer = setInterval(() => {
    if (manualMode) return clearInterval(introTimer);

    if (introIndex < introLines.length - 1) {
      introIndex++;
      showIntroLine(introIndex);
    } else {
      clearInterval(introTimer);
    }
  }, 4000);
}

function switchToManual() {
  manualMode = true;
  clearInterval(introTimer);
}

document.getElementById("backIntro")?.addEventListener("click", () => {
  switchToManual();

  if (introIndex > 0) {
    introIndex--;
    showIntroLine(introIndex);
  }
});

document.getElementById("nextIntro")?.addEventListener("click", () => {
  switchToManual();

  if (introIndex < introLines.length - 1) {
    introIndex++;
    showIntroLine(introIndex);
  }
});

startIntro();

hearts.forEach((heart, index) => {
  heart.addEventListener("click", () => {
    if (index !== currentHeart) return;

    const word = document.createElement("span");
    word.textContent = heart.dataset.word + " ";
    word.classList.add("revealed-word");
    revealedWords.appendChild(word);

    heart.classList.add("fall");
    currentHeart++;

    if (hearts[currentHeart]) {
      hearts[currentHeart].classList.add("active");
    } else {
      gatherSentence();
    }
  });
});

function gatherSentence() {
  setTimeout(() => {
    revealedWords.classList.add("final-sentence");

    setTimeout(() => {
      document.getElementById("answerButtons")?.classList.add("show-buttons");
    }, 1200);
  }, 1000);
}

document.getElementById("yesButton")?.addEventListener("click", () => {
  window.location.href = "celebration.html";
});




let noHoverCount = 0;

const noButton = document.getElementById("noButton");

noButton?.addEventListener("mouseenter", () => {
  noHoverCount++;

  if (noButton.parentElement !== document.body) {
    document.body.appendChild(noButton);
  }

  const margin = 40;

  noButton.style.position = "fixed";
  noButton.style.zIndex = "9999";

  const maxX = window.innerWidth - noButton.offsetWidth - margin;
  const maxY = window.innerHeight - noButton.offsetHeight - margin;

  const randomX = Math.floor(Math.random() * (maxX - margin)) + margin;
  const randomY = Math.floor(Math.random() * (maxY - margin)) + margin;

  noButton.style.left = randomX + "px";
  noButton.style.top = randomY + "px";

  if (noHoverCount === 3) {
    document
      .getElementById("secondQuestion")
      ?.classList.add("show-second-question");
  }
});

document.getElementById("secondYesButton")?.addEventListener("click", () => {
    document.getElementById("sadMessage")?.classList.add("show");

    document.getElementById("secondYesButton").disabled = true;
    document.getElementById("secondNoButton").disabled = true;
});

document.getElementById("secondNoButton")?.addEventListener("click", () => {
  const secondQuestion = document.getElementById("secondQuestion");
  const revealedWords = document.getElementById("revealedWords");
  const answerButtons = document.getElementById("answerButtons");

  secondQuestion?.classList.add("hide-second-question");

  setTimeout(() => {
    secondQuestion.style.display = "none";
  }, 1000);

  document.getElementById("proposalSection")?.classList.add("extra-big");
});

function preventHeartOverlap() {
  const HEART_SIZE = 55;
  const PADDING = 60;
  const MIN_DISTANCE = 180;

  const placed = [];

  hearts.forEach((heart) => {
    let x, y;
    let valid = false;
    let attempts = 0;

    while (!valid && attempts < 1000) {
      x =
        Math.random() *
          (window.innerWidth - HEART_SIZE - PADDING * 2) +
        PADDING;

      y =
        Math.random() *
          (window.innerHeight - HEART_SIZE - PADDING * 2) +
        PADDING;

      valid = true;

      for (const other of placed) {
        const dx = x - other.x;
        const dy = y - other.y;

        if (Math.sqrt(dx * dx + dy * dy) < MIN_DISTANCE) {
          valid = false;
          break;
        }
      }

      attempts++;
    }

    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;

    placed.push({ x, y });
  });
}

window.addEventListener("load", preventHeartOverlap);
window.addEventListener("resize", preventHeartOverlap);

window.addEventListener("load", preventHeartOverlap);
window.addEventListener("resize", preventHeartOverlap);