import {
  ACCESSORIES,
  BOTTOMS,
  CLOTH_COLORS,
  DRESSES,
  EGGS,
  FLOORS,
  FURNITURE,
  HAIR_COLORS,
  HAIR_STYLES,
  MUSIC,
  PETS,
  PET_NEEDS,
  PLACES,
  ROOMS,
  SAVE_BACKUP_KEY,
  SAVE_KEY,
  SKINS,
  TIMER_PRESETS,
  TOPS,
  WALLS,
  defaultHome,
  defaultNeeds,
  defaultOwned,
  defaultState,
  eggForRarity,
  floorColor,
  hatchPetId,
  petLevelFromSeconds,
  wallBackground,
  wallColor,
} from "./data.js?v=toca47";
import { characterSVG } from "./character.js?v=toca47";
import { furnitureSVG } from "./furniture.js?v=toca47";
import { eggSVG, petSVG } from "./pets.js?v=toca47";
import { setMusic, stopMusic } from "./audio.js?v=toca47";

const app = document.querySelector("#app");

let saveRevision = 0;
let state = loadState();
saveRevision = Number(state.saveRevision) || 0;
let decorate = false;
let selectedFurniture = null;
let drag = null;
let toast = "";
let previewItem = null;
let session = {
  running: false,
  remaining: 25 * 60,
  total: 25 * 60,
  interval: null,
  music: "lofi",
  studiedSeconds: 0,
  coinsEarned: 0,
};
let needTimer = null;

function parseSave(raw) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

function readStoredSave() {
  return parseSave(localStorage.getItem(SAVE_KEY)) || parseSave(localStorage.getItem(SAVE_BACKUP_KEY));
}

function loadState() {
  try {
    const parsed = readStoredSave();
    if (!parsed) return defaultState();
    const base = defaultState();
    const owned = mergeOwned(parsed.owned);
    owned.hair = owned.hair.filter((id) => HAIR_STYLES.some((item) => item.id === id));
    if (!parsed.hairPaidV1) {
      owned.hair = owned.hair.filter((id) => id !== "pixie" && id !== "shoulder");
    }
    const look = { ...base.look, ...parsed.look };
    if (!owned.hair.includes(look.hair)) {
      look.hair = look.gender === "boy" ? "short" : "puffs";
    }
    const petProgress = { ...(parsed.petProgress || {}) };
    (owned.pets || []).forEach((id) => {
      petProgress[id] = normalizeProgress(petProgress[id]);
    });
    const egg = parsed.egg || null;
    const pet = parsed.pet || "";
    return {
      ...base,
      ...parsed,
      look,
      home: migrateHome(parsed.home, base.home),
      owned,
      petProgress,
      pet,
      egg,
      followEgg: Boolean(egg) && (parsed.followEgg ?? !pet),
      lastNeedTick: parsed.lastNeedTick || Date.now(),
      hairPaidV1: true,
      walk: migrateWalk(parsed.walk, base.walk),
      saveRevision: Number(parsed.saveRevision) || 0,
    };
  } catch {
    return defaultState();
  }
}

function walkNumber(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function migrateWalk(parsedWalk, baseWalk) {
  const home = { ...baseWalk.home, ...(parsedWalk?.home || {}) };
  const world = { ...baseWalk.world, ...(parsedWalk?.world || {}) };
  return {
    home: {
      x: clamp(walkNumber(home.x, baseWalk.home.x), 2, 66),
      y: clamp(walkNumber(home.y, baseWalk.home.y), 2, 22),
      facing: home.facing < 0 ? -1 : 1,
    },
    world: {
      x: clamp(walkNumber(world.x, baseWalk.world.x), 0, 78),
      y: clamp(walkNumber(world.y, baseWalk.world.y), 2, 36),
      facing: world.facing < 0 ? -1 : 1,
    },
  };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function mergeOwned(parsedOwned = {}) {
  const base = defaultOwned();
  const merged = { ...base };
  Object.keys(base).forEach((key) => {
    merged[key] = [...new Set([...(base[key] || []), ...(parsedOwned[key] || [])])];
  });
  return merged;
}

function bounceOnTrampoline(item, trampoline) {
  const character = app.querySelector(".room-character");
  const room = app.querySelector(".room");
  if (!character || !trampoline || !room) return;
  const roomRect = room.getBoundingClientRect();
  const trampRect = trampoline.getBoundingClientRect();
  const charRect = character.getBoundingClientRect();
  const left = ((trampRect.left + trampRect.width / 2 - charRect.width / 2 - roomRect.left) / roomRect.width) * 100;
  const bottom = ((roomRect.bottom - (trampRect.top + trampRect.height * 0.42)) / roomRect.height) * 100;
  state.walk.home.x = clamp(left, 2, 66);
  state.walk.home.y = clamp(bottom, 2, 22);
  applyWalk();
  saveState();
  character.classList.remove("jumping");
  trampoline.classList.remove("bounce");
  void character.offsetWidth;
  character.classList.add("jumping");
  trampoline.classList.add("bounce");
}

function adoptStoredSave() {
  const screen = state.screen;
  state = loadState();
  saveRevision = Number(state.saveRevision) || 0;
  if (state.created && screen && screen !== "gender" && screen !== "creator") {
    state.screen = screen;
  }
}

function saveState() {
  try {
    const stored = readStoredSave();
    const storedRevision = Number(stored?.saveRevision) || 0;
    if (stored && storedRevision > saveRevision) {
      adoptStoredSave();
      return;
    }
    saveRevision += 1;
    state.saveRevision = saveRevision;
    const raw = JSON.stringify({
      created: state.created,
      coins: state.coins,
      look: state.look,
      home: state.home,
      owned: state.owned,
      hairPaidV1: true,
      pet: state.pet,
      egg: state.egg,
      followEgg: state.followEgg,
      petProgress: state.petProgress,
      lastNeedTick: state.lastNeedTick || Date.now(),
      screen: state.screen === "gender" || state.screen === "creator" ? "home" : state.screen,
      place: state.place,
      shopTab: state.shopTab,
      walk: state.walk,
      saveRevision,
      savedAt: Date.now(),
    });
    localStorage.setItem(SAVE_KEY, raw);
    localStorage.setItem(SAVE_BACKUP_KEY, raw);
  } catch {
    // Keep playing even if the browser blocks storage for a moment.
  }
}

function persistProgress() {
  if (!state.created && state.screen !== "creator" && state.screen !== "gender") return;
  saveState();
}

function encodeSaveCode(raw) {
  return btoa(unescape(encodeURIComponent(raw)));
}

function decodeSaveCode(code) {
  return decodeURIComponent(escape(atob(code.trim())));
}

function currentSaveCode() {
  persistProgress();
  return encodeSaveCode(localStorage.getItem(SAVE_KEY) || "");
}

function saveSummary() {
  const eggText = state.egg
    ? `${eggForRarity(state.egg.type).label} ${formatTime(state.egg.studiedSeconds)} / 30:00`
    : "no egg";
  const petCount = (state.owned.pets || []).length;
  return `${state.look.name || "Friend"} · ${state.coins} coins · ${eggText} · ${petCount} pets`;
}

function saveTransferMarkup() {
  return `<div class="save-transfer">
    <p class="label">Same account on the other site</p>
    <p class="hint">This save: ${saveSummary()}</p>
    <p class="hint">Copy this save, then paste it on the other site to use the same account.</p>
    <textarea id="save-code" readonly>${currentSaveCode()}</textarea>
    <div class="row">
      <button class="primary" data-action="copy-save">Copy save</button>
    </div>
    <label>Paste a save from the other site
      <textarea id="save-paste" placeholder="Paste the copied save here"></textarea>
    </label>
    <button class="ghost" data-action="load-save">Load save</button>
  </div>`;
}

function applySaveCode(code) {
  const raw = decodeSaveCode(code);
  const parsed = JSON.parse(raw);
  if (!parsed || typeof parsed !== "object" || !parsed.look) {
    throw new Error("bad save");
  }
  localStorage.setItem(SAVE_KEY, raw);
  localStorage.setItem(SAVE_BACKUP_KEY, raw);
  state = loadState();
  saveRevision = Number(state.saveRevision) || 0;
  state.screen = "home";
  persistProgress();
}

function placeById(id) {
  return PLACES.find((place) => place.id === id) || PLACES[0];
}

function formatTime(total) {
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function formatStudyDuration(total) {
  const seconds = Math.max(0, Math.floor(total || 0));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;
  if (hours) return `${hours} hr ${minutes} min`;
  if (minutes) return `${minutes} min ${rest} sec`;
  return `${rest} sec`;
}

function owns(group, id) {
  return state.owned[group]?.includes(id);
}

function normalizeProgress(progress = {}) {
  return {
    studiedSeconds: progress.studiedSeconds || 0,
    gifts: progress.gifts || [],
    needs: { ...defaultNeeds(), ...(progress.needs || {}) },
  };
}

function migrateHome(parsedHome, baseHome) {
  const home = defaultHome();
  if (parsedHome?.rooms) {
    home.currentRoom = parsedHome.currentRoom || "bedroom";
    ROOMS.forEach((room) => {
      home.rooms[room.id] = {
        ...home.rooms[room.id],
        ...(parsedHome.rooms[room.id] || {}),
        furniture: parsedHome.rooms[room.id]?.furniture || home.rooms[room.id].furniture,
      };
    });
    return home;
  }
  if (parsedHome) {
    home.rooms.bedroom = {
      wall: parsedHome.wall || home.rooms.bedroom.wall,
      floor: parsedHome.floor || home.rooms.bedroom.floor,
      furniture: parsedHome.furniture || home.rooms.bedroom.furniture,
    };
  }
  return home;
}

function currentRoom() {
  const id = state.home.currentRoom || "bedroom";
  if (!state.home.rooms?.[id]) state.home = migrateHome(state.home, defaultHome());
  return state.home.rooms[state.home.currentRoom || "bedroom"];
}

function petProgress(id) {
  state.petProgress[id] = normalizeProgress(state.petProgress[id]);
  return state.petProgress[id];
}

function readyNeed(petId = state.pet) {
  if (!petId) return null;
  const needs = petProgress(petId).needs;
  return PET_NEEDS.filter((need) => needs[need.id] >= 100).sort((a, b) => needs[b.id] - needs[a.id])[0] || null;
}

function tickNeeds() {
  if (!state.pet || (state.egg && state.followEgg)) return false;
  const now = Date.now();
  const last = state.lastNeedTick || now;
  const steps = Math.min(12, Math.floor((now - last) / 10000));
  if (steps <= 0) return false;
  const progress = petProgress(state.pet);
  let becameReady = false;
  PET_NEEDS.forEach((need) => {
    const before = progress.needs[need.id] || 0;
    progress.needs[need.id] = Math.min(100, before + need.rate * steps);
    if (before < 100 && progress.needs[need.id] >= 100) becameReady = true;
  });
  state.lastNeedTick = last + steps * 10000;
  saveState();
  return becameReady;
}

function careForNeed(needId) {
  const need = PET_NEEDS.find((item) => item.id === needId);
  if (!need || !state.pet) return;
  const progress = petProgress(state.pet);
  if ((progress.needs[need.id] || 0) < 100) {
    showToast(`${PETS.find((item) => item.id === state.pet)?.label || "Your pet"} does not need that yet.`);
    return;
  }
  const roomId = state.screen === "home" ? state.home.currentRoom : "";
  if (roomId !== need.room) {
    const room = ROOMS.find((item) => item.id === need.room);
    showToast(`Take your pet to the ${room?.label || "right room"} first.`);
    return;
  }
  progress.needs[need.id] = 0;
  state.coins += 5;
  saveState();
  showToast(`You helped your pet! +5 coins`);
}

function companionMarkup(place) {
  if (state.egg && state.followEgg) {
    const egg = eggForRarity(state.egg.type);
    return `
      <div class="${place}-pet companion">
        <span class="pet-badge">${formatTime(state.egg.studiedSeconds)} / ${formatTime(egg.hatchSeconds)}</span>
        ${eggSVG(state.egg.type)}
      </div>
    `;
  }
  if (state.pet) {
    const level = petLevelFromSeconds(petProgress(state.pet).studiedSeconds);
    const need = readyNeed(state.pet);
    return `
      <div class="${place}-pet companion">
        <span class="pet-badge">Lv ${level}</span>
        ${need ? `<button class="need-bubble" data-care="${need.id}">${need.bubble}</button>` : ""}
        ${petSVG(state.pet)}
      </div>
    `;
  }
  return "";
}

function grantPetGifts(petId, level) {
  const pet = PETS.find((item) => item.id === petId);
  if (!pet) return "";
  const progress = petProgress(petId);
  let message = "";
  for (let milestone = 24; milestone <= level; milestone += 24) {
    if (progress.gifts.includes(milestone)) continue;
    progress.gifts.push(milestone);
    if (!owns("furniture", pet.gift)) state.owned.furniture.push(pet.gift);
    message = `${pet.label} reached level ${milestone}! You got a ${pet.giftLabel}.`;
  }
  return message;
}

function hatchActiveEgg() {
  if (!state.egg) return "";
  const petId = hatchPetId(state.egg.type);
  const pet = PETS.find((item) => item.id === petId);
  if (!owns("pets", petId)) state.owned.pets.push(petId);
  petProgress(petId);
  state.lastNeedTick = Date.now();
  state.pet = petId;
  state.egg = null;
  state.followEgg = false;
  saveState();
  return `Your egg hatched into ${pet?.label || "a pet"}!`;
}

function buyEgg(rarity) {
  const egg = eggForRarity(rarity);
  if (state.egg) {
    showToast("Hatch your current egg first.");
    return;
  }
  if (state.coins < egg.price) {
    showToast("Not enough coins yet. Keep studying!");
    return;
  }
  state.coins -= egg.price;
  state.egg = { type: egg.id, studiedSeconds: 0 };
  state.followEgg = true;
  saveState();
  showToast(`You got a ${egg.label}! Study 30 minutes to hatch it.`);
}

function showToast(message) {
  toast = message;
  render();
  setTimeout(() => {
    if (toast === message) {
      toast = "";
      const node = document.querySelector(".toast");
      if (node) node.remove();
    }
  }, 1800);
}

function coinBadge() {
  return `<div class="coins">🪙 ${state.coins}</div>`;
}

function swatches(colors, current, key) {
  return colors
    .map(
      (color) =>
        `<button class="swatch ${color === current ? "on" : ""}" data-swatch="${key}" data-color="${color}" style="background:${color}" aria-label="${color}"></button>`
    )
    .join("");
}

function chips(items, current, key, ownedGroup) {
  return items
    .filter((item) => !ownedGroup || owns(ownedGroup, item.id) || item.price === 0)
    .map(
      (item) =>
        `<button class="chip ${item.id === current ? "on" : ""}" data-chip="${key}" data-id="${item.id}">${item.label}</button>`
    )
    .join("");
}

function nav() {
  if (!state.created || state.screen === "gender" || state.screen === "creator") return "";
  return `
    <nav class="bottom-nav">
      <button data-go="home" class="${state.screen === "home" ? "on" : ""}">Home</button>
      <button data-go="world" class="${state.screen === "world" ? "on" : ""}">World</button>
      <button data-go="backpack" class="${state.screen === "backpack" ? "on" : ""}">Backpack</button>
      <button data-go="shop" class="${state.screen === "shop" ? "on" : ""}">Shop</button>
      <button data-go="me" class="${state.screen === "me" ? "on" : ""}">Me</button>
    </nav>
  `;
}

function genderScreen() {
  return `
    <section class="screen creator">
      <div class="panel creator-card gender-card">
        <p class="eyebrow">Welcome to StinkyStudy</p>
        <h1>Is your character a boy or a girl?</h1>
        <div class="gender-row">
          <button class="gender-pick" data-gender="girl">
            ${characterSVG({ ...state.look, gender: "girl", hair: "puffs", accessory: "bow" }, "stand")}
            <strong>Girl</strong>
          </button>
          <button class="gender-pick" data-gender="boy">
            ${characterSVG({ ...state.look, gender: "boy", hair: "short", accessory: "none" }, "stand")}
            <strong>Boy</strong>
          </button>
        </div>
      </div>
    </section>
  `;
}

function creatorScreen(isEdit = false) {
  const look = state.look;
  const hairItems = isEdit ? HAIR_STYLES.filter((item) => owns("hair", item.id)) : HAIR_STYLES.filter((item) => item.price === 0);
  const accessoryItems = isEdit
    ? ACCESSORIES.filter((item) => owns("accessories", item.id))
    : ACCESSORIES.filter((item) => item.price === 0);
  return `
    <section class="screen creator">
      <div class="panel creator-card">
        <div class="top-actions spread">
          <div>
            <p class="eyebrow">${isEdit ? "Your look" : "Welcome to StinkyStudy"}</p>
            <h1>${isEdit ? "Change your character" : "Make your character"}</h1>
          </div>
          ${isEdit ? coinBadge() : ""}
        </div>
        ${isEdit ? saveTransferMarkup() : ""}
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
              <div class="row">${hairItems
                .map(
                  (item) =>
                    `<button class="chip ${item.id === look.hair ? "on" : ""}" data-chip="hair" data-id="${item.id}">${item.label}</button>`
                )
                .join("")}</div>
              <div class="row">${swatches(HAIR_COLORS, look.hairColor, "hairColor")}</div>
            </div>
            ${
              isEdit
                ? `<div>
                    <p class="label">Tops</p>
                    <div class="row">${chips(TOPS, look.top, "top", "tops")}</div>
                    <div class="row">${swatches(CLOTH_COLORS, look.topColor, "topColor")}</div>
                    <p class="label">Bottoms</p>
                    <div class="row">${chips(BOTTOMS, look.bottom, "bottom", "bottoms")}</div>
                    <div class="row">${swatches(CLOTH_COLORS, look.bottomColor, "bottomColor")}</div>
                    ${
                      DRESSES.some((item) => owns("dresses", item.id))
                        ? `<p class="label">Dresses</p><div class="row"><button class="chip ${!look.dress ? "on" : ""}" data-chip="dress" data-id="">None</button>${chips(
                            DRESSES,
                            look.dress,
                            "dress",
                            "dresses"
                          )}</div>`
                        : ""
                    }
                  </div>`
                : `<div>
                    <p class="label">Shirt</p>
                    <div class="row">${swatches(CLOTH_COLORS, look.topColor, "topColor")}</div>
                    <p class="label">Pants</p>
                    <div class="row">${swatches(CLOTH_COLORS, look.bottomColor, "bottomColor")}</div>
                  </div>`
            }
            <div>
              <p class="label">Accessory</p>
              <div class="row">${accessoryItems
                .map(
                  (item) =>
                    `<button class="chip ${item.id === look.accessory ? "on" : ""}" data-chip="accessory" data-id="${item.id}">${item.label}</button>`
                )
                .join("")}</div>
            </div>
            ${isEdit ? `<p class="hint">Buy more hair, clothes, and pets in the Shop.</p>` : ""}
            <button class="primary" data-action="${isEdit ? "save-look" : "start"}">${
              isEdit ? "Save look" : "Start studying"
            }</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function furnitureLayer() {
  return currentRoom()
    .furniture.map((item) => {
      const spec = FURNITURE.find((entry) => entry.id === item.type);
      if (!spec) return "";
      return `
        <button
          class="furniture ${item.type} ${selectedFurniture === item.uid ? "selected" : ""} ${item.type === "rug" || item.type === "playmat" || item.type.endsWith("-rug") ? "rug" : ""}"
          data-furniture="${item.uid}"
          style="left:${item.x}%; top:${item.y}%; width:${spec.w}px; height:${spec.h}px;"
          aria-label="${spec.label}"
        >${furnitureSVG(item.type)}</button>
      `;
    })
    .join("");
}

function carePanel() {
  if (!state.pet || (state.egg && state.followEgg)) return "";
  const pet = PETS.find((item) => item.id === state.pet);
  const needs = petProgress(state.pet).needs;
  return `
    <div class="care-panel panel">
      <p class="label">${pet?.label || "Pet"} needs</p>
      <div class="row">
        ${PET_NEEDS.map((need) => {
          const value = Math.round(needs[need.id] || 0);
          const ready = value >= 100;
          return `<button class="chip ${ready ? "on" : ""}" data-care="${need.id}">${need.action}${ready ? " · 5 coins" : ` · ${value}%`}</button>`;
        }).join("")}
      </div>
      <p class="hint">Take care of a full need to earn 5 coins. Bathroom is in the Bathroom, food and water are in the Kitchen.</p>
    </div>
  `;
}

function homeScreen() {
  const ownedFurniture = FURNITURE.filter((item) => owns("furniture", item.id));
  const room = currentRoom();
  const roomInfo = ROOMS.find((item) => item.id === state.home.currentRoom) || ROOMS[0];
  return `
    <section class="screen home">
      <header class="topbar">
        <div>
          <p class="eyebrow">Home</p>
          <h1>${state.look.name || "Friend"}'s ${roomInfo.label.toLowerCase()}</h1>
        </div>
        <div class="top-actions">
          ${coinBadge()}
          <button class="ghost" data-action="toggle-decorate">${decorate ? "Done" : "Decorate"}</button>
          <button class="primary" data-action="study-here">Study here</button>
        </div>
      </header>
      <div class="row room-tabs">
        ${ROOMS.map(
          (item) =>
            `<button class="chip ${item.id === state.home.currentRoom ? "on" : ""}" data-room="${item.id}">${item.label}</button>`
        ).join("")}
      </div>
      ${decorate ? "" : carePanel()}
      <div class="room" style="--wall:${wallColor(room.wall)}; --wall-bg:${wallBackground(room.wall)}; --floor:${floorColor(room.floor)};">
        <div class="room-wall"></div>
        <div class="room-floor"></div>
        ${furnitureLayer()}
        ${companionMarkup("room")}
        <div class="room-character">${characterSVG(state.look, "stand")}</div>
      </div>
      ${
        !decorate && room.furniture.some((item) => item.type === "trampoline")
          ? `<p class="hint center">Tap the trampoline to jump!</p>`
          : ""
      }
      ${
        decorate
          ? `<div class="decorate-tray">
              <p class="label">Walls</p>
              <div class="row">${WALLS.map(
                (item) =>
                  `<button class="swatch ${item.id === room.wall ? "on" : ""} ${owns("walls", item.id) ? "" : "locked"}" data-house="wall" data-id="${item.id}" style="background:${item.pattern || item.color}" title="${
                    owns("walls", item.id) ? item.label || item.id : `${item.price} coins`
                  }"></button>`
              ).join("")}</div>
              <p class="label">Floors</p>
              <div class="row">${FLOORS.map(
                (item) =>
                  `<button class="swatch ${item.id === room.floor ? "on" : ""} ${owns("floors", item.id) ? "" : "locked"}" data-house="floor" data-id="${item.id}" style="background:${item.color}" title="${
                    owns("floors", item.id) ? item.id : `${item.price} coins`
                  }"></button>`
              ).join("")}</div>
              <p class="label">Add furniture you own</p>
              <div class="row">${ownedFurniture
                .map((item) => `<button class="chip" data-add="${item.id}">${item.label}</button>`)
                .join("")}</div>
              <p class="hint">Locked colors and new furniture are in the Shop. Drag furniture to move it.</p>
              <button class="ghost" data-action="remove-furniture" ${selectedFurniture ? "" : "disabled"}>Remove selected</button>
            </div>`
          : `<p class="hint center">Use the arrow keys or WASD to walk. Care for your pet, then study to earn coins.</p>`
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
          <p class="eyebrow">StinkyStudy</p>
          <h1>Where do you want to go?</h1>
        </div>
        ${coinBadge()}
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
      <p class="hint center">Use the arrow keys or WASD to walk around the map.</p>
      ${nav()}
    </section>
  `;
}

function previewLook() {
  const look = { ...state.look };
  if (!previewItem) return look;
  if (previewItem.group === "hair") look.hair = previewItem.id;
  if (previewItem.group === "tops") {
    look.top = previewItem.id;
    look.dress = "";
  }
  if (previewItem.group === "bottoms") {
    look.bottom = previewItem.id;
    look.dress = "";
  }
  if (previewItem.group === "dresses") look.dress = previewItem.id;
  if (previewItem.group === "accessories") look.accessory = previewItem.id;
  return look;
}

function previewModal() {
  if (!previewItem) return "";
  const catalogs = {
    hair: HAIR_STYLES,
    tops: TOPS,
    bottoms: BOTTOMS,
    dresses: DRESSES,
    accessories: ACCESSORIES,
  };
  const item = catalogs[previewItem.group].find((entry) => entry.id === previewItem.id);
  const owned = owns(previewItem.group, previewItem.id);
  return `
    <div class="preview-modal">
      <div class="preview-card panel">
        <p class="eyebrow">Preview</p>
        <h2>${item.label}</h2>
        <div class="preview-wrap">${characterSVG(previewLook(), "stand")}</div>
        <p class="hint center">${owned ? "You already own this." : `${item.price} coins`}</p>
        <div class="row">
          ${
            owned
              ? ""
              : `<button class="primary" data-buy="${previewItem.group}" data-id="${previewItem.id}">Buy</button>`
          }
          <button class="ghost" data-close-preview>Close</button>
        </div>
      </div>
    </div>
  `;
}

function shopCard(item, group, preview = "", canPreview = false) {
  const owned = owns(group, item.id);
  return `
    <article class="shop-card">
      ${preview}
      <strong>${item.label}</strong>
      <p>${owned ? "Owned" : `${item.price} coins`}</p>
      <div class="row">
        ${canPreview ? `<button class="ghost" data-preview="${group}" data-id="${item.id}">Preview</button>` : ""}
        <button class="${owned ? "ghost" : "primary"}" data-buy="${group}" data-id="${item.id}" ${owned ? "disabled" : ""}>
          ${owned ? "Owned" : "Buy"}
        </button>
      </div>
    </article>
  `;
}

function backpackScreen() {
  const ownedPets = PETS.filter((item) => owns("pets", item.id));
  const egg = state.egg ? eggForRarity(state.egg.type) : null;
  const eggCard = state.egg
    ? `<article class="shop-card egg-card">
        <div class="pet-preview">${eggSVG(state.egg.type)}</div>
        <strong>${egg.label}</strong>
        <p>Hatch time ${formatTime(state.egg.studiedSeconds)} / ${formatTime(egg.hatchSeconds)}</p>
        <button class="ghost" data-follow-egg>${state.followEgg ? "With you" : "Bring egg along"}</button>
      </article>`
    : `<p class="hint">No eggs yet. Buy one in the Shop.</p>`;
  const petCards = ownedPets.length
    ? ownedPets
        .map((item) => {
          const progress = petProgress(item.id);
          const level = petLevelFromSeconds(progress.studiedSeconds);
          const along = state.pet === item.id && !state.followEgg;
          return `
            <article class="shop-card">
              <div class="pet-preview">${petSVG(item.id)}</div>
              <strong>${item.label}</strong>
              <p>Level ${level}</p>
              <p>Studied ${formatStudyDuration(progress.studiedSeconds)}</p>
              <button class="ghost" data-pet="${item.id}">${along ? "With you" : "Bring along"}</button>
            </article>
          `;
        })
        .join("")
    : `<p class="hint">No pets yet. Hatch an egg to fill your backpack.</p>`;
  return `
    <section class="screen backpack">
      <header class="topbar">
        <div>
          <p class="eyebrow">Backpack</p>
          <h1>Your pets and eggs</h1>
        </div>
        ${coinBadge()}
      </header>
      <div class="panel backpack-panel">
        <p class="label">Eggs</p>
        <div class="shop-grid">${eggCard}</div>
        <p class="label">Pets</p>
        <div class="shop-grid">${petCards}</div>
      </div>
      ${nav()}
    </section>
  `;
}

function shopScreen() {
  const tabs = [
    ["hair", "Hair"],
    ["clothes", "Clothes"],
    ["pets", "Pets"],
    ["furniture", "Furniture"],
    ["house", "House"],
  ];
  let body = "";
  if (state.shopTab === "hair") {
    body = HAIR_STYLES.filter((item) => item.price > 0)
      .map((item) => shopCard(item, "hair", "", true))
      .join("");
  } else if (state.shopTab === "clothes") {
    body = [
      ...TOPS.filter((item) => item.price > 0).map((item) => shopCard(item, "tops", "", true)),
      ...BOTTOMS.filter((item) => item.price > 0).map((item) => shopCard(item, "bottoms", "", true)),
      ...DRESSES.map((item) => shopCard(item, "dresses", "", true)),
      ...ACCESSORIES.filter((item) => item.price > 0).map((item) => shopCard(item, "accessories", "", true)),
    ].join("");
  } else if (state.shopTab === "pets") {
    const eggCards = EGGS.map(
      (egg) => `
        <article class="shop-card egg-card">
          <div class="pet-preview">${eggSVG(egg.id)}</div>
          <strong>${egg.label}</strong>
          <p>${egg.price} coins · hatch in 30 study min</p>
          <button class="primary" data-buy-egg="${egg.id}">Buy egg</button>
        </article>
      `
    ).join("");
    body =
      `<p class="hint shop-note">New Year drop: New Year eggs can hatch a Golden Unicorn, Party Penguin, 12 Grapes Turtle, or Diamond Bear.</p>` +
      eggCards +
      (state.egg
        ? `<article class="shop-card egg-card">
            <div class="pet-preview">${eggSVG(state.egg.type)}</div>
            <strong>Your egg</strong>
            <p>${formatTime(state.egg.studiedSeconds)} / 30:00</p>
            <button class="ghost" data-follow-egg>${state.followEgg ? "With you" : "Bring egg along"}</button>
          </article>`
        : "") +
      PETS.map((item) => {
        const egg = eggForRarity(item.rarity);
        const owned = owns("pets", item.id);
        const level = owned ? petLevelFromSeconds(petProgress(item.id).studiedSeconds) : 0;
        return `
        <article class="shop-card">
          <div class="pet-preview">${petSVG(item.id)}</div>
          <strong>${item.label}</strong>
          <p>${item.rarity === "newyear" ? "New Year" : item.rarity === "rare" ? "Rare" : "Common"}${
            owned ? ` · Owned · Lv ${level}` : ` · ${egg.label}`
          }</p>
          <div class="row">
            ${
              owned
                ? `<button class="ghost" data-pet="${item.id}">${state.pet === item.id && !state.followEgg ? "With you" : "Bring along"}</button>`
                : ""
            }
            <button class="primary" data-buy-egg="${item.rarity}">Buy ${egg.label}</button>
          </div>
        </article>
      `;
      }).join("");
  } else if (state.shopTab === "furniture") {
    body = FURNITURE.filter((item) => item.price > 0)
      .map((item) => shopCard(item, "furniture", `<div class="furn-preview">${furnitureSVG(item.id)}</div>`))
      .join("");
  } else {
    body = [
      ...WALLS.filter((item) => item.price > 0).map(
        (item) => `
          <article class="shop-card">
            <div class="swatch big" style="background:${item.pattern || item.color}"></div>
            <strong>${item.label || "Wall paint"}</strong>
            <p>${owns("walls", item.id) ? "Owned" : `${item.price} coins`}</p>
            <button class="${owns("walls", item.id) ? "ghost" : "primary"}" data-buy="walls" data-id="${item.id}" ${
              owns("walls", item.id) ? "disabled" : ""
            }>${owns("walls", item.id) ? "Owned" : "Buy"}</button>
          </article>`
      ),
      ...FLOORS.filter((item) => item.price > 0).map(
        (item) => `
          <article class="shop-card">
            <div class="swatch big" style="background:${item.color}"></div>
            <strong>Floor</strong>
            <p>${owns("floors", item.id) ? "Owned" : `${item.price} coins`}</p>
            <button class="${owns("floors", item.id) ? "ghost" : "primary"}" data-buy="floors" data-id="${item.id}" ${
              owns("floors", item.id) ? "disabled" : ""
            }>${owns("floors", item.id) ? "Owned" : "Buy"}</button>
          </article>`
      ),
    ].join("");
  }

  return `
    <section class="screen shop">
      <header class="topbar">
        <div>
          <p class="eyebrow">Shop</p>
          <h1>Spend your study coins</h1>
        </div>
        ${coinBadge()}
      </header>
      <div class="row shop-tabs">
        ${tabs
          .map(
            ([id, label]) =>
              `<button class="chip ${state.shopTab === id ? "on" : ""}" data-shop-tab="${id}">${label}</button>`
          )
          .join("")}
      </div>
      <div class="shop-grid">${body}</div>
      ${previewModal()}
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
        <div class="top-actions">
          ${coinBadge()}
          <button class="ghost" data-go="world">Leave</button>
        </div>
      </header>
      <div class="study-scene">
        <div class="scene-art"></div>
        <div class="study-desk"></div>
        ${companionMarkup("study")}
        <div class="study-character ${studying ? "studying" : ""}">
          ${characterSVG(state.look, studying ? "study" : "sit")}
        </div>
      </div>
      <div class="study-panel panel">
        <div class="timer">${formatTime(session.remaining)}</div>
        <p class="hint center">Every minute you study earns 10 coins. This session: ${session.coinsEarned}</p>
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
  let html = "";
  if (!state.created && (!state.look.gender || state.screen === "gender")) {
    html = genderScreen();
  } else if (!state.created || state.screen === "creator") {
    html = creatorScreen(false);
  } else if (state.screen === "me") {
    html = creatorScreen(true) + nav();
  } else if (state.screen === "world") {
    html = worldScreen();
  } else if (state.screen === "shop") {
    html = shopScreen();
  } else if (state.screen === "backpack") {
    html = backpackScreen();
  } else if (state.screen === "study") {
    html = studyScreen();
  } else {
    html = homeScreen();
  }
  app.innerHTML = html + (toast ? `<div class="toast">${toast}</div>` : "");
  bind();
  applyWalk();
  startNeedClock();
}

function startNeedClock() {
  if (needTimer) return;
  needTimer = setInterval(() => {
    if (!state.created) return;
    const ready = tickNeeds();
    if (ready && (state.screen === "home" || state.screen === "study")) render();
  }, 4000);
}

function buyItem(group, id) {
  const catalogs = {
    hair: HAIR_STYLES,
    tops: TOPS,
    bottoms: BOTTOMS,
    dresses: DRESSES,
    accessories: ACCESSORIES,
    pets: PETS,
    furniture: FURNITURE,
    walls: WALLS,
    floors: FLOORS,
  };
  const item = catalogs[group].find((entry) => entry.id === id);
  if (!item || owns(group, id)) return;
  if (state.coins < item.price) {
    showToast("Not enough coins yet. Keep studying!");
    return;
  }
  state.coins -= item.price;
  state.owned[group].push(id);
  previewItem = null;
  if (group === "pets") state.pet = id;
  if (group === "hair") state.look.hair = id;
  if (group === "tops") {
    state.look.top = id;
    state.look.dress = "";
  }
  if (group === "bottoms") {
    state.look.bottom = id;
    state.look.dress = "";
  }
  if (group === "dresses") state.look.dress = id;
  if (group === "accessories") state.look.accessory = id;
  saveState();
  showToast(`You got ${item.label || "a new house color"}!`);
}

function bind() {
  app.querySelectorAll("[data-gender]").forEach((button) => {
    button.addEventListener("click", () => {
      const gender = button.dataset.gender;
      state.look.gender = gender;
      state.look.hair = gender === "girl" ? "puffs" : "short";
      state.look.accessory = gender === "girl" ? "bow" : "none";
      state.screen = "creator";
      saveState();
      render();
    });
  });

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
      state.look[button.dataset.swatch] = button.dataset.color;
      saveState();
      render();
    });
  });

  app.querySelectorAll("[data-chip]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.chip;
      state.look[key] = button.dataset.id;
      if (key === "top" || key === "bottom") state.look.dress = "";
      saveState();
      render();
    });
  });

  app.querySelectorAll("[data-house]").forEach((button) => {
    button.addEventListener("click", () => {
      const kind = button.dataset.house;
      const id = button.dataset.id;
      const group = kind === "wall" ? "walls" : "floors";
      if (!owns(group, id)) {
        showToast("Buy this color in the Shop first.");
        return;
      }
      currentRoom()[kind] = id;
      saveState();
      render();
    });
  });

  app.querySelectorAll("[data-shop-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      state.shopTab = button.dataset.shopTab;
      saveState();
      render();
    });
  });

  app.querySelectorAll("[data-buy]").forEach((button) => {
    button.addEventListener("click", () => buyItem(button.dataset.buy, button.dataset.id));
  });

  app.querySelectorAll("[data-buy-egg]").forEach((button) => {
    button.addEventListener("click", () => buyEgg(button.dataset.buyEgg));
  });

  app.querySelectorAll("[data-preview]").forEach((button) => {
    button.addEventListener("click", () => {
      previewItem = { group: button.dataset.preview, id: button.dataset.id };
      render();
    });
  });

  app.querySelector("[data-close-preview]")?.addEventListener("click", () => {
    previewItem = null;
    render();
  });

  app.querySelectorAll("[data-pet]").forEach((button) => {
    button.addEventListener("click", () => {
      const next = state.pet === button.dataset.pet && !state.followEgg ? "" : button.dataset.pet;
      state.pet = next;
      if (next) state.followEgg = false;
      saveState();
      render();
    });
  });

  app.querySelector("[data-follow-egg]")?.addEventListener("click", () => {
    if (!state.egg) return;
    state.followEgg = !state.followEgg;
    saveState();
    render();
  });

  app.querySelectorAll("[data-room]").forEach((button) => {
    button.addEventListener("click", () => {
      state.home.currentRoom = button.dataset.room;
      selectedFurniture = null;
      saveState();
      render();
    });
  });

  app.querySelectorAll("[data-care]").forEach((button) => {
    button.addEventListener("click", () => careForNeed(button.dataset.care));
  });

  const nameInput = app.querySelector("#name-input");
  if (nameInput) {
    nameInput.addEventListener("input", () => {
      state.look.name = nameInput.value.trimStart();
      persistProgress();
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

  app.querySelector("[data-action='copy-save']")?.addEventListener("click", async () => {
    const code = currentSaveCode();
    const box = app.querySelector("#save-code");
    if (box) box.value = code;
    try {
      await Promise.race([
        navigator.clipboard.writeText(code),
        new Promise((_, reject) => setTimeout(() => reject(new Error("clipboard timeout")), 700)),
      ]);
      showToast("Save copied! Paste it on the other site.");
    } catch {
      box?.focus();
      box?.select();
      const copied = document.execCommand("copy");
      showToast(copied ? "Save copied! Paste it on the other site." : "Copy the save text, then paste it on the other site.");
    }
  });

  app.querySelector("[data-action='load-save']")?.addEventListener("click", () => {
    const code = app.querySelector("#save-paste")?.value || "";
    try {
      applySaveCode(code);
      showToast("Same account loaded!");
    } catch {
      showToast("That save could not be loaded. Copy it again from the other site.");
    }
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
      currentRoom().furniture.push({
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
    currentRoom().furniture = currentRoom().furniture.filter((item) => item.uid !== selectedFurniture);
    selectedFurniture = null;
    saveState();
    render();
  });

  const room = app.querySelector(".room");
  app.querySelectorAll("[data-furniture]").forEach((piece) => {
    piece.addEventListener("click", () => {
      if (decorate) return;
      const item = currentRoom().furniture.find((entry) => entry.uid === piece.dataset.furniture);
      if (item?.type === "trampoline") bounceOnTrampoline(item, piece);
    });
    piece.addEventListener("pointerdown", (event) => {
      if (!decorate) return;
      selectedFurniture = piece.dataset.furniture;
      const item = currentRoom().furniture.find((entry) => entry.uid === selectedFurniture);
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
      const item = currentRoom().furniture.find((entry) => entry.uid === drag.uid);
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
      persistProgress();
      render();
      return;
    }
    session.running = true;
    await setMusic(session.music);
    session.interval = setInterval(() => {
      session.remaining -= 1;
      session.studiedSeconds += 1;
      tickCompanion();
      if (session.studiedSeconds % 60 === 0) {
        state.coins += 10;
        session.coinsEarned += 10;
        const coins = app.querySelector(".coins");
        if (coins) coins.textContent = `🪙 ${state.coins}`;
        const hint = app.querySelector(".study-panel .hint");
        if (hint) hint.textContent = `Every minute you study earns 10 coins. This session: ${session.coinsEarned}`;
      }
      persistProgress();
      const timer = app.querySelector(".timer");
      if (timer) timer.textContent = formatTime(session.remaining);
      if (session.remaining <= 0) finishSession();
    }, 1000);
    render();
  });

  app.querySelector("[data-action='reset-timer']")?.addEventListener("click", () => {
    stopSession(true);
    session.studiedSeconds = 0;
    session.coinsEarned = 0;
    persistProgress();
    render();
  });
}

function enterPlace(id) {
  state.place = id;
  state.screen = "study";
  decorate = false;
  session.music = placeById(id).music;
  stopSession(true);
  session.studiedSeconds = 0;
  session.coinsEarned = 0;
  saveState();
  render();
}

function tickCompanion() {
  if (state.egg && state.followEgg) {
    state.egg.studiedSeconds += 1;
    const badge = app.querySelector(".study-pet .pet-badge");
    const egg = eggForRarity(state.egg.type);
    if (badge) badge.textContent = `${formatTime(state.egg.studiedSeconds)} / ${formatTime(egg.hatchSeconds)}`;
    if (state.egg.studiedSeconds >= egg.hatchSeconds) {
      const message = hatchActiveEgg();
      persistProgress();
      showToast(message);
    }
    return;
  }
  if (!state.pet) return;
  const progress = petProgress(state.pet);
  const before = petLevelFromSeconds(progress.studiedSeconds);
  progress.studiedSeconds += 1;
  const after = petLevelFromSeconds(progress.studiedSeconds);
  const badge = app.querySelector(".study-pet .pet-badge");
  if (badge) badge.textContent = `Lv ${after}`;
  if (after > before) {
    const giftMessage = grantPetGifts(state.pet, after);
    persistProgress();
    showToast(giftMessage || `${PETS.find((item) => item.id === state.pet)?.label || "Your pet"} reached level ${after}!`);
  }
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
  persistProgress();
}

function finishSession() {
  const earned = session.coinsEarned;
  stopSession(true);
  session.studiedSeconds = 0;
  session.coinsEarned = 0;
  persistProgress();
  render();
  alert(`Nice work! Your study session is done. You earned ${earned} coins.`);
}

const MOVE_KEYS = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  w: "up",
  a: "left",
  s: "down",
  d: "right",
  W: "up",
  A: "left",
  S: "down",
  D: "right",
};
const heldMoves = new Set();
let moveFrame = 0;
let lastMoveAt = 0;

function canWalk() {
  if (!state.created || previewItem) return false;
  if (state.screen !== "home" && state.screen !== "world") return false;
  const active = document.activeElement;
  return !(active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA"));
}

function walkSpot() {
  if (state.screen === "world") {
    return {
      el: app.querySelector(".map-character"),
      pos: state.walk.world,
      minX: 0,
      maxX: 78,
      minY: 2,
      maxY: 36,
      speed: 30,
    };
  }
  return {
    el: app.querySelector(".room-character"),
    pos: state.walk.home,
    minX: 2,
    maxX: 66,
    minY: 2,
    maxY: 22,
    speed: 36,
  };
}

function applyWalk() {
  if (!canWalk() && state.screen !== "home" && state.screen !== "world") return;
  const spot = walkSpot();
  if (!spot.el || !spot.pos) return;
  spot.el.style.left = `${spot.pos.x}%`;
  spot.el.style.top = "auto";
  spot.el.style.bottom = `${spot.pos.y}%`;
  spot.el.classList.toggle("face-left", spot.pos.facing < 0);
  spot.el.classList.toggle("walking", heldMoves.size > 0 && canWalk());
  placeCompanion();
}

function placeCompanion() {
  if (state.screen !== "home") return;
  const pet = app.querySelector(".room-pet");
  const character = app.querySelector(".room-character");
  const room = app.querySelector(".room");
  if (!pet || !character || !room) return;
  const roomRect = room.getBoundingClientRect();
  const charRect = character.getBoundingClientRect();
  const petWidth = pet.getBoundingClientRect().width || 86;
  const gap = 4;
  const leftPx =
    state.walk.home.facing < 0
      ? charRect.right - roomRect.left + gap
      : charRect.left - roomRect.left - petWidth - gap;
  pet.style.left = `${clamp((leftPx / roomRect.width) * 100, 0, 92)}%`;
  pet.style.bottom = `${state.walk.home.y}%`;
}

function stepWalk(dt) {
  const spot = walkSpot();
  if (!spot.el || !spot.pos) return;
  let dx = 0;
  let dy = 0;
  if (heldMoves.has("left")) dx -= 1;
  if (heldMoves.has("right")) dx += 1;
  if (heldMoves.has("up")) dy += 1;
  if (heldMoves.has("down")) dy -= 1;
  if (!dx && !dy) return;
  if (dx && dy) {
    dx *= 0.707;
    dy *= 0.707;
  }
  spot.pos.x = clamp(spot.pos.x + dx * spot.speed * dt, spot.minX, spot.maxX);
  spot.pos.y = clamp(spot.pos.y + dy * spot.speed * dt, spot.minY, spot.maxY);
  if (dx < 0) spot.pos.facing = -1;
  if (dx > 0) spot.pos.facing = 1;
  applyWalk();
}

function startMoveLoop() {
  if (moveFrame) return;
  lastMoveAt = performance.now();
  const tick = (now) => {
    moveFrame = 0;
    if (!heldMoves.size || !canWalk()) {
      applyWalk();
      return;
    }
    const dt = Math.min(0.05, (now - lastMoveAt) / 1000);
    lastMoveAt = now;
    stepWalk(dt);
    moveFrame = requestAnimationFrame(tick);
  };
  moveFrame = requestAnimationFrame(tick);
}

function moveKey(event) {
  return MOVE_KEYS[event.key] || MOVE_KEYS[event.code?.replace("Key", "").toLowerCase()];
}

window.addEventListener("keydown", (event) => {
  const dir = moveKey(event);
  if (!dir || !canWalk()) return;
  event.preventDefault();
  if (heldMoves.has(dir)) return;
  heldMoves.add(dir);
  stepWalk(0.06);
  startMoveLoop();
});

window.addEventListener("keyup", (event) => {
  const dir = moveKey(event);
  if (!dir) return;
  heldMoves.delete(dir);
  if (!heldMoves.size) {
    applyWalk();
    if (state.created) saveState();
  }
});

window.addEventListener("blur", () => {
  heldMoves.clear();
  applyWalk();
  persistProgress();
});

window.addEventListener("pagehide", persistProgress);
window.addEventListener("beforeunload", persistProgress);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    persistProgress();
    return;
  }
  const stored = readStoredSave();
  if ((Number(stored?.saveRevision) || 0) > saveRevision) {
    adoptStoredSave();
    render();
  } else {
    persistProgress();
  }
});
window.addEventListener("storage", (event) => {
  if (event.key !== SAVE_KEY && event.key !== SAVE_BACKUP_KEY) return;
  const stored = readStoredSave();
  if ((Number(stored?.saveRevision) || 0) > saveRevision) {
    adoptStoredSave();
    if (!session.running) render();
  }
});
setInterval(() => persistProgress(), 4000);

render();
