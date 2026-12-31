const PET_IMAGES = {
  cat: "./assets/pet-cat.png?v=toca46",
  dog: "./assets/pet-dog.png?v=toca46",
  bunny: "./assets/pet-bunny.png?v=toca46",
  frog: "./assets/pet-frog.png?v=toca46",
  hamster: "./assets/pet-hamster.png?v=toca46",
  bird: "./assets/pet-bird.png?v=toca46",
  turtle: "./assets/pet-turtle.png?v=toca46",
  penguin: "./assets/pet-penguin.png?v=toca46",
  mouse: "./assets/pet-mouse.png?v=toca46",
  pig: "./assets/pet-pig.png?v=toca46",
  sheep: "./assets/pet-sheep.png?v=toca46",
  duck: "./assets/pet-duck.png?v=toca46",
  hedgehog: "./assets/pet-hedgehog.png?v=toca46",
  koala: "./assets/pet-koala.png?v=toca46",
  otter: "./assets/pet-otter.png?v=toca46",
  chick: "./assets/pet-chick.png?v=toca46",
  cow: "./assets/pet-cow.png?v=toca46",
  goat: "./assets/pet-goat.png?v=toca46",
  fox: "./assets/pet-fox.png?v=toca46",
  unicorn: "./assets/pet-unicorn.png?v=toca46",
  dragon: "./assets/pet-dragon.png?v=toca46",
  panda: "./assets/pet-panda.png?v=toca46",
  owl: "./assets/pet-owl.png?v=toca46",
  axolotl: "./assets/pet-axolotl.png?v=toca46",
  deer: "./assets/pet-deer.png?v=toca46",
  redpanda: "./assets/pet-redpanda.png?v=toca46",
  phoenix: "./assets/pet-phoenix.png?v=toca46",
  wolf: "./assets/pet-wolf.png?v=toca46",
  "golden-unicorn": "./assets/pet-golden-unicorn.png?v=toca46",
  "party-penguin": "./assets/pet-party-penguin.png?v=toca46",
  "diamond-bear": "./assets/diamond-bear.png?v=toca46",
  "grape-turtle": "./assets/pet-grape-turtle.png?v=toca46",
  "mood-monkey": "./assets/pet-mood-monkey.png?v=toca46",
};

const EGG_IMAGES = {
  common: "./assets/egg-common.png?v=toca46",
  rare: "./assets/egg-rare.png?v=toca46",
  newyear: "./assets/egg-newyear.png?v=toca46",
};

export function petSVG(id) {
  const src = PET_IMAGES[id];
  if (!src) return "";
  const mood = id === "mood-monkey" ? " mood-monkey" : "";
  return `<svg class="${mood.trim()}" viewBox="0 0 100 92" aria-hidden="true"><ellipse cx="50" cy="86" rx="22" ry="4" fill="rgba(43,45,66,0.12)"/><image href="${src}" x="6" y="1" width="88" height="88" preserveAspectRatio="xMidYMid meet"/></svg>`;
}

export function eggSVG(type) {
  const src = EGG_IMAGES[type] || EGG_IMAGES.common;
  return `<svg viewBox="0 0 90 80" aria-hidden="true"><image href="${src}" x="16" y="2" width="58" height="76" preserveAspectRatio="xMidYMid meet"/></svg>`;
}
