"use strict";

const MAX_STAT = 100;
const MIN_STAT = 0;
const DECAY_INTERVAL_MS = 10000;
const ACTION_COOLDOWN_MS = 1000;

const DECAY_DELTA = {
  hunger: -5,
  happiness: -4,
  energy: -3,
};

const ACTION_DELTAS = {
  feed: { hunger: +20, happiness: +2, energy: -4 },
  play: { hunger: -8, happiness: +18, energy: -10 },
  rest: { hunger: -5, happiness: -3, energy: +20 },
};

const initialStats = () => ({
  hunger: 80,
  happiness: 80,
  energy: 80,
});

const els = {
  startScreen: document.getElementById("start-screen"),
  gameScreen: document.getElementById("game-screen"),
  gameOverScreen: document.getElementById("game-over-screen"),
  startForm: document.getElementById("start-form"),
  petNameInput: document.getElementById("pet-name-input"),
  petTitle: document.getElementById("pet-title"),
  lifecycleBadge: document.getElementById("lifecycle-badge"),
  statusMessage: document.getElementById("status-message"),
  gameOverMessage: document.getElementById("game-over-message"),
  restartBtn: document.getElementById("restart-btn"),
  actionButtons: {
    feed: document.getElementById("feed-btn"),
    play: document.getElementById("play-btn"),
    rest: document.getElementById("rest-btn"),
  },
  statValue: {
    hunger: document.getElementById("hunger-value"),
    happiness: document.getElementById("happiness-value"),
    energy: document.getElementById("energy-value"),
  },
  statBar: {
    hunger: document.getElementById("hunger-bar"),
    happiness: document.getElementById("happiness-bar"),
    energy: document.getElementById("energy-bar"),
  },
};

const state = {
  petName: "",
  lifecycle: "normal", // normal | sick | dead
  stats: initialStats(),
  decayTimerId: null,
  actionCooldown: false,
};

function clampStat(value) {
  return Math.max(MIN_STAT, Math.min(MAX_STAT, Math.round(value)));
}

function applyStatDelta(stats, delta) {
  return {
    hunger: clampStat(stats.hunger + (delta.hunger || 0)),
    happiness: clampStat(stats.happiness + (delta.happiness || 0)),
    energy: clampStat(stats.energy + (delta.energy || 0)),
  };
}

function updateLifecycle() {
  if (state.lifecycle === "dead") {
    return;
  }

  const anyZero = Object.values(state.stats).some((value) => value === 0);
  if (anyZero) {
    setDeadState();
    return;
  }

  const isSick = Object.values(state.stats).some((value) => value < 30);
  state.lifecycle = isSick ? "sick" : "normal";
}

function setActionButtonsDisabled(disabled) {
  Object.values(els.actionButtons).forEach((button) => {
    button.disabled = disabled;
  });
}

function updateStatsUI() {
  for (const key of Object.keys(state.stats)) {
    const value = state.stats[key];
    els.statValue[key].textContent = `${value}/100`;
    els.statBar[key].style.width = `${value}%`;
    els.statBar[key].setAttribute("aria-valuenow", String(value));
  }
}

function updateLifecycleUI() {
  const lifecycleText =
    state.lifecycle.charAt(0).toUpperCase() + state.lifecycle.slice(1);
  els.lifecycleBadge.textContent = lifecycleText;
  els.lifecycleBadge.className = `badge ${state.lifecycle}`;
}

function render() {
  updateStatsUI();
  updateLifecycleUI();
}

function clearDecayTimer() {
  if (state.decayTimerId !== null) {
    clearInterval(state.decayTimerId);
    state.decayTimerId = null;
  }
}

function startDecayTimer() {
  clearDecayTimer();
  state.decayTimerId = setInterval(() => {
    if (state.lifecycle === "dead") {
      clearDecayTimer();
      return;
    }
    state.stats = applyStatDelta(state.stats, DECAY_DELTA);
    updateLifecycle();
    render();
    if (state.lifecycle !== "dead") {
      els.statusMessage.textContent = `${state.petName} is waiting for you...`;
    }
  }, DECAY_INTERVAL_MS);
}

function setDeadState() {
  state.lifecycle = "dead";
  clearDecayTimer();
  setActionButtonsDisabled(true);
  render();

  els.gameOverMessage.textContent = `${state.petName} has passed away.`;
  els.gameScreen.classList.add("hidden");
  els.gameOverScreen.classList.remove("hidden");
}

function performAction(actionName) {
  if (state.lifecycle === "dead" || state.actionCooldown) {
    return;
  }

  const delta = ACTION_DELTAS[actionName];
  if (!delta) {
    return;
  }

  state.stats = applyStatDelta(state.stats, delta);
  updateLifecycle();
  render();

  const messages = {
    feed: `You fed ${state.petName}.`,
    play: `You played with ${state.petName}.`,
    rest: `You let ${state.petName} rest.`,
  };
  els.statusMessage.textContent = messages[actionName];

  if (state.lifecycle === "dead") {
    return;
  }

  state.actionCooldown = true;
  setActionButtonsDisabled(true);
  window.setTimeout(() => {
    state.actionCooldown = false;
    if (state.lifecycle !== "dead") {
      setActionButtonsDisabled(false);
    }
  }, ACTION_COOLDOWN_MS);
}

function startGame(petName) {
  state.petName = petName;
  state.lifecycle = "normal";
  state.stats = initialStats();
  state.actionCooldown = false;

  els.petTitle.textContent = `${petName}`;
  els.statusMessage.textContent = `Take care of ${petName}.`;
  els.gameOverScreen.classList.add("hidden");
  els.startScreen.classList.add("hidden");
  els.gameScreen.classList.remove("hidden");

  setActionButtonsDisabled(false);
  render();
  startDecayTimer();
}

function restartGame() {
  startGame(state.petName || "Pet");
}

els.startForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const petName = els.petNameInput.value.trim();
  if (!petName) {
    els.petNameInput.focus();
    return;
  }
  startGame(petName);
});

els.actionButtons.feed.addEventListener("click", () => performAction("feed"));
els.actionButtons.play.addEventListener("click", () => performAction("play"));
els.actionButtons.rest.addEventListener("click", () => performAction("rest"));

els.restartBtn.addEventListener("click", () => {
  restartGame();
});
