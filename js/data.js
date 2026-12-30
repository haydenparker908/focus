export const SAVE_KEY = "stinkystudy-save-v1";

export const SKINS = [
  "#FFE8D6",
  "#FFDBAC",
  "#F6D0A8",
  "#F1C27D",
  "#E0AC69",
  "#C68642",
  "#A86B3C",
  "#8D5524",
  "#6B3F24",
  "#4A2C1A",
];

export const HAIR_COLORS = [
  "#F8E7C1",
  "#F2C14E",
  "#E6C8A0",
  "#D4A574",
  "#C46A2D",
  "#D6453A",
  "#A33B32",
  "#8B5A2B",
  "#5A3825",
  "#2B1B12",
  "#111111",
  "#F7A8C4",
  "#C9A0FF",
  "#7ED0FF",
  "#7DCEA0",
];

export const CLOTH_COLORS = [
  "#FFD6E8",
  "#FF6B9D",
  "#FF8A4C",
  "#FFD166",
  "#7BD389",
  "#4ECDC4",
  "#8ED8FF",
  "#4C6FFF",
  "#9B5DE5",
  "#FFFFFF",
  "#F7F1E5",
  "#2B2D42",
];

export const HAIR_STYLES = [
  { id: "short", label: "Short", price: 0 },
  { id: "bob", label: "Bob", price: 0 },
  { id: "puffs", label: "Puffs", price: 0 },
  { id: "long", label: "Long", price: 0 },
  { id: "bangs", label: "Bangs", price: 0 },
  { id: "bun", label: "Bun", price: 0 },
  { id: "wavy", label: "Wavy", price: 0 },
  { id: "ponytail", label: "Ponytail", price: 0 },
  { id: "pigtails", label: "Pigtails", price: 0 },
  { id: "layered", label: "Layered", price: 0 },
  { id: "buzz", label: "Buzz", price: 40 },
  { id: "pixie", label: "Pixie", price: 45 },
  { id: "shoulder", label: "Shoulder", price: 55 },
  { id: "curly", label: "Curly", price: 60 },
  { id: "sidepony", label: "Side pony", price: 60 },
  { id: "halfup", label: "Half-up", price: 65 },
  { id: "twintails", label: "Twin tails", price: 70 },
  { id: "braids", label: "Braids", price: 75 },
  { id: "wolf", label: "Wolf cut", price: 75 },
  { id: "spacebuns", label: "Space buns", price: 80 },
  { id: "afro", label: "Afro", price: 80 },
  { id: "locs", label: "Locs", price: 85 },
  { id: "mohawk", label: "Mohawk", price: 85 },
];

export const TOPS = [
  { id: "starter-shirt", label: "Starter shirt", price: 0 },
  { id: "tee", label: "T-shirt", price: 40 },
  { id: "heart-tee", label: "Heart tee", price: 50 },
  { id: "hoodie", label: "Hoodie", price: 70 },
  { id: "sweater", label: "Sweater", price: 70 },
];

export const BOTTOMS = [
  { id: "starter-pants", label: "Starter pants", price: 0 },
  { id: "shorts", label: "Shorts", price: 35 },
  { id: "skirt", label: "Skirt", price: 45 },
  { id: "pleated", label: "Pleated skirt", price: 55 },
  { id: "jeans", label: "Jeans", price: 50 },
];

export const DRESSES = [
  { id: "sundress", label: "Sundress", price: 80 },
  { id: "party", label: "Party dress", price: 90 },
];

export const ACCESSORIES = [
  { id: "none", label: "None", price: 0 },
  { id: "bow", label: "Bow", price: 0 },
  { id: "headphones", label: "Headphones", price: 0 },
  { id: "glasses", label: "Glasses", price: 40 },
  { id: "hat", label: "Hat", price: 45 },
];

export const EGGS = [
  { id: "common", label: "Common egg", price: 250, hatchSeconds: 30 * 60 },
  { id: "rare", label: "Rare egg", price: 500, hatchSeconds: 30 * 60 },
  { id: "newyear", label: "New Year egg", price: 800, hatchSeconds: 30 * 60 },
];

export const PET_NEEDS = [
  { id: "hungry", label: "Hungry", bubble: "I'm hungry!", room: "kitchen", action: "Feed", rate: 9 },
  { id: "thirsty", label: "Thirsty", bubble: "I'm thirsty!", room: "kitchen", action: "Give water", rate: 10 },
  { id: "bathroom", label: "Bathroom", bubble: "I need to go!", room: "bathroom", action: "Take to bathroom", rate: 8 },
  { id: "sleepy", label: "Sleepy", bubble: "I'm sleepy!", room: "bedroom", action: "Put to bed", rate: 6 },
  { id: "play", label: "Play", bubble: "Play with me!", room: "playroom", action: "Play", rate: 7 },
];

export const ROOMS = [
  { id: "bedroom", label: "Bedroom" },
  { id: "living", label: "Living room" },
  { id: "kitchen", label: "Kitchen" },
  { id: "bathroom", label: "Bathroom" },
  { id: "playroom", label: "Playroom" },
];

export const PETS = [
  { id: "cat", label: "Mochi Cat", rarity: "common", gift: "gift-cat", giftLabel: "Yarn basket" },
  { id: "dog", label: "Bean Pup", rarity: "common", gift: "gift-dog", giftLabel: "Pup bed" },
  { id: "bunny", label: "Cloud Bunny", rarity: "common", gift: "gift-bunny", giftLabel: "Carrot planter" },
  { id: "frog", label: "Puddle Frog", rarity: "common", gift: "gift-frog", giftLabel: "Lily pad" },
  { id: "hamster", label: "Noodle Hamster", rarity: "common", gift: "gift-hamster", giftLabel: "Hamster wheel" },
  { id: "bird", label: "Sunny Bird", rarity: "common", gift: "gift-bird", giftLabel: "Bird perch" },
  { id: "turtle", label: "Moss Turtle", rarity: "common", gift: "gift-turtle", giftLabel: "Turtle pond" },
  { id: "penguin", label: "Pebble Penguin", rarity: "common", gift: "gift-penguin", giftLabel: "Ice slide" },
  { id: "mouse", label: "Cheese Mouse", rarity: "common", gift: "gift-mouse", giftLabel: "Cheese crate" },
  { id: "pig", label: "Puddle Pig", rarity: "common", gift: "gift-pig", giftLabel: "Mud puddle" },
  { id: "sheep", label: "Cloud Sheep", rarity: "common", gift: "gift-sheep", giftLabel: "Wool pouf" },
  { id: "duck", label: "Pond Duck", rarity: "common", gift: "gift-duck", giftLabel: "Duck tub" },
  { id: "hedgehog", label: "Berry Hedgehog", rarity: "common", gift: "gift-hedgehog", giftLabel: "Berry bush" },
  { id: "koala", label: "Sleepy Koala", rarity: "common", gift: "gift-koala", giftLabel: "Eucalyptus tree" },
  { id: "otter", label: "River Otter", rarity: "common", gift: "gift-otter", giftLabel: "River rock" },
  { id: "chick", label: "Sunny Chick", rarity: "common", gift: "gift-chick", giftLabel: "Nest basket" },
  { id: "cow", label: "Moo Cow", rarity: "common", gift: "gift-cow", giftLabel: "Hay bale" },
  { id: "goat", label: "Hill Goat", rarity: "common", gift: "gift-goat", giftLabel: "Climbing rock" },
  { id: "fox", label: "Maple Fox", rarity: "rare", gift: "gift-fox", giftLabel: "Maple den" },
  { id: "unicorn", label: "Star Unicorn", rarity: "rare", gift: "gift-unicorn", giftLabel: "Star stable" },
  { id: "dragon", label: "Ember Dragon", rarity: "rare", gift: "gift-dragon", giftLabel: "Ember nest" },
  { id: "panda", label: "Bamboo Panda", rarity: "rare", gift: "gift-panda", giftLabel: "Bamboo grove" },
  { id: "owl", label: "Night Owl", rarity: "rare", gift: "gift-owl", giftLabel: "Owl hollow" },
  { id: "axolotl", label: "Pink Axolotl", rarity: "rare", gift: "gift-axolotl", giftLabel: "Glow tank" },
  { id: "deer", label: "Forest Deer", rarity: "rare", gift: "gift-deer", giftLabel: "Forest stump" },
  { id: "redpanda", label: "Cinnamon Panda", rarity: "rare", gift: "gift-redpanda", giftLabel: "Cinnamon log" },
  { id: "phoenix", label: "Glow Phoenix", rarity: "rare", gift: "gift-phoenix", giftLabel: "Phoenix perch" },
  { id: "wolf", label: "Moon Wolf", rarity: "rare", gift: "gift-wolf", giftLabel: "Moon rock" },
  { id: "golden-unicorn", label: "Golden Unicorn", rarity: "newyear", gift: "gift-golden-unicorn", giftLabel: "Gold stable" },
  { id: "party-penguin", label: "Party Penguin", rarity: "newyear", gift: "gift-party-penguin", giftLabel: "Neon dance floor" },
  { id: "diamond-bear", label: "Diamond Bear", rarity: "newyear", gift: "gift-diamond-bear", giftLabel: "Diamond throne" },
  { id: "grape-turtle", label: "12 Grapes Turtle", rarity: "newyear", gift: "gift-grape-turtle", giftLabel: "Grape bowl" },
];

export const WALLS = [
  { id: "pink", color: "#FFE8F1", price: 0 },
  { id: "cream", color: "#FFF3C9", price: 0 },
  { id: "sky", color: "#DDF6FF", price: 40 },
  { id: "mint", color: "#E7F8E4", price: 40 },
  { id: "lilac", color: "#F3E8FF", price: 40 },
  { id: "peach", color: "#FFE4D6", price: 40 },
];

export const FLOORS = [
  { id: "oak", color: "#E8C39E", price: 0 },
  { id: "sand", color: "#F0D9B5", price: 0 },
  { id: "walnut", color: "#C9A27A", price: 40 },
  { id: "mintfloor", color: "#B7D3C5", price: 40 },
  { id: "lilacfloor", color: "#D7C4E8", price: 40 },
  { id: "rosefloor", color: "#E8C4C4", price: 40 },
];

export const FURNITURE = [
  { id: "bed", label: "Bed", w: 150, h: 92, price: 0 },
  { id: "desk", label: "Desk", w: 150, h: 86, price: 0 },
  { id: "plant", label: "Plant", w: 64, h: 92, price: 0 },
  { id: "lamp", label: "Lamp", w: 52, h: 110, price: 0 },
  { id: "shelf", label: "Shelf", w: 92, h: 120, price: 0 },
  { id: "rug", label: "Rug", w: 160, h: 70, price: 0 },
  { id: "chair", label: "Chair", w: 70, h: 78, price: 0 },
  { id: "window", label: "Window", w: 110, h: 90, price: 0 },
  { id: "sofa", label: "Sofa", w: 160, h: 90, price: 80 },
  { id: "teddy", label: "Teddy", w: 70, h: 80, price: 50 },
  { id: "tv", label: "TV", w: 110, h: 86, price: 90 },
  { id: "beanbag", label: "Beanbag", w: 100, h: 78, price: 60 },
  { id: "trampoline", label: "Trampoline", w: 150, h: 78, price: 70 },
  { id: "dresser", label: "Dresser", w: 110, h: 92, price: 55 },
  { id: "fishtank", label: "Fish tank", w: 100, h: 88, price: 75 },
  { id: "mirror", label: "Mirror", w: 64, h: 110, price: 0 },
  { id: "toybox", label: "Toy box", w: 96, h: 72, price: 50 },
  { id: "clock", label: "Clock", w: 56, h: 72, price: 40 },
  { id: "nightstand", label: "Nightstand", w: 72, h: 70, price: 40 },
  { id: "couch", label: "Couch", w: 160, h: 90, price: 0 },
  { id: "fridge", label: "Fridge", w: 72, h: 120, price: 0 },
  { id: "stove", label: "Stove", w: 100, h: 86, price: 0 },
  { id: "table", label: "Table", w: 120, h: 78, price: 0 },
  { id: "toilet", label: "Toilet", w: 70, h: 88, price: 0 },
  { id: "sink", label: "Sink", w: 80, h: 78, price: 0 },
  { id: "tub", label: "Tub", w: 140, h: 78, price: 0 },
  { id: "playmat", label: "Play mat", w: 150, h: 70, price: 0 },
  { id: "blocks", label: "Blocks", w: 70, h: 64, price: 0 },
  ...PETS.map((pet) => ({
    id: pet.gift,
    label: pet.giftLabel,
    w: 78,
    h: 78,
    price: 0,
    gift: true,
  })),
];

export const PLACES = [
  { id: "home", name: "Home", blurb: "Your cozy room", music: "piano", map: { x: 18, y: 58 } },
  { id: "library", name: "Maple Library", blurb: "Quiet books and warm lamps", music: "rain", map: { x: 42, y: 42 } },
  { id: "cafe", name: "Berry Cafe", blurb: "Cocoa, chatter, and focus", music: "cafe", map: { x: 68, y: 52 } },
  { id: "classroom", name: "Cloud Classroom", blurb: "A sunny desk by the window", music: "lofi", map: { x: 74, y: 34 } },
  { id: "park", name: "Willow Park", blurb: "Study under the trees", music: "ocean", map: { x: 32, y: 24 } },
  { id: "beach", name: "Seaside Bench", blurb: "Waves and a notebook", music: "ocean", map: { x: 58, y: 68 } },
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

export function defaultOwned() {
  return {
    hair: HAIR_STYLES.filter((item) => item.price === 0).map((item) => item.id),
    tops: TOPS.filter((item) => item.price === 0).map((item) => item.id),
    bottoms: BOTTOMS.filter((item) => item.price === 0).map((item) => item.id),
    dresses: [],
    accessories: ACCESSORIES.filter((item) => item.price === 0).map((item) => item.id),
    pets: [],
    furniture: FURNITURE.filter((item) => item.price === 0 && !item.gift).map((item) => item.id),
    walls: WALLS.filter((item) => item.price === 0).map((item) => item.id),
    floors: FLOORS.filter((item) => item.price === 0).map((item) => item.id),
  };
}

export function defaultLook() {
  return {
    gender: "",
    name: "",
    skin: SKINS[3],
    hair: "puffs",
    hairColor: HAIR_COLORS[8],
    top: "starter-shirt",
    topColor: CLOTH_COLORS[1],
    bottom: "starter-pants",
    bottomColor: CLOTH_COLORS[7],
    dress: "",
    accessory: "none",
  };
}

export function defaultNeeds() {
  return { hungry: 20, thirsty: 28, bathroom: 36, sleepy: 12, play: 24 };
}

export function defaultHome() {
  return {
    currentRoom: "bedroom",
    rooms: {
      bedroom: {
        wall: "pink",
        floor: "oak",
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
      },
      living: {
        wall: "cream",
        floor: "oak",
        furniture: [
          { uid: "l1", type: "window", x: 64, y: 8 },
          { uid: "l2", type: "couch", x: 10, y: 52 },
          { uid: "l3", type: "rug", x: 36, y: 74 },
          { uid: "l4", type: "lamp", x: 78, y: 40 },
          { uid: "l5", type: "plant", x: 86, y: 50 },
        ],
      },
      kitchen: {
        wall: "mint",
        floor: "sand",
        furniture: [
          { uid: "k1", type: "window", x: 62, y: 8 },
          { uid: "k2", type: "fridge", x: 6, y: 28 },
          { uid: "k3", type: "stove", x: 28, y: 48 },
          { uid: "k4", type: "table", x: 58, y: 56 },
          { uid: "k5", type: "chair", x: 78, y: 64 },
        ],
      },
      bathroom: {
        wall: "sky",
        floor: "mintfloor",
        furniture: [
          { uid: "b1", type: "tub", x: 8, y: 52 },
          { uid: "b2", type: "toilet", x: 62, y: 50 },
          { uid: "b3", type: "sink", x: 40, y: 48 },
          { uid: "b4", type: "mirror", x: 42, y: 10 },
        ],
      },
      playroom: {
        wall: "lilac",
        floor: "oak",
        furniture: [
          { uid: "p1", type: "window", x: 64, y: 8 },
          { uid: "p2", type: "playmat", x: 28, y: 70 },
          { uid: "p3", type: "blocks", x: 12, y: 58 },
          { uid: "p4", type: "shelf", x: 6, y: 16 },
          { uid: "p5", type: "plant", x: 86, y: 50 },
        ],
      },
    },
  };
}

export function defaultState() {
  return {
    created: false,
    coins: 0,
    look: defaultLook(),
    home: defaultHome(),
    owned: defaultOwned(),
    pet: "",
    egg: null,
    followEgg: false,
    petProgress: {},
    lastNeedTick: 0,
    screen: "gender",
    place: "home",
    shopTab: "hair",
  };
}

export function eggForRarity(rarity) {
  return EGGS.find((egg) => egg.id === rarity) || EGGS[0];
}

export function petsByRarity(rarity) {
  return PETS.filter((pet) => pet.rarity === rarity);
}

export function hatchPetId(rarity) {
  if (rarity === "newyear") {
    if (Math.random() < 0.08) return "diamond-bear";
    const others = ["golden-unicorn", "party-penguin", "grape-turtle"];
    return others[Math.floor(Math.random() * others.length)];
  }
  const pool = petsByRarity(rarity);
  return pool[Math.floor(Math.random() * pool.length)].id;
}

export function petLevelFromSeconds(seconds) {
  return 1 + Math.floor((seconds || 0) / 3600);
}

export function wallColor(id) {
  return (WALLS.find((item) => item.id === id) || WALLS[0]).color;
}

export function floorColor(id) {
  return (FLOORS.find((item) => item.id === id) || FLOORS[0]).color;
}
