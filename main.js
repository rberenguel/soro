import { initHaptic, triggerHaptic } from "./haptic.js";
import { LESSONS } from "./lessons.js"
document.addEventListener("DOMContentLoaded", () => {
  initHaptic();

  const soroban = document.getElementById("soroban");
  const displayValue = document.getElementById("display-value");
  const problemDisplay = document.getElementById("problem-display");
  const clearButton = document.getElementById("clear-button");
  const infoButton = document.getElementById("info-button");
  const lessonButton = document.getElementById("lesson-button");
  const modal = document.getElementById("info-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const closeModalButton = document.getElementById("close-modal-button");

  const RODS = 12;
  let sorobanState = Array(RODS).fill(0);

  let currentLessonId = null;
  let isLessonActive = false;
  let currentProblem = null;
  let isCurrentProblemSolved = false;

  function showMessageModal(title, message) {
    modalTitle.textContent = title;
    modalBody.innerHTML = `<p>${message}</p>`;
    modal.style.display = "flex";
  }

  function createSoroban() {
    soroban.innerHTML = "";
    for (let i = 0; i < RODS; i++) {
      const rod = document.createElement("div");
      rod.classList.add("rod");
      const heavenBeadsContainer = document.createElement("div");
      heavenBeadsContainer.classList.add("heaven-beads");
      const heavenBead = createBead("heaven-bead", i, 0, 5);
      heavenBead.addEventListener("click", () => toggleHeavenBead(heavenBead));
      heavenBeadsContainer.appendChild(heavenBead);
      const bar = document.createElement("div");
      bar.classList.add("reckoning-bar");
      const earthBeadsContainer = document.createElement("div");
      earthBeadsContainer.classList.add("earth-beads");
      for (let j = 0; j < 4; j++) {
        const earthBead = createBead("earth-bead", i, j, 1);
        earthBead.addEventListener("click", () => toggleEarthBeads(earthBead));
        earthBeadsContainer.appendChild(earthBead);
      }
      rod.appendChild(heavenBeadsContainer);
      rod.appendChild(bar);
      rod.appendChild(earthBeadsContainer);
      soroban.appendChild(rod);
    }
  }

  function createBead(className, rodIndex, beadIndex, value) {
    const bead = document.createElement("div");
    bead.classList.add("bead", className);
    bead.dataset.rod = rodIndex;
    bead.dataset.bead = beadIndex;
    bead.dataset.value = value;
    return bead;
  }

  function toggleHeavenBead(bead) {
    triggerHaptic();
    const rodIndex = parseInt(bead.dataset.rod);

    if (isLessonActive) {
      bead.classList.toggle("active");
    } else {
      const lessonId = RODS - 1 - rodIndex;
      const wasSelected = bead.classList.contains("lesson-selected");

      bead.classList.toggle("active");

      if (!wasSelected) {
        document.querySelectorAll(".heaven-bead").forEach((hb) => {
          if (hb !== bead) hb.classList.remove("lesson-selected");
        });
        bead.classList.add("lesson-selected");
        currentLessonId = lessonId;
      } else {
        bead.classList.remove("lesson-selected");
        currentLessonId = null;
      }
    }
    updateSorobanValue();
  }

  function toggleEarthBeads(clickedBead) {
    triggerHaptic();
    const beadGroup = Array.from(clickedBead.parentElement.children);
    const clickedDOMIndex = beadGroup.indexOf(clickedBead);
    if (clickedBead.classList.contains("active")) {
      beadGroup.forEach((b, i) => {
        if (i >= clickedDOMIndex) b.classList.remove("active");
      });
    } else {
      beadGroup.forEach((b, i) => {
        if (i <= clickedDOMIndex) b.classList.add("active");
      });
    }
    updateSorobanValue();
  }

  function clearSoroban(exitLesson = true) {
    triggerHaptic();
    document.querySelectorAll(".bead").forEach((b) => {
      b.classList.remove("active");
      if (exitLesson) b.classList.remove("lesson-selected");
    });
    if (exitLesson) {
      isLessonActive = false;
      currentLessonId = null;
      currentProblem = null;
      displayValue.textContent = "0";
      displayValue.classList.remove("correct");
      problemDisplay.textContent = "";
    }
    updateSorobanValue();
  }

  function updateSorobanValue() {
    sorobanState.fill(0);
    document.querySelectorAll(".bead.active").forEach((b) => {
      sorobanState[b.dataset.rod] += parseInt(b.dataset.value);
    });
    const valStr = sorobanState.join("").replace(/^0+/, "") || "0";

    displayValue.textContent = BigInt(valStr).toLocaleString();

    if (isLessonActive) {
      checkAnswer(valStr);
    }
  }

  function checkAnswer(currentValue) {
    if (!currentProblem || isCurrentProblemSolved) return;
    if (currentValue === currentProblem.answer) {
      displayValue.classList.add("correct");
      isCurrentProblemSolved = true;
      setTimeout(loadProblem, 1200);
    }
  }

  function startLesson() {
    if (currentLessonId === null || currentLessonId >= LESSONS.length) {
      showMessageModal(
        "No Lesson Selected",
        "Please select a valid lesson first by clicking a top bead (from the right).",
      );
      return;
    }
    triggerHaptic();
    isLessonActive = true;
    document
      .querySelectorAll(".heaven-bead")
      .forEach((b) => b.classList.remove("lesson-selected"));
    loadProblem();
  }

  function loadProblem() {
    const lesson = LESSONS[currentLessonId];
    if (!lesson) {
      isLessonActive = false;
      return;
    }

    isCurrentProblemSolved = false;
    displayValue.classList.remove("correct");
    currentProblem = lesson.generateProblem();
    problemDisplay.textContent = currentProblem.text;
    displayValue.textContent = "0";
    clearSoroban(false);
  }

  function showInfoModal() {
    const lessonToShowId = currentLessonId;

    if (lessonToShowId === null || lessonToShowId >= LESSONS.length) {
      showMessageModal(
        "No Lesson Selected",
        "Please select a lesson first by clicking a top bead (starting from the right).",
      );
      return;
    }
    if (isLessonActive) {
      clearSoroban(true);
    }
    currentLessonId = lessonToShowId;
    const lesson = LESSONS[currentLessonId];

    const lessonRodIndex = RODS - 1 - currentLessonId;
    const beadToShow = document.querySelector(
      `.bead[data-rod='${lessonRodIndex}'].heaven-bead`,
    );
    if (beadToShow) {
      document
        .querySelectorAll(".heaven-bead")
        .forEach((hb) => hb.classList.remove("lesson-selected"));
      beadToShow.classList.add("lesson-selected");
    }

    modalTitle.textContent = lesson.title;
    modalBody.innerHTML = lesson.description;
    modal.style.display = "flex";
  }

  // --- Event Listeners ---
  clearButton.addEventListener("click", () => clearSoroban(true));
  infoButton.addEventListener("click", showInfoModal);
  closeModalButton.addEventListener(
    "click",
    () => (modal.style.display = "none"),
  );
  window.addEventListener("click", (e) => {
    if (e.target == modal) modal.style.display = "none";
  });

  lessonButton.addEventListener("click", () => {
    triggerHaptic();
    if (!isLessonActive) {
      startLesson();
    }
  });

  createSoroban();
});
