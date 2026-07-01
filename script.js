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
  console.log("She clicked yes");
});

document.getElementById("noButton")?.addEventListener("click", () => {
  console.log("She clicked no");
});