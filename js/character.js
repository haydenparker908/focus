const CHARACTER_IMAGES = {
  girl: {
    stand: "./assets/character-girl-stand.png?v=toca47",
    sit: "./assets/character-girl-sit.png?v=toca47",
  },
  boy: {
    stand: "./assets/character-boy-stand.png?v=toca47",
    sit: "./assets/character-boy-sit.png?v=toca47",
  },
};

export function characterSVG(look, pose = "stand") {
  const sitting = pose === "sit" || pose === "study";
  const gender = look?.gender === "boy" ? "boy" : "girl";
  const src = CHARACTER_IMAGES[gender][sitting ? "sit" : "stand"];
  const width = sitting ? 100 : 80;
  const height = sitting ? 120 : 140;
  return `<svg class="character-svg pose-${pose}" viewBox="0 0 ${width} ${height}" aria-hidden="true"><image href="${src}" x="0" y="0" width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet"/></svg>`;
}
