export const SAVE_KEY = "nooktown-save-v1";

export const SKINS = [
  "#FFE0BD",
  "#F1C27D",
  "#E0AC69",
  "#C68642",
  "#8D5524",
  "#5C3317",
  "#FFDBAC",
  "#D4A574",
];

export const HAIR_COLORS = [
  "#2B1B12",
  "#5A3825",
  "#C46A2D",
  "#F2C14E",
  "#F4E1C1",
  "#E85D75",
  "#7B5CFF",
  "#3DDC97",
  "#4C6FFF",
  "#111111",
];

export const CLOTH_COLORS = [
  "#FF6B9D",
  "#FF8A4C",
  "#FFD166",
  "#7BD389",
  "#4ECDC4",
  "#4C6FFF",
  "#9B5DE5",
  "#FFFFFF",
  "#2B2D42",
  "#F7F1E5",
];

export const HAIR_STYLES = [
  { id: "short", label: "Short" },
  { id: "bob", label: "Bob" },
  { id: "puffs", label: "Puffs" },
  { id: "bun", label: "Bun" },
  { id: "long", label: "Long" },
  { id: "curly", label: "Curly" },
];

export const ACCESSORIES = [
  { id: "none", label: "None" },
  { id: "glasses", label: "Glasses" },
  { id: "bow", label: "Bow" },
  { id: "headphones", label: "Headphones" },
  { id: "hat", label: "Hat" },
];

export const WALLS = ["#FFE8F1", "#FFF3C9", "#DDF6FF", "#E7F8E4", "#F3E8FF", "#FFE4D6"];
export const FLOORS = ["#E8C39E", "#D9B48F", "#C9A27A", "#F0D9B5", "#B7D3C5", "#D7C4E8"];

export const FURNITURE = [
  { id: "bed", label: "Bed", w: 150, h: 92 },
  { id: "desk", label: "Desk", w: 150, h: 86 },
  { id: "plant", label: "Plant", w: 64, h: 92 },
  { id: "lamp", label: "Lamp", w: 52, h: 110 },
  { id: "shelf", label: "Shelf", w: 92, h: 120 },
  { id: "rug", label: "Rug", w: 160, h: 70 },
  { id: "chair", label: "Chair", w: 70, h: 78 },
  { id: "window", label: "Window", w: 110, h: 90 },
];

export const PLACES = [
  {
    id: "home",
    name: "Home",
    blurb: "Your cozy room",
    music: "piano",
    map: { x: 18, y: 58 },
  },
  {
    id: "library",
    name: "Maple Library",
    blurb: "Quiet books and warm lamps",
    music: "rain",
    map: { x: 42, y: 42 },
  },
  {
    id: "cafe",
    name: "Berry Cafe",
    blurb: "Cocoa, chatter, and focus",
    music: "cafe",
    map: { x: 68, y: 52 },
  },
  {
    id: "classroom",
    name: "Cloud Classroom",
    blurb: "A sunny desk by the window",
    music: "lofi",
    map: { x: 74, y: 34 },
  },
  {
    id: "park",
    name: "Willow Park",
    blurb: "Study under the trees",
    music: "ocean",
    map: { x: 32, y: 24 },
  },
  {
    id: "beach",
    name: "Seaside Bench",
    blurb: "Waves and a notebook",
    music: "ocean",
    map: { x: 58, y: 68 },
  },
];

export const MUSIC = [
  { id: "off", label: "Off" },
  { id: "lofi", label: "Lo-fi" },
  { id: "rain", label: "Rain" },
  { id: "cafe", label: "Cafe" },
  { id: "piano", label: "Piano" },
  { id: "ocean", label: "Ocean" },
];

export const TIMER_PRESETS = [15, 25, 45, 60];

export function defaultLook() {
  return {
    name: "",
    skin: SKINS[1],
    hair: "puffs",
    hairColor: HAIR_COLORS[0],
    shirt: CLOTH_COLORS[0],
    pants: CLOTH_COLORS[5],
    accessory: "bow",
  };
}

export function defaultHome() {
  return {
    wall: WALLS[0],
    floor: FLOORS[0],
    furniture: [
      { uid: "f1", type: "window", x: 62, y: 8 },
      { uid: "f2", type: "bed", x: 8, y: 48 },
      { uid: "f3", type: "desk", x: 58, y: 52 },
      { uid: "f4", type: "chair", x: 70, y: 64 },
      { uid: "f5", type: "plant", x: 86, y: 50 },
      { uid: "f6", type: "rug", x: 34, y: 72 },
      { uid: "f7", type: "lamp", x: 48, y: 42 },
      { uid: "f8", type: "shelf", x: 4, y: 18 },
    ],
  };
}

export function defaultState() {
  return {
    created: false,
    look: defaultLook(),
    home: defaultHome(),
    screen: "creator",
    place: "home",
  };
}
