import {
  ACCESSORIES,
  CLOTH_COLORS,
  FLOORS,
  FURNITURE,
  HAIR_COLORS,
  HAIR_STYLES,
  MUSIC,
  PLACES,
  SAVE_KEY,
  SKINS,
  TIMER_PRESETS,
  WALLS,
  defaultState,
} from "./data.js";
import { characterSVG } from "./character.js";
import { furnitureSVG } from "./furniture.js";
import { currentMusic, setMusic, stopMusic } from "./audio.js";

const app = document.querySelector("#app");

let state = loadState();
let decorate = false;
let selectedFurniture = null;
let drag = null;
let session = {
  running: false,
  remaining: 25 * 60,
  total: 25 * 60,
  interval: null,
  music: "lofi",
};

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultState();
    return { ...defaultState(), ...JSON.parse(raw) };
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(
    SAVE_KEY,
    JSON.stringify({
      created: state.created,
      look: state.look,
      home: state.home,
      screen: state.screen === "creator" ? "home" : state.screen,
      place: state.place,
    })
  );
}

function placeById(id) {
  return PLACES.find((place) => place.id === id) || PLACES[0];
}

function formatTime(total) {
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function swatches(colors, current, key) {
  return colors
    .map(
      (color) =>
        `<button class="swatch ${color === current ? "on" : ""}" data-swatch="${key}" data-color="${color}" style="background:${color}" aria-label="${color}"></button>`
    )
    .join("");
}

function chips(items, current, key) {
  return items
    .map(
      (item) =>
        `<button class="chip ${item.id === current ? "on" : ""}" data-chip="${key}" data-id="${item.id}">${item.label}</button>`
    )
    .join("");
}

function nav() {
  if (!state.created || state.screen === "creator") return "";
  return `
    <nav class="bottom-nav">
      <button data-go="home" class="${state.screen === "home" ? "on" : ""}">Home</button>
      <button data-go="world" class="${state.screen === "world" ? "on" : ""}">World</button>
      <button data-go="me" class="${state.screen === "me" ? "on" : ""}">Me</button>
    </nav>
  `;
}

function creatorScreen(isEdit = false) {
  const look = state.look;
  return `
    <section class="screen creator">
      <div class="panel creator-card">
        <p class="eyebrow">${isEdit ? "Your look" : "Welcome to Nooktown"}</p>
        <h1>${isEdit ? "Change your character" : "Make your character"}</h1>
        <div class="creator-layout">
          <div class="preview-wrap">${characterSVG(look, "stand")}</div>
          <div class="controls">
            <label>Name
              <input id="name-input" maxlength="16" value="${look.name}" placeholder="Your name" />
            </label>
            <div>
              <p class="label">Skin</p>
              <div class="row">${swatches(SKINS, look.skin, "skin")}</div>
            </div>
            <div>
              <p class="label">Hair</p>
              <div class="row">${chips(HAIR_STYLES, look.hair, "hair")}</div>
              <div class="row">${swatches(HAIR_COLORS, look.hairColor, "hairColor")}</div>
            </div>
            <div>
              <p class="label">Shirt</p>
              <div class="row">${swatches(CLOTH_COLORS, look.shirt, "shirt")}</div>
            </div>
            <div>
              <p class="label">Pants</p>
              <div class="row">${swatches(CLOTH_COLORS, look.pants, "pants")}</div>
            </div>
            <div>
              <p class="label">Accessory</p>
              <div class="row">${chips(ACCESSORIES, look.accessory, "accessory")}</div>
            </div>
            <button class="primary" data-action="${isEdit ? "save-look" : "start"}">${
              isEdit ? "Save look" : "Move into Nooktown"
            }</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function furnitureLayer() {
  return state.home.furniture
    .map((item) => {
      const spec = FURNITURE.find((entry) => entry.id === item.type);
      return `
        <button
          class="furniture ${selectedFurniture === item.uid ? "selected" : ""} ${item.type === "rug" ? "rug" : ""}"
          data-furniture="${item.uid}"
          style="left:${item.x}%; top:${item.y}%; width:${spec.w}px; height:${spec.h}px;"
          aria-label="${spec.label}"
        >${furnitureSVG(item.type)}</button>
      `;
    })
    .join("");
}

function homeScreen() {
  return `
    <section class="screen home">
      <header class="topbar">
        <div>
          <p class="eyebrow">Home</p>
          <h1>${state.look.name || "Friend"}'s room</h1>
        </div>
        <div class="top-actions">
          <button class="ghost" data-action="toggle-decorate">${decorate ? "Done" : "Decorate"}</button>
          <button class="primary" data-action="study-here">Study here</button>
        </div>
      </header>
      <div class="room" style="--wall:${state.home.wall}; --floor:${state.home.floor};">
        <div class="room-wall"></div>
        <div class="room-floor"></div>
        ${furnitureLayer()}
        <div class="room-character">${characterSVG(state.look, "stand")}</div>
      </div>
      ${
        decorate
          ? `<div class="decorate-tray">
              <p class="label">Walls</p>
              <div class="row">${swatches(WALLS, state.home.wall, "wall")}</div>
              <p class="label">Floors</p>
              <div class="row">${swatches(FLOORS, state.home.floor, "floor")}</div>
              <p class="label">Add furniture</p>
              <div class="row">${FURNITURE.map(
                (item) => `<button class="chip" data-add="${item.id}">${item.label}</button>`
              ).join("")}</div>
              <p class="hint">Drag furniture to move it. Tap a piece, then Remove, to put it away.</p>
              <button class="ghost" data-action="remove-furniture" ${selectedFurniture ? "" : "disabled"}>Remove selected</button>
            </div>`
          : `<p class="hint center">Decorate your room, then tap Study here or visit the world.</p>`
      }
      ${nav()}
    </section>
  `;
}

function worldScreen() {
  return `
    <section class="screen world">
      <header class="topbar">
        <div>
          <p class="eyebrow">Nooktown</p>
          <h1>Where do you want to go?</h1>
        </div>
      </header>
      <div class="map">
        <div class="sun"></div>
        <div class="cloud c1"></div>
        <div class="cloud c2"></div>
        <div class="hill h1"></div>
        <div class="hill h2"></div>
        <div class="path"></div>
        ${PLACES.map(
          (place) => `
            <button class="map-place place-${place.id}" data-place="${place.id}" style="left:${place.map.x}%; top:${place.map.y}%;">
              <span class="building"></span>
              <strong>${place.name}</strong>
            </button>
          `
        ).join("")}
        <div class="map-character">${characterSVG(state.look, "stand")}</div>
      </div>
      ${nav()}
    </section>
  `;
}

function studyScreen() {
  const place = placeById(state.place);
  const studying = session.running;
  return `
    <section class="screen study place-${place.id}">
      <header class="topbar">
        <div>
          <p class="eyebrow">${place.name}</p>
          <h1>${studying ? "You're studying" : "Ready to focus?"}</h1>
        </div>
        <button class="ghost" data-go="world">Leave</button>
      </header>
      <div class="study-scene">
        <div class="scene-art"></div>
        <div class="study-desk"></div>
        <div class="study-character ${studying ? "studying" : ""}">
          ${characterSVG(state.look, studying ? "study" : "sit")}
        </div>
      </div>
      <div class="study-panel panel">
        <div class="timer">${formatTime(session.remaining)}</div>
        <div class="row">
          ${TIMER_PRESETS.map(
            (mins) =>
              `<button class="chip ${session.total === mins * 60 ? "on" : ""}" data-mins="${mins}">${mins} min</button>`
          ).join("")}
        </div>
        <label class="custom-time">Custom minutes
          <input id="custom-mins" type="number" min="1" max="180" value="${Math.round(session.total / 60)}" />
        </label>
        <p class="label">Music</p>
        <div class="row">
          ${MUSIC.map(
            (track) =>
              `<button class="chip ${session.music === track.id ? "on" : ""}" data-music="${track.id}">${track.label}</button>`
          ).join("")}
        </div>
        <div class="row">
          <button class="primary" data-action="toggle-timer">${session.running ? "Pause" : "Start studying"}</button>
          <button class="ghost" data-action="reset-timer">Reset</button>
        </div>
      </div>
    </section>
  `;
}

function render() {
  if (!state.created || state.screen === "creator") {
    app.innerHTML = creatorScreen(false);
  } else if (state.screen === "me") {
    app.innerHTML = creatorScreen(true) + nav();
  } else if (state.screen === "world") {
    app.innerHTML = worldScreen();
  } else if (state.screen === "study") {
    app.innerHTML = studyScreen();
  } else {
    app.innerHTML = homeScreen();
  }
  bind();
}

function bind() {
  app.querySelectorAll("[data-go]").forEach((button) => {
    button.addEventListener("click", () => {
      const next = button.dataset.go;
      if (next !== "study") stopSession(false);
      state.screen = next;
      decorate = false;
      saveState();
      render();
    });
  });

  app.querySelectorAll("[data-swatch]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.swatch;
      const color = button.dataset.color;
      if (key === "wall" || key === "floor") state.home[key] = color;
      else state.look[key] = color;
      saveState();
      render();
    });
  });

  app.querySelectorAll("[data-chip]").forEach((button) => {
    button.addEventListener("click", () => {
      state.look[button.dataset.chip] = button.dataset.id;
      saveState();
      render();
    });
  });

  const nameInput = app.querySelector("#name-input");
  if (nameInput) {
    nameInput.addEventListener("input", () => {
      state.look.name = nameInput.value.trimStart();
    });
  }

  app.querySelector("[data-action='start']")?.addEventListener("click", () => {
    if (!state.look.name.trim()) state.look.name = "Friend";
    state.created = true;
    state.screen = "home";
    saveState();
    render();
  });

  app.querySelector("[data-action='save-look']")?.addEventListener("click", () => {
    if (!state.look.name.trim()) state.look.name = "Friend";
    state.screen = "home";
    saveState();
    render();
  });

  app.querySelector("[data-action='toggle-decorate']")?.addEventListener("click", () => {
    decorate = !decorate;
    selectedFurniture = null;
    render();
  });

  app.querySelector("[data-action='study-here']")?.addEventListener("click", () => {
    enterPlace("home");
  });

  app.querySelectorAll("[data-place]").forEach((button) => {
    button.addEventListener("click", () => enterPlace(button.dataset.place));
  });

  app.querySelectorAll("[data-add]").forEach((button) => {
    button.addEventListener("click", () => {
      state.home.furniture.push({
        uid: `f${Date.now()}`,
        type: button.dataset.add,
        x: 40,
        y: 40,
      });
      saveState();
      render();
    });
  });

  app.querySelector("[data-action='remove-furniture']")?.addEventListener("click", () => {
    state.home.furniture = state.home.furniture.filter((item) => item.uid !== selectedFurniture);
    selectedFurniture = null;
    saveState();
    render();
  });

  const room = app.querySelector(".room");
  app.querySelectorAll("[data-furniture]").forEach((piece) => {
    piece.addEventListener("pointerdown", (event) => {
      if (!decorate) return;
      selectedFurniture = piece.dataset.furniture;
      const item = state.home.furniture.find((entry) => entry.uid === selectedFurniture);
      const rect = room.getBoundingClientRect();
      drag = {
        uid: item.uid,
        dx: event.clientX - rect.left - (item.x / 100) * rect.width,
        dy: event.clientY - rect.top - (item.y / 100) * rect.height,
      };
      app.querySelectorAll("[data-furniture]").forEach((node) => {
        node.classList.toggle("selected", node.dataset.furniture === selectedFurniture);
      });
      const removeButton = app.querySelector("[data-action='remove-furniture']");
      if (removeButton) removeButton.disabled = false;
      piece.setPointerCapture(event.pointerId);
    });
  });

  if (room && decorate) {
    room.addEventListener("pointermove", (event) => {
      if (!drag) return;
      const rect = room.getBoundingClientRect();
      const item = state.home.furniture.find((entry) => entry.uid === drag.uid);
      item.x = Math.max(0, Math.min(86, ((event.clientX - rect.left - drag.dx) / rect.width) * 100));
      item.y = Math.max(0, Math.min(82, ((event.clientY - rect.top - drag.dy) / rect.height) * 100));
      const node = app.querySelector(`[data-furniture="${item.uid}"]`);
      if (node) {
        node.style.left = `${item.x}%`;
        node.style.top = `${item.y}%`;
      }
    });
    room.addEventListener("pointerup", () => {
      if (!drag) return;
      drag = null;
      saveState();
    });
  }

  app.querySelectorAll("[data-mins]").forEach((button) => {
    button.addEventListener("click", () => {
      if (session.running) return;
      session.total = Number(button.dataset.mins) * 60;
      session.remaining = session.total;
      render();
    });
  });

  app.querySelector("#custom-mins")?.addEventListener("change", (event) => {
    if (session.running) return;
    const mins = Math.max(1, Math.min(180, Number(event.target.value) || 25));
    session.total = mins * 60;
    session.remaining = session.total;
    render();
  });

  app.querySelectorAll("[data-music]").forEach((button) => {
    button.addEventListener("click", async () => {
      session.music = button.dataset.music;
      await setMusic(session.music);
      render();
    });
  });

  app.querySelector("[data-action='toggle-timer']")?.addEventListener("click", async () => {
    if (session.running) {
      pauseTimer();
      render();
      return;
    }
    session.running = true;
    await setMusic(session.music);
    session.interval = setInterval(() => {
      session.remaining -= 1;
      const timer = app.querySelector(".timer");
      if (timer) timer.textContent = formatTime(session.remaining);
      if (session.remaining <= 0) finishSession();
    }, 1000);
    render();
  });

  app.querySelector("[data-action='reset-timer']")?.addEventListener("click", () => {
    stopSession(true);
    render();
  });
}

function enterPlace(id) {
  state.place = id;
  state.screen = "study";
  decorate = false;
  session.music = placeById(id).music;
  stopSession(true);
  saveState();
  render();
}

function pauseTimer() {
  session.running = false;
  clearInterval(session.interval);
  session.interval = null;
}

function stopSession(resetTime) {
  pauseTimer();
  stopMusic();
  if (resetTime) session.remaining = session.total;
}

function finishSession() {
  stopSession(true);
  render();
  alert("Nice work! Your study session is done.");
}

render();
