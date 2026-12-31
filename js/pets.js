const PET_IMAGES = {
  cat: "./assets/pet-cat.png?v=toca34",
  dog: "./assets/pet-dog.png?v=toca34",
  bunny: "./assets/pet-bunny.png?v=toca34",
  frog: "./assets/pet-frog.png?v=toca34",
  hamster: "./assets/pet-hamster.png?v=toca34",
  bird: "./assets/pet-bird.png?v=toca34",
  turtle: "./assets/pet-turtle.png?v=toca34",
  penguin: "./assets/pet-penguin.png?v=toca34",
  mouse: "./assets/pet-mouse.png?v=toca34",
  pig: "./assets/pet-pig.png?v=toca34",
  sheep: "./assets/pet-sheep.png?v=toca34",
  duck: "./assets/pet-duck.png?v=toca34",
  hedgehog: "./assets/pet-hedgehog.png?v=toca34",
  koala: "./assets/pet-koala.png?v=toca34",
  otter: "./assets/pet-otter.png?v=toca34",
  chick: "./assets/pet-chick.png?v=toca34",
  cow: "./assets/pet-cow.png?v=toca34",
  goat: "./assets/pet-goat.png?v=toca34",
  fox: "./assets/pet-fox.png?v=toca34",
  unicorn: "./assets/pet-unicorn.png?v=toca34",
  dragon: "./assets/pet-dragon.png?v=toca34",
  panda: "./assets/pet-panda.png?v=toca34",
  owl: "./assets/pet-owl.png?v=toca34",
  axolotl: "./assets/pet-axolotl.png?v=toca34",
  deer: "./assets/pet-deer.png?v=toca34",
  redpanda: "./assets/pet-redpanda.png?v=toca34",
  phoenix: "./assets/pet-phoenix.png?v=toca34",
  wolf: "./assets/pet-wolf.png?v=toca34",
  "golden-unicorn": "./assets/pet-golden-unicorn.png?v=toca34",
  "party-penguin": "./assets/pet-party-penguin.png?v=toca34",
  "diamond-bear": "./assets/diamond-bear.png?v=toca34",
  "grape-turtle": "./assets/pet-grape-turtle.png?v=toca34",
  "mood-monkey": "./assets/pet-mood-monkey.png?v=toca34",
};

const EGG_IMAGES = {
  common: "./assets/egg-common.png?v=toca34",
  rare: "./assets/egg-rare.png?v=toca34",
  newyear: "./assets/egg-newyear.png?v=toca34",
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
