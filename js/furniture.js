export function furnitureSVG(type) {
  if (type === "bed") {
    return `<svg viewBox="0 0 150 92"><rect x="8" y="28" width="134" height="52" rx="16" fill="#F7F1E5"/><rect x="8" y="18" width="40" height="28" rx="10" fill="#FFD6E8"/><rect x="8" y="48" width="134" height="32" rx="12" fill="#7BD389"/><rect x="4" y="70" width="10" height="18" rx="4" fill="#C68642"/><rect x="136" y="70" width="10" height="18" rx="4" fill="#C68642"/></svg>`;
  }
  if (type === "desk") {
    return `<svg viewBox="0 0 150 86"><rect x="8" y="28" width="134" height="16" rx="6" fill="#E0AC69"/><rect x="18" y="44" width="12" height="36" rx="4" fill="#C68642"/><rect x="120" y="44" width="12" height="36" rx="4" fill="#C68642"/><rect x="28" y="16" width="36" height="14" rx="3" fill="#FFF6D8"/><rect x="78" y="12" width="18" height="18" rx="4" fill="#FF6B9D"/></svg>`;
  }
  if (type === "plant") {
    return `<svg viewBox="0 0 64 92"><ellipse cx="32" cy="38" rx="22" ry="18" fill="#7BD389"/><ellipse cx="20" cy="46" rx="14" ry="12" fill="#4CAF7A"/><ellipse cx="44" cy="46" rx="14" ry="12" fill="#3DDC97"/><rect x="22" y="58" width="20" height="26" rx="6" fill="#FF8A4C"/></svg>`;
  }
  if (type === "lamp") {
    return `<svg viewBox="0 0 52 110"><path d="M10 28 L42 28 L34 8 L18 8 Z" fill="#FFD166"/><rect x="24" y="28" width="5" height="62" fill="#C68642"/><ellipse cx="26" cy="96" rx="16" ry="6" fill="#E0AC69"/></svg>`;
  }
  if (type === "shelf") {
    return `<svg viewBox="0 0 92 120"><rect x="8" y="8" width="76" height="104" rx="10" fill="#E0AC69"/><rect x="16" y="20" width="14" height="28" rx="2" fill="#FF6B9D"/><rect x="34" y="24" width="12" height="24" rx="2" fill="#4C6FFF"/><rect x="50" y="18" width="16" height="30" rx="2" fill="#FFD166"/><rect x="16" y="64" width="18" height="26" rx="2" fill="#7BD389"/><rect x="40" y="68" width="14" height="22" rx="2" fill="#9B5DE5"/></svg>`;
  }
  if (type === "rug") {
    return `<svg viewBox="0 0 160 70"><ellipse cx="80" cy="35" rx="74" ry="28" fill="#FF8FB3"/><ellipse cx="80" cy="35" rx="48" ry="16" fill="#FFD6E8"/></svg>`;
  }
  if (type === "chair") {
    return `<svg viewBox="0 0 70 78"><rect x="16" y="8" width="38" height="28" rx="10" fill="#4C6FFF"/><rect x="12" y="34" width="46" height="16" rx="8" fill="#7B93FF"/><rect x="16" y="50" width="8" height="22" rx="3" fill="#2B2D42"/><rect x="46" y="50" width="8" height="22" rx="3" fill="#2B2D42"/></svg>`;
  }
  if (type === "sofa") {
    return `<svg viewBox="0 0 160 90"><rect x="10" y="28" width="140" height="46" rx="18" fill="#FF8FB3"/><rect x="18" y="18" width="54" height="28" rx="12" fill="#FFD6E8"/><rect x="88" y="18" width="54" height="28" rx="12" fill="#FFD6E8"/><rect x="16" y="70" width="12" height="14" rx="4" fill="#C68642"/><rect x="132" y="70" width="12" height="14" rx="4" fill="#C68642"/></svg>`;
  }
  if (type === "teddy") {
    return `<svg viewBox="0 0 70 80"><circle cx="22" cy="22" r="10" fill="#C68642"/><circle cx="48" cy="22" r="10" fill="#C68642"/><circle cx="35" cy="34" r="18" fill="#E0AC69"/><ellipse cx="35" cy="60" rx="18" ry="16" fill="#E0AC69"/><circle cx="29" cy="32" r="2.5" fill="#2B2D42"/><circle cx="41" cy="32" r="2.5" fill="#2B2D42"/><ellipse cx="35" cy="38" rx="4" ry="3" fill="#8D5524"/></svg>`;
  }
  if (type === "tv") {
    return `<svg viewBox="0 0 110 86"><rect x="8" y="8" width="94" height="58" rx="10" fill="#2B2D42"/><rect x="16" y="16" width="78" height="42" rx="6" fill="#8ED8FF"/><rect x="46" y="66" width="18" height="10" fill="#6B6F8A"/><rect x="34" y="74" width="42" height="8" rx="3" fill="#2B2D42"/></svg>`;
  }
  if (type === "beanbag") {
    return `<svg viewBox="0 0 100 78"><ellipse cx="50" cy="46" rx="42" ry="26" fill="#9B5DE5"/><ellipse cx="50" cy="38" rx="28" ry="16" fill="#C9A0FF"/></svg>`;
  }
  if (type === "trampoline") {
    return `<svg viewBox="0 0 150 78"><ellipse cx="75" cy="28" rx="62" ry="18" fill="#FF6B9D"/><ellipse cx="75" cy="26" rx="48" ry="12" fill="#FFD6E8"/><path d="M22 34 L18 62" stroke="#2B2D42" stroke-width="5" stroke-linecap="round"/><path d="M128 34 L132 62" stroke="#2B2D42" stroke-width="5" stroke-linecap="round"/><path d="M48 40 L44 64" stroke="#2B2D42" stroke-width="5" stroke-linecap="round"/><path d="M102 40 L106 64" stroke="#2B2D42" stroke-width="5" stroke-linecap="round"/><ellipse cx="75" cy="28" rx="62" ry="18" fill="none" stroke="#2B2D42" stroke-width="4"/></svg>`;
  }
  if (type === "dresser") {
    return `<svg viewBox="0 0 110 92"><rect x="10" y="10" width="90" height="72" rx="10" fill="#E0AC69"/><rect x="18" y="20" width="74" height="16" rx="4" fill="#C68642"/><rect x="18" y="42" width="74" height="16" rx="4" fill="#C68642"/><rect x="18" y="64" width="74" height="12" rx="4" fill="#C68642"/><circle cx="55" cy="28" r="3" fill="#FFD166"/><circle cx="55" cy="50" r="3" fill="#FFD166"/><circle cx="55" cy="70" r="3" fill="#FFD166"/></svg>`;
  }
  if (type === "fishtank") {
    return `<svg viewBox="0 0 100 88"><rect x="10" y="16" width="80" height="58" rx="10" fill="#8ED8FF"/><rect x="16" y="22" width="68" height="46" rx="8" fill="#4ECDC4"/><ellipse cx="40" cy="46" rx="12" ry="7" fill="#FF8A4C"/><path d="M52 46 L62 40 L62 52 Z" fill="#FF8A4C"/><circle cx="36" cy="44" r="1.6" fill="#2B2D42"/><ellipse cx="64" cy="56" rx="8" ry="5" fill="#FFD166"/><rect x="8" y="72" width="84" height="10" rx="4" fill="#2B2D42"/></svg>`;
  }
  if (type === "mirror") {
    return `<svg viewBox="0 0 64 110"><rect x="10" y="8" width="44" height="78" rx="22" fill="#C9A0FF"/><rect x="16" y="14" width="32" height="66" rx="16" fill="#DDF6FF"/><path d="M24 28 Q32 22 40 30" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="26" y="86" width="12" height="16" rx="3" fill="#C68642"/></svg>`;
  }
  if (type === "toybox") {
    return `<svg viewBox="0 0 96 72"><rect x="8" y="22" width="80" height="42" rx="10" fill="#FF8A4C"/><rect x="8" y="14" width="80" height="16" rx="8" fill="#FFD166"/><circle cx="30" cy="42" r="8" fill="#FF6B9D"/><rect x="46" y="36" width="16" height="16" rx="3" fill="#4C6FFF"/><path d="M70 50 L78 34 L86 50 Z" fill="#7BD389"/></svg>`;
  }
  if (type === "clock") {
    return `<svg viewBox="0 0 56 72"><circle cx="28" cy="30" r="22" fill="#FFF6D8"/><circle cx="28" cy="30" r="22" fill="none" stroke="#2B2D42" stroke-width="4"/><path d="M28 30 V18" stroke="#2B2D42" stroke-width="3" stroke-linecap="round"/><path d="M28 30 L38 34" stroke="#FF6B9D" stroke-width="3" stroke-linecap="round"/><circle cx="28" cy="30" r="2.5" fill="#2B2D42"/><rect x="22" y="52" width="12" height="14" rx="3" fill="#C68642"/></svg>`;
  }
  if (type === "nightstand") {
    return `<svg viewBox="0 0 72 70"><rect x="8" y="16" width="56" height="40" rx="8" fill="#E0AC69"/><rect x="14" y="24" width="44" height="12" rx="3" fill="#C68642"/><circle cx="36" cy="30" r="2.5" fill="#FFD166"/><rect x="14" y="56" width="8" height="10" rx="2" fill="#C68642"/><rect x="50" y="56" width="8" height="10" rx="2" fill="#C68642"/><rect x="28" y="6" width="16" height="12" rx="3" fill="#FFD166"/></svg>`;
  }
  if (type === "couch") {
    return `<svg viewBox="0 0 160 90"><rect x="10" y="28" width="140" height="46" rx="18" fill="#7BD389"/><rect x="18" y="18" width="54" height="28" rx="12" fill="#B8F0C4"/><rect x="88" y="18" width="54" height="28" rx="12" fill="#B8F0C4"/><rect x="16" y="70" width="12" height="14" rx="4" fill="#C68642"/><rect x="132" y="70" width="12" height="14" rx="4" fill="#C68642"/></svg>`;
  }
  if (type === "fridge") {
    return `<svg viewBox="0 0 72 120"><rect x="10" y="6" width="52" height="108" rx="10" fill="#DDF6FF"/><rect x="10" y="6" width="52" height="40" rx="10" fill="#8ED8FF"/><rect x="48" y="22" width="6" height="14" rx="2" fill="#2B2D42"/><rect x="48" y="62" width="6" height="18" rx="2" fill="#2B2D42"/></svg>`;
  }
  if (type === "stove") {
    return `<svg viewBox="0 0 100 86"><rect x="8" y="18" width="84" height="60" rx="10" fill="#F7F1E5"/><rect x="8" y="18" width="84" height="18" rx="8" fill="#2B2D42"/><circle cx="30" cy="27" r="6" fill="#FF6B9D"/><circle cx="70" cy="27" r="6" fill="#FF6B9D"/><rect x="22" y="46" width="56" height="22" rx="6" fill="#8ED8FF"/></svg>`;
  }
  if (type === "table") {
    return `<svg viewBox="0 0 120 78"><rect x="8" y="18" width="104" height="16" rx="6" fill="#E0AC69"/><rect x="18" y="34" width="10" height="36" rx="3" fill="#C68642"/><rect x="92" y="34" width="10" height="36" rx="3" fill="#C68642"/><ellipse cx="60" cy="16" rx="16" ry="8" fill="#FFD6E8"/></svg>`;
  }
  if (type === "toilet") {
    return `<svg viewBox="0 0 70 88"><rect x="18" y="8" width="34" height="28" rx="8" fill="#F7F1E5"/><ellipse cx="35" cy="52" rx="24" ry="18" fill="#fff"/><ellipse cx="35" cy="52" rx="14" ry="10" fill="#DDF6FF"/><rect x="24" y="68" width="22" height="12" rx="4" fill="#E8EEF5"/></svg>`;
  }
  if (type === "sink") {
    return `<svg viewBox="0 0 80 78"><rect x="10" y="28" width="60" height="18" rx="8" fill="#F7F1E5"/><ellipse cx="40" cy="36" rx="18" ry="8" fill="#8ED8FF"/><rect x="36" y="12" width="8" height="18" rx="3" fill="#C9A0FF"/><rect x="28" y="46" width="24" height="24" rx="6" fill="#E8EEF5"/></svg>`;
  }
  if (type === "tub") {
    return `<svg viewBox="0 0 140 78"><rect x="8" y="22" width="124" height="42" rx="20" fill="#fff"/><rect x="18" y="30" width="104" height="26" rx="14" fill="#8ED8FF"/><circle cx="28" cy="20" r="6" fill="#C9A0FF"/></svg>`;
  }
  if (type === "playmat") {
    return `<svg viewBox="0 0 150 70"><ellipse cx="75" cy="35" rx="70" ry="28" fill="#C9A0FF"/><ellipse cx="75" cy="35" rx="46" ry="16" fill="#F3E8FF"/><circle cx="50" cy="35" r="6" fill="#FFD166"/><circle cx="98" cy="35" r="6" fill="#FF6B9D"/></svg>`;
  }
  if (type === "blocks") {
    return `<svg viewBox="0 0 70 64"><rect x="8" y="28" width="24" height="24" rx="4" fill="#FF6B9D"/><rect x="36" y="28" width="24" height="24" rx="4" fill="#4C6FFF"/><rect x="22" y="8" width="24" height="24" rx="4" fill="#FFD166"/></svg>`;
  }
  if (type.startsWith("gift-")) {
    return giftFurnitureSVG(type);
  }
  return `<svg viewBox="0 0 110 90"><rect x="8" y="8" width="94" height="74" rx="12" fill="#8ED8FF"/><rect x="16" y="16" width="78" height="58" rx="8" fill="#DDF6FF"/><path d="M16 46 H94" stroke="#fff" stroke-width="4"/><path d="M55 16 V74" stroke="#fff" stroke-width="4"/></svg>`;
}

function giftFurnitureSVG(type) {
  const colors = {
    "gift-cat": ["#FFD6E8", "#FF6B9D"],
    "gift-dog": ["#E0AC69", "#C68642"],
    "gift-bunny": ["#FF8A4C", "#7BD389"],
    "gift-frog": ["#7BD389", "#4CAF7A"],
    "gift-hamster": ["#FFD166", "#FF8A4C"],
    "gift-bird": ["#8ED8FF", "#C68642"],
    "gift-turtle": ["#4ECDC4", "#7BD389"],
    "gift-penguin": ["#DDF6FF", "#8ED8FF"],
    "gift-mouse": ["#FFE08A", "#E0AC69"],
    "gift-pig": ["#C68642", "#A86B3C"],
    "gift-sheep": ["#F7F1E5", "#FFD6E8"],
    "gift-duck": ["#8ED8FF", "#FFD166"],
    "gift-hedgehog": ["#7BD389", "#FF6B9D"],
    "gift-koala": ["#7BD389", "#C9A27A"],
    "gift-otter": ["#8A8FA8", "#8ED8FF"],
    "gift-chick": ["#FFE08A", "#E0AC69"],
    "gift-cow": ["#FFD166", "#E0AC69"],
    "gift-goat": ["#C9A27A", "#8A8FA8"],
    "gift-fox": ["#FF8A4C", "#C45C26"],
    "gift-unicorn": ["#C9A0FF", "#FFD166"],
    "gift-dragon": ["#FF8A4C", "#7BD389"],
    "gift-panda": ["#7BD389", "#2B2D42"],
    "gift-owl": ["#C68642", "#2B2D42"],
    "gift-axolotl": ["#FF8FB3", "#8ED8FF"],
    "gift-deer": ["#C68642", "#7BD389"],
    "gift-redpanda": ["#C45C26", "#E0AC69"],
    "gift-phoenix": ["#FF6B3D", "#FFD166"],
    "gift-wolf": ["#8A8FA8", "#DDF6FF"],
    "gift-golden-unicorn": ["#FFD166", "#FFF3C9"],
    "gift-party-penguin": ["#FF4DFF", "#3DFFF3"],
    "gift-diamond-bear": ["#B9F3FF", "#7ED0FF"],
    "gift-grape-turtle": ["#9B5DE5", "#7B3FA0"],
  };
  const [main, accent] = colors[type] || ["#FFD6E8", "#FF6B9D"];
  return `<svg viewBox="0 0 78 78"><rect x="10" y="28" width="58" height="38" rx="12" fill="${main}"/><rect x="16" y="18" width="46" height="16" rx="8" fill="${accent}"/><circle cx="39" cy="46" r="8" fill="${accent}"/></svg>`;
}
