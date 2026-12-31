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
  if (type === "piano") {
    return `<svg viewBox="0 0 140 92"><rect x="10" y="18" width="120" height="58" rx="8" fill="#2B2D42"/><rect x="18" y="48" width="104" height="20" rx="3" fill="#F7F1E5"/><path d="M30 48 V68 M42 48 V68 M54 48 V68 M66 48 V68 M78 48 V68 M90 48 V68 M102 48 V68" stroke="#2B2D42" stroke-width="3"/><rect x="18" y="8" width="40" height="14" rx="3" fill="#FFF6D8"/></svg>`;
  }
  if (type === "guitar") {
    return `<svg viewBox="0 0 56 110"><rect x="24" y="6" width="8" height="42" rx="3" fill="#C68642"/><ellipse cx="28" cy="72" rx="20" ry="26" fill="#E0AC69"/><circle cx="28" cy="72" r="7" fill="#2B2D42"/><rect x="20" y="4" width="16" height="8" rx="2" fill="#8D5524"/></svg>`;
  }
  if (type === "armchair") {
    return `<svg viewBox="0 0 90 86"><rect x="16" y="18" width="58" height="36" rx="14" fill="#FF8A4C"/><rect x="10" y="40" width="70" height="24" rx="10" fill="#FFD166"/><rect x="16" y="64" width="10" height="16" rx="3" fill="#C68642"/><rect x="64" y="64" width="10" height="16" rx="3" fill="#C68642"/></svg>`;
  }
  if (type === "bunkbed") {
    return `<svg viewBox="0 0 140 120"><rect x="12" y="10" width="116" height="28" rx="8" fill="#8ED8FF"/><rect x="12" y="62" width="116" height="28" rx="8" fill="#FFD6E8"/><rect x="12" y="8" width="8" height="104" rx="3" fill="#C68642"/><rect x="120" y="8" width="8" height="104" rx="3" fill="#C68642"/><rect x="28" y="42" width="8" height="28" fill="#E0AC69"/></svg>`;
  }
  if (type === "vanity") {
    return `<svg viewBox="0 0 110 100"><rect x="28" y="8" width="54" height="40" rx="20" fill="#C9A0FF"/><rect x="34" y="14" width="42" height="28" rx="16" fill="#DDF6FF"/><rect x="12" y="52" width="86" height="16" rx="6" fill="#E0AC69"/><rect x="20" y="68" width="10" height="24" rx="3" fill="#C68642"/><rect x="80" y="68" width="10" height="24" rx="3" fill="#C68642"/></svg>`;
  }
  if (type === "globe") {
    return `<svg viewBox="0 0 64 80"><circle cx="32" cy="30" r="22" fill="#4C6FFF"/><ellipse cx="32" cy="30" rx="10" ry="22" fill="none" stroke="#8ED8FF" stroke-width="3"/><path d="M12 30 H52" stroke="#8ED8FF" stroke-width="3"/><rect x="28" y="52" width="8" height="16" fill="#C68642"/><ellipse cx="32" cy="70" rx="16" ry="6" fill="#E0AC69"/></svg>`;
  }
  if (type === "telescope") {
    return `<svg viewBox="0 0 80 100"><rect x="18" y="18" width="48" height="14" rx="7" transform="rotate(-28 42 25)" fill="#6B6F8A"/><circle cx="58" cy="16" r="8" fill="#8ED8FF"/><path d="M40 40 L28 88 M40 40 L54 88" stroke="#C68642" stroke-width="5" stroke-linecap="round"/></svg>`;
  }
  if (type === "easel") {
    return `<svg viewBox="0 0 80 110"><rect x="16" y="10" width="48" height="40" rx="4" fill="#FFF6D8"/><circle cx="32" cy="28" r="8" fill="#FF6B9D"/><path d="M40 50 L22 100 M40 50 L58 100 M28 78 H52" stroke="#C68642" stroke-width="5" stroke-linecap="round"/></svg>`;
  }
  if (type === "recordplayer") {
    return `<svg viewBox="0 0 90 64"><rect x="8" y="16" width="74" height="40" rx="8" fill="#2B2D42"/><circle cx="40" cy="36" r="14" fill="#FF6B9D"/><circle cx="40" cy="36" r="4" fill="#FFF6D8"/><rect x="62" y="24" width="12" height="4" rx="2" fill="#C9A0FF"/></svg>`;
  }
  if (type === "fruitbowl") {
    return `<svg viewBox="0 0 72 52"><ellipse cx="36" cy="34" rx="28" ry="12" fill="#E0AC69"/><circle cx="24" cy="24" r="8" fill="#FF6B9D"/><circle cx="38" cy="20" r="8" fill="#FFD166"/><circle cx="50" cy="24" r="8" fill="#7BD389"/></svg>`;
  }
  if (type === "cake") {
    return `<svg viewBox="0 0 64 60"><rect x="10" y="28" width="44" height="22" rx="6" fill="#FFD6E8"/><rect x="16" y="16" width="32" height="16" rx="6" fill="#FF8FB3"/><rect x="30" y="6" width="4" height="12" fill="#FFD166"/><circle cx="32" cy="6" r="3" fill="#FF8A4C"/></svg>`;
  }
  if (type === "fairylights") {
    return `<svg viewBox="0 0 140 40"><path d="M8 12 Q70 36 132 12" fill="none" stroke="#C9A0FF" stroke-width="3"/><circle cx="28" cy="20" r="6" fill="#FFD166"/><circle cx="52" cy="26" r="6" fill="#FF6B9D"/><circle cx="76" cy="26" r="6" fill="#7BD389"/><circle cx="100" cy="22" r="6" fill="#8ED8FF"/></svg>`;
  }
  if (type === "hangplant") {
    return `<svg viewBox="0 0 60 90"><path d="M30 4 V22" stroke="#C68642" stroke-width="3"/><ellipse cx="30" cy="28" rx="16" ry="8" fill="#E0AC69"/><path d="M18 34 Q10 70 22 78" fill="#7BD389"/><path d="M30 34 Q30 76 30 82" fill="#4CAF7A"/><path d="M42 34 Q52 68 38 80" fill="#3DDC97"/></svg>`;
  }
  if (type === "bookshelf") {
    return `<svg viewBox="0 0 100 120"><rect x="8" y="8" width="84" height="104" rx="8" fill="#C68642"/><rect x="16" y="18" width="12" height="28" fill="#FF6B9D"/><rect x="30" y="22" width="10" height="24" fill="#4C6FFF"/><rect x="44" y="16" width="14" height="30" fill="#FFD166"/><rect x="62" y="20" width="12" height="26" fill="#7BD389"/><rect x="16" y="64" width="14" height="30" fill="#9B5DE5"/><rect x="34" y="70" width="12" height="24" fill="#FF8A4C"/><rect x="50" y="66" width="16" height="28" fill="#8ED8FF"/></svg>`;
  }
  if (type === "fire-bed") {
    return `<svg viewBox="0 0 150 92"><rect x="8" y="28" width="134" height="52" rx="16" fill="#FFD2B0"/><rect x="8" y="18" width="40" height="28" rx="10" fill="#FF8A4C"/><rect x="8" y="48" width="134" height="32" rx="12" fill="#E23D28"/><path d="M36 78 Q42 58 48 78 Q42 70 36 78" fill="#FFD166"/><path d="M70 80 Q80 52 90 80 Q80 68 70 80" fill="#FF8A4C"/><path d="M108 78 Q114 58 120 78 Q114 70 108 78" fill="#FFD166"/><rect x="4" y="70" width="10" height="18" rx="4" fill="#8D2B1A"/><rect x="136" y="70" width="10" height="18" rx="4" fill="#8D2B1A"/></svg>`;
  }
  if (type === "fire-sofa") {
    return `<svg viewBox="0 0 160 90"><rect x="10" y="28" width="140" height="46" rx="18" fill="#E23D28"/><rect x="18" y="18" width="54" height="28" rx="12" fill="#FF8A4C"/><rect x="88" y="18" width="54" height="28" rx="12" fill="#FF8A4C"/><path d="M36 46 Q45 22 54 46 Q45 36 36 46" fill="#FFD166"/><path d="M106 46 Q115 22 124 46 Q115 36 106 46" fill="#FFD166"/><path d="M70 70 Q80 50 90 70 Q80 60 70 70" fill="#FF8A4C"/><rect x="16" y="70" width="12" height="14" rx="4" fill="#8D2B1A"/><rect x="132" y="70" width="12" height="14" rx="4" fill="#8D2B1A"/></svg>`;
  }
  if (type === "fire-lamp") {
    return `<svg viewBox="0 0 52 110"><path d="M10 28 L42 28 L34 8 L18 8 Z" fill="#FF6B3D"/><path d="M20 8 Q26 -2 32 8 Q26 4 20 8" fill="#FFD166"/><path d="M18 28 Q26 12 34 28 Q26 20 18 28" fill="#FF8A4C"/><rect x="24" y="28" width="5" height="62" fill="#8D2B1A"/><ellipse cx="26" cy="96" rx="16" ry="6" fill="#FF8A4C"/><circle cx="26" cy="18" r="5" fill="#FFD166"/></svg>`;
  }
  if (type === "fire-rug") {
    return `<svg viewBox="0 0 160 70"><ellipse cx="80" cy="35" rx="74" ry="28" fill="#E23D28"/><ellipse cx="80" cy="35" rx="48" ry="16" fill="#FF8A4C"/><path d="M68 48 Q80 16 92 48 Q80 36 68 48" fill="#FFD166"/><path d="M74 48 Q80 28 86 48 Q80 40 74 48" fill="#FFF6D8"/></svg>`;
  }
  if (type === "fire-chair") {
    return `<svg viewBox="0 0 70 78"><rect x="16" y="8" width="38" height="28" rx="10" fill="#E23D28"/><path d="M26 34 Q35 12 44 34 Q35 24 26 34" fill="#FFD166"/><rect x="12" y="34" width="46" height="16" rx="8" fill="#FF8A4C"/><rect x="16" y="50" width="8" height="22" rx="3" fill="#8D2B1A"/><rect x="46" y="50" width="8" height="22" rx="3" fill="#8D2B1A"/></svg>`;
  }
  if (type === "fire-table") {
    return `<svg viewBox="0 0 120 78"><rect x="8" y="18" width="104" height="16" rx="6" fill="#E23D28"/><rect x="18" y="34" width="10" height="36" rx="3" fill="#8D2B1A"/><rect x="92" y="34" width="10" height="36" rx="3" fill="#8D2B1A"/><path d="M48 22 Q60 2 72 22 Q60 12 48 22" fill="#FFD166"/><path d="M54 22 Q60 10 66 22 Q60 16 54 22" fill="#FFF6D8"/></svg>`;
  }
  if (type === "fire-fireplace") {
    return `<svg viewBox="0 0 110 100"><rect x="10" y="18" width="90" height="74" rx="8" fill="#8D2B1A"/><rect x="24" y="36" width="62" height="48" rx="6" fill="#2B2D42"/><path d="M40 78 Q55 40 70 78" fill="#FF8A4C"/><path d="M48 78 Q55 52 62 78" fill="#FFD166"/></svg>`;
  }
  if (type === "fire-shelf") {
    return `<svg viewBox="0 0 92 120"><rect x="8" y="8" width="76" height="104" rx="10" fill="#8D2B1A"/><rect x="16" y="20" width="14" height="28" rx="2" fill="#FF8A4C"/><rect x="34" y="24" width="12" height="24" rx="2" fill="#FFD166"/><rect x="50" y="18" width="16" height="30" rx="2" fill="#E23D28"/><rect x="16" y="64" width="18" height="26" rx="2" fill="#FF6B3D"/><rect x="40" y="68" width="14" height="22" rx="2" fill="#FFD2B0"/></svg>`;
  }
  if (type === "ice-bed") {
    return `<svg viewBox="0 0 150 92"><rect x="8" y="28" width="134" height="52" rx="10" fill="#E8F7FF" stroke="#7ED0FF" stroke-width="3"/><path d="M18 28 L28 48 L38 28 L48 50 L58 28 L68 46 L78 28" fill="#fff"/><rect x="10" y="16" width="42" height="26" rx="8" fill="#F7FCFF" stroke="#B9F3FF" stroke-width="2"/><path d="M20 42 L24 58 L28 42 L32 60 L36 42" fill="#DDF6FF"/><rect x="8" y="50" width="134" height="28" rx="8" fill="#B9F3FF"/><path d="M22 54 L30 70 L38 54 M70 54 L78 72 L86 54 M112 54 L120 70 L128 54" stroke="#fff" stroke-width="2" fill="none"/><path d="M10 78 L16 90 L22 78 M128 78 L134 90 L140 78" fill="#DDF6FF"/><circle cx="118" cy="24" r="3" fill="#fff"/><circle cx="126" cy="30" r="2" fill="#fff"/></svg>`;
  }
  if (type === "ice-sofa") {
    return `<svg viewBox="0 0 160 90"><rect x="10" y="30" width="140" height="42" rx="12" fill="#DDF6FF" stroke="#7ED0FF" stroke-width="3"/><rect x="18" y="16" width="54" height="28" rx="8" fill="#F7FCFF" stroke="#B9F3FF" stroke-width="2"/><rect x="88" y="16" width="54" height="28" rx="8" fill="#F7FCFF" stroke="#B9F3FF" stroke-width="2"/><path d="M24 16 L30 30 L36 16 L42 32 L48 16 M94 16 L100 30 L106 16 L112 32 L118 16" fill="#fff"/><path d="M20 72 L26 86 L32 72 M128 72 L134 86 L140 72" fill="#B9F3FF"/><path d="M40 40 L52 58 L64 40 M96 40 L108 58 L120 40" stroke="#fff" stroke-width="2" fill="none"/><circle cx="80" cy="48" r="4" fill="#fff"/></svg>`;
  }
  if (type === "ice-lamp") {
    return `<svg viewBox="0 0 52 110"><path d="M26 6 L40 28 L26 40 L12 28 Z" fill="#E8F7FF" stroke="#7ED0FF" stroke-width="2"/><path d="M26 6 L26 40" stroke="#fff" stroke-width="2"/><path d="M16 28 H36" stroke="#B9F3FF" stroke-width="2"/><path d="M18 40 L22 52 L26 40 L30 54 L34 40" fill="#DDF6FF"/><rect x="23" y="40" width="6" height="50" fill="#B9F3FF"/><path d="M14 96 L26 104 L38 96 L26 90 Z" fill="#E8F7FF" stroke="#7ED0FF" stroke-width="2"/></svg>`;
  }
  if (type === "ice-rug") {
    return `<svg viewBox="0 0 160 70"><ellipse cx="80" cy="35" rx="74" ry="28" fill="#E8F7FF" stroke="#7ED0FF" stroke-width="3"/><path d="M80 14 L86 28 L80 35 L74 28 Z" fill="#fff"/><path d="M50 35 L56 28 L62 35 L56 42 Z" fill="#B9F3FF"/><path d="M98 35 L104 28 L110 35 L104 42 Z" fill="#B9F3FF"/><circle cx="40" cy="28" r="2.5" fill="#fff"/><circle cx="120" cy="42" r="2.5" fill="#fff"/><path d="M70 48 L80 56 L90 48" stroke="#fff" stroke-width="2" fill="none"/></svg>`;
  }
  if (type === "ice-chair") {
    return `<svg viewBox="0 0 70 78"><rect x="16" y="8" width="38" height="28" rx="6" fill="#F7FCFF" stroke="#7ED0FF" stroke-width="2"/><path d="M20 8 L24 20 L28 8 L32 22 L36 8 L40 20 L44 8" fill="#fff"/><rect x="12" y="34" width="46" height="16" rx="5" fill="#DDF6FF" stroke="#7ED0FF" stroke-width="2"/><path d="M18 50 L22 72 L26 50 M44 50 L48 72 L52 50" fill="#B9F3FF"/><path d="M28 16 L35 28 L42 16" stroke="#fff" stroke-width="2" fill="none"/></svg>`;
  }
  if (type === "ice-table") {
    return `<svg viewBox="0 0 120 78"><rect x="8" y="16" width="104" height="16" rx="4" fill="#E8F7FF" stroke="#7ED0FF" stroke-width="3"/><path d="M16 16 L22 28 L28 16 L34 30 L40 16 L46 28 L52 16" fill="#fff"/><path d="M22 32 L28 70 L34 32 M86 32 L92 70 L98 32" fill="#B9F3FF"/><path d="M60 8 L66 16 L60 22 L54 16 Z" fill="#fff"/><circle cx="78" cy="12" r="2.5" fill="#fff"/></svg>`;
  }
  if (type === "ice-crystal") {
    return `<svg viewBox="0 0 64 90"><path d="M32 4 L52 32 L32 86 L12 32 Z" fill="#E8F7FF" stroke="#7ED0FF" stroke-width="3"/><path d="M32 4 L32 86" stroke="#fff" stroke-width="3"/><path d="M16 34 H48" stroke="#B9F3FF" stroke-width="3"/><path d="M22 20 L32 32 L42 20" stroke="#fff" stroke-width="2" fill="none"/><circle cx="24" cy="44" r="2.5" fill="#fff"/><path d="M20 78 L32 86 L44 78" fill="#DDF6FF"/></svg>`;
  }
  if (type === "ice-shelf") {
    return `<svg viewBox="0 0 92 120"><rect x="8" y="8" width="76" height="104" rx="8" fill="#E8F7FF" stroke="#7ED0FF" stroke-width="3"/><path d="M12 8 L18 20 L24 8 L30 22 L36 8 L42 20 L48 8 L54 22 L60 8 L66 20 L72 8" fill="#fff"/><path d="M16 48 L22 62 L28 48 M64 48 L70 64 L76 48" fill="#DDF6FF"/><rect x="16" y="24" width="12" height="22" rx="2" fill="#B9F3FF"/><rect x="32" y="28" width="10" height="18" rx="2" fill="#fff"/><path d="M50 22 L58 34 L50 46 L42 34 Z" fill="#DDF6FF"/><rect x="16" y="70" width="14" height="24" rx="2" fill="#fff"/><rect x="36" y="74" width="12" height="20" rx="2" fill="#B9F3FF"/><path d="M56 68 L64 80 L56 92 L48 80 Z" fill="#7ED0FF"/><path d="M14 112 L20 118 L26 112 M66 112 L72 118 L78 112" fill="#DDF6FF"/></svg>`;
  }
  if (type === "candy-bed") {
    return `<svg viewBox="0 0 150 92"><rect x="8" y="28" width="134" height="52" rx="16" fill="#FFE0F0"/><rect x="8" y="18" width="40" height="28" rx="10" fill="#FF8FB3"/><rect x="8" y="48" width="134" height="32" rx="12" fill="#FF6B9D"/><path d="M20 56 Q40 70 60 56 Q80 42 100 56 Q120 70 140 56" fill="none" stroke="#fff" stroke-width="4"/><circle cx="118" cy="30" r="8" fill="#FFD166"/><circle cx="118" cy="30" r="3" fill="#fff"/><rect x="4" y="70" width="10" height="18" rx="4" fill="#C9A0FF"/><rect x="136" y="70" width="10" height="18" rx="4" fill="#C9A0FF"/></svg>`;
  }
  if (type === "candy-sofa") {
    return `<svg viewBox="0 0 160 90"><rect x="10" y="28" width="140" height="46" rx="18" fill="#FF8FB3"/><rect x="18" y="18" width="54" height="28" rx="12" fill="#FFE0F0"/><rect x="88" y="18" width="54" height="28" rx="12" fill="#FFE0F0"/><circle cx="40" cy="32" r="6" fill="#FFD166"/><circle cx="120" cy="32" r="6" fill="#7BD389"/><path d="M30 52 Q80 70 130 52" fill="none" stroke="#fff" stroke-width="4"/><rect x="16" y="70" width="12" height="14" rx="4" fill="#C9A0FF"/><rect x="132" y="70" width="12" height="14" rx="4" fill="#C9A0FF"/></svg>`;
  }
  if (type === "candy-lamp") {
    return `<svg viewBox="0 0 52 110"><circle cx="26" cy="22" r="16" fill="#FF6B9D"/><circle cx="26" cy="22" r="8" fill="#FFD166"/><path d="M18 14 Q26 8 34 14" fill="none" stroke="#fff" stroke-width="3"/><rect x="24" y="38" width="5" height="52" fill="#C9A0FF"/><ellipse cx="26" cy="96" rx="16" ry="6" fill="#FF8FB3"/></svg>`;
  }
  if (type === "candy-rug") {
    return `<svg viewBox="0 0 160 70"><ellipse cx="80" cy="35" rx="74" ry="28" fill="#FF8FB3"/><ellipse cx="80" cy="35" rx="50" ry="18" fill="#FFE0F0"/><circle cx="50" cy="35" r="8" fill="#FFD166"/><circle cx="80" cy="35" r="8" fill="#7BD389"/><circle cx="110" cy="35" r="8" fill="#C9A0FF"/></svg>`;
  }
  if (type === "candy-chair") {
    return `<svg viewBox="0 0 70 78"><rect x="16" y="8" width="38" height="28" rx="10" fill="#FF6B9D"/><rect x="12" y="34" width="46" height="16" rx="8" fill="#FFE0F0"/><circle cx="35" cy="20" r="6" fill="#FFD166"/><rect x="16" y="50" width="8" height="22" rx="3" fill="#C9A0FF"/><rect x="46" y="50" width="8" height="22" rx="3" fill="#C9A0FF"/></svg>`;
  }
  if (type === "candy-table") {
    return `<svg viewBox="0 0 120 78"><rect x="8" y="18" width="104" height="16" rx="6" fill="#FF8FB3"/><rect x="18" y="34" width="10" height="36" rx="3" fill="#C9A0FF"/><rect x="92" y="34" width="10" height="36" rx="3" fill="#C9A0FF"/><circle cx="48" cy="14" r="7" fill="#FFD166"/><circle cx="72" cy="14" r="7" fill="#7BD389"/></svg>`;
  }
  if (type === "candy-shelf") {
    return `<svg viewBox="0 0 92 120"><rect x="8" y="8" width="76" height="104" rx="10" fill="#FF8FB3"/><circle cx="28" cy="34" r="10" fill="#FFD166"/><circle cx="52" cy="36" r="8" fill="#7BD389"/><rect x="62" y="22" width="12" height="26" rx="4" fill="#C9A0FF"/><circle cx="30" cy="80" r="9" fill="#FFE0F0"/><rect x="46" y="68" width="14" height="28" rx="4" fill="#FF6B9D"/><circle cx="68" cy="82" r="8" fill="#FFD166"/></svg>`;
  }
  if (type === "candy-lollipop") {
    return `<svg viewBox="0 0 50 110"><circle cx="25" cy="24" r="20" fill="#FF6B9D"/><circle cx="25" cy="24" r="12" fill="#FFD166"/><circle cx="25" cy="24" r="5" fill="#fff"/><rect x="22" y="42" width="6" height="62" rx="3" fill="#FFE0F0"/></svg>`;
  }
  if (type === "forest-bed") {
    return `<svg viewBox="0 0 150 92"><rect x="8" y="28" width="134" height="52" rx="16" fill="#E8F5D8"/><rect x="8" y="18" width="40" height="28" rx="10" fill="#7BD389"/><rect x="8" y="48" width="134" height="32" rx="12" fill="#4CAF7A"/><path d="M24 56 Q40 44 56 56 Q72 68 88 56 Q104 44 120 56" fill="none" stroke="#3D8B5F" stroke-width="3"/><circle cx="118" cy="28" r="7" fill="#FF6B9D"/><rect x="4" y="70" width="10" height="18" rx="4" fill="#8D5524"/><rect x="136" y="70" width="10" height="18" rx="4" fill="#8D5524"/></svg>`;
  }
  if (type === "forest-sofa") {
    return `<svg viewBox="0 0 160 90"><rect x="10" y="28" width="140" height="46" rx="18" fill="#4CAF7A"/><rect x="18" y="18" width="54" height="28" rx="12" fill="#7BD389"/><rect x="88" y="18" width="54" height="28" rx="12" fill="#7BD389"/><path d="M28 32 Q40 22 52 32 Q40 40 28 32" fill="#3D8B5F"/><path d="M108 32 Q120 22 132 32 Q120 40 108 32" fill="#3D8B5F"/><rect x="16" y="70" width="12" height="14" rx="4" fill="#8D5524"/><rect x="132" y="70" width="12" height="14" rx="4" fill="#8D5524"/></svg>`;
  }
  if (type === "forest-lamp") {
    return `<svg viewBox="0 0 52 110"><path d="M26 6 L40 28 L12 28 Z" fill="#4CAF7A"/><path d="M26 18 L36 36 L16 36 Z" fill="#7BD389"/><rect x="24" y="36" width="5" height="54" fill="#8D5524"/><ellipse cx="26" cy="96" rx="16" ry="6" fill="#C68642"/></svg>`;
  }
  if (type === "forest-rug") {
    return `<svg viewBox="0 0 160 70"><ellipse cx="80" cy="35" rx="74" ry="28" fill="#4CAF7A"/><ellipse cx="80" cy="35" rx="48" ry="16" fill="#7BD389"/><path d="M50 35 Q60 22 70 35 Q60 46 50 35" fill="#3D8B5F"/><path d="M90 35 Q100 22 110 35 Q100 46 90 35" fill="#3D8B5F"/></svg>`;
  }
  if (type === "forest-chair") {
    return `<svg viewBox="0 0 70 78"><rect x="16" y="8" width="38" height="28" rx="10" fill="#4CAF7A"/><rect x="12" y="34" width="46" height="16" rx="8" fill="#7BD389"/><path d="M24 18 Q35 8 46 18 Q35 26 24 18" fill="#3D8B5F"/><rect x="16" y="50" width="8" height="22" rx="3" fill="#8D5524"/><rect x="46" y="50" width="8" height="22" rx="3" fill="#8D5524"/></svg>`;
  }
  if (type === "forest-table") {
    return `<svg viewBox="0 0 120 78"><rect x="8" y="18" width="104" height="16" rx="6" fill="#C68642"/><rect x="18" y="34" width="10" height="36" rx="3" fill="#8D5524"/><rect x="92" y="34" width="10" height="36" rx="3" fill="#8D5524"/><ellipse cx="40" cy="14" rx="10" ry="6" fill="#7BD389"/><circle cx="78" cy="12" r="6" fill="#FF6B9D"/></svg>`;
  }
  if (type === "forest-shelf") {
    return `<svg viewBox="0 0 92 120"><rect x="8" y="8" width="76" height="104" rx="10" fill="#8D5524"/><path d="M22 22 Q30 12 38 22 Q30 32 22 22" fill="#7BD389"/><circle cx="56" cy="32" r="8" fill="#FF6B9D"/><rect x="18" y="64" width="16" height="28" rx="3" fill="#C68642"/><path d="M50 70 Q62 58 74 70 Q62 82 50 70" fill="#4CAF7A"/></svg>`;
  }
  if (type === "forest-mushroom") {
    return `<svg viewBox="0 0 70 80"><ellipse cx="35" cy="28" rx="28" ry="18" fill="#E23D28"/><circle cx="22" cy="24" r="4" fill="#fff"/><circle cx="40" cy="20" r="5" fill="#fff"/><circle cx="50" cy="28" r="3.5" fill="#fff"/><rect x="26" y="40" width="18" height="28" rx="6" fill="#FFF6D8"/><ellipse cx="35" cy="70" rx="18" ry="6" fill="#7BD389"/></svg>`;
  }
  if (type === "space-bed") {
    return `<svg viewBox="0 0 150 92"><rect x="8" y="28" width="134" height="52" rx="16" fill="#3A2A6A"/><rect x="8" y="18" width="40" height="28" rx="10" fill="#6B4CFF"/><rect x="8" y="48" width="134" height="32" rx="12" fill="#2B1B4E"/><circle cx="40" cy="58" r="2.5" fill="#FFD166"/><circle cx="70" cy="64" r="2" fill="#fff"/><circle cx="100" cy="56" r="2.5" fill="#8ED8FF"/><circle cx="124" cy="66" r="2" fill="#FFD166"/><circle cx="118" cy="28" r="8" fill="#FFD166"/><rect x="4" y="70" width="10" height="18" rx="4" fill="#6B6F8A"/><rect x="136" y="70" width="10" height="18" rx="4" fill="#6B6F8A"/></svg>`;
  }
  if (type === "space-sofa") {
    return `<svg viewBox="0 0 160 90"><rect x="10" y="28" width="140" height="46" rx="18" fill="#2B1B4E"/><rect x="18" y="18" width="54" height="28" rx="12" fill="#6B4CFF"/><rect x="88" y="18" width="54" height="28" rx="12" fill="#6B4CFF"/><circle cx="40" cy="32" r="3" fill="#FFD166"/><circle cx="120" cy="32" r="3" fill="#8ED8FF"/><circle cx="80" cy="50" r="2.5" fill="#fff"/><rect x="16" y="70" width="12" height="14" rx="4" fill="#6B6F8A"/><rect x="132" y="70" width="12" height="14" rx="4" fill="#6B6F8A"/></svg>`;
  }
  if (type === "space-lamp") {
    return `<svg viewBox="0 0 52 110"><circle cx="26" cy="22" r="16" fill="#FFD166"/><circle cx="32" cy="16" r="5" fill="#FFE9A8"/><rect x="24" y="38" width="5" height="52" fill="#6B6F8A"/><ellipse cx="26" cy="96" rx="16" ry="6" fill="#6B4CFF"/></svg>`;
  }
  if (type === "space-rug") {
    return `<svg viewBox="0 0 160 70"><ellipse cx="80" cy="35" rx="74" ry="28" fill="#2B1B4E"/><circle cx="50" cy="30" r="3" fill="#FFD166"/><circle cx="80" cy="42" r="2.5" fill="#fff"/><circle cx="110" cy="28" r="3" fill="#8ED8FF"/><circle cx="70" cy="24" r="8" fill="#6B4CFF"/><circle cx="100" cy="40" r="6" fill="#FF8A4C"/></svg>`;
  }
  if (type === "space-chair") {
    return `<svg viewBox="0 0 70 78"><rect x="16" y="8" width="38" height="28" rx="10" fill="#6B4CFF"/><rect x="12" y="34" width="46" height="16" rx="8" fill="#2B1B4E"/><circle cx="35" cy="20" r="3" fill="#FFD166"/><rect x="16" y="50" width="8" height="22" rx="3" fill="#6B6F8A"/><rect x="46" y="50" width="8" height="22" rx="3" fill="#6B6F8A"/></svg>`;
  }
  if (type === "space-table") {
    return `<svg viewBox="0 0 120 78"><rect x="8" y="18" width="104" height="16" rx="6" fill="#6B4CFF"/><rect x="18" y="34" width="10" height="36" rx="3" fill="#6B6F8A"/><rect x="92" y="34" width="10" height="36" rx="3" fill="#6B6F8A"/><circle cx="60" cy="12" r="8" fill="#FFD166"/><circle cx="80" cy="14" r="3" fill="#8ED8FF"/></svg>`;
  }
  if (type === "space-shelf") {
    return `<svg viewBox="0 0 92 120"><rect x="8" y="8" width="76" height="104" rx="10" fill="#2B1B4E"/><circle cx="30" cy="34" r="10" fill="#FFD166"/><circle cx="58" cy="36" r="8" fill="#6B4CFF"/><rect x="18" y="66" width="14" height="26" rx="3" fill="#8ED8FF"/><circle cx="56" cy="80" r="10" fill="#FF8A4C"/><circle cx="22" cy="18" r="2" fill="#fff"/><circle cx="70" cy="54" r="2" fill="#FFD166"/></svg>`;
  }
  if (type === "space-rocket") {
    return `<svg viewBox="0 0 56 110"><path d="M28 6 L42 36 L42 78 L14 78 L14 36 Z" fill="#F7F1E5"/><path d="M28 6 L42 36 L14 36 Z" fill="#FF6B9D"/><circle cx="28" cy="50" r="8" fill="#8ED8FF"/><path d="M14 70 L4 90 L14 82 Z" fill="#FF8A4C"/><path d="M42 70 L52 90 L42 82 Z" fill="#FF8A4C"/><path d="M20 78 L28 100 L36 78" fill="#FFD166"/></svg>`;
  }
  if (type === "ocean-bed") {
    return `<svg viewBox="0 0 150 92"><rect x="8" y="28" width="134" height="52" rx="16" fill="#DDF6FF"/><rect x="8" y="18" width="40" height="28" rx="10" fill="#4C6FFF"/><rect x="8" y="48" width="134" height="32" rx="12" fill="#3A8DFF"/><path d="M16 62 Q36 50 56 62 Q76 74 96 62 Q116 50 136 62" fill="none" stroke="#DDF6FF" stroke-width="4"/><circle cx="118" cy="28" r="7" fill="#FFD166"/><rect x="4" y="70" width="10" height="18" rx="4" fill="#2B4C8A"/><rect x="136" y="70" width="10" height="18" rx="4" fill="#2B4C8A"/></svg>`;
  }
  if (type === "ocean-sofa") {
    return `<svg viewBox="0 0 160 90"><rect x="10" y="28" width="140" height="46" rx="18" fill="#3A8DFF"/><rect x="18" y="18" width="54" height="28" rx="12" fill="#8ED8FF"/><rect x="88" y="18" width="54" height="28" rx="12" fill="#8ED8FF"/><path d="M24 58 Q50 46 76 58 Q102 70 128 58" fill="none" stroke="#DDF6FF" stroke-width="4"/><rect x="16" y="70" width="12" height="14" rx="4" fill="#2B4C8A"/><rect x="132" y="70" width="12" height="14" rx="4" fill="#2B4C8A"/></svg>`;
  }
  if (type === "ocean-lamp") {
    return `<svg viewBox="0 0 52 110"><ellipse cx="26" cy="22" rx="16" ry="14" fill="#8ED8FF"/><path d="M12 22 Q26 10 40 22" fill="none" stroke="#fff" stroke-width="3"/><rect x="24" y="36" width="5" height="54" fill="#2B4C8A"/><ellipse cx="26" cy="96" rx="16" ry="6" fill="#4C6FFF"/></svg>`;
  }
  if (type === "ocean-rug") {
    return `<svg viewBox="0 0 160 70"><ellipse cx="80" cy="35" rx="74" ry="28" fill="#3A8DFF"/><path d="M20 35 Q40 20 60 35 Q80 50 100 35 Q120 20 140 35" fill="none" stroke="#DDF6FF" stroke-width="4"/><circle cx="50" cy="28" r="4" fill="#FFD166"/><circle cx="110" cy="42" r="5" fill="#FF8FB3"/></svg>`;
  }
  if (type === "ocean-chair") {
    return `<svg viewBox="0 0 70 78"><rect x="16" y="8" width="38" height="28" rx="10" fill="#4C6FFF"/><rect x="12" y="34" width="46" height="16" rx="8" fill="#8ED8FF"/><path d="M20 18 Q35 10 50 18" fill="none" stroke="#DDF6FF" stroke-width="3"/><rect x="16" y="50" width="8" height="22" rx="3" fill="#2B4C8A"/><rect x="46" y="50" width="8" height="22" rx="3" fill="#2B4C8A"/></svg>`;
  }
  if (type === "ocean-table") {
    return `<svg viewBox="0 0 120 78"><rect x="8" y="18" width="104" height="16" rx="6" fill="#4C6FFF"/><rect x="18" y="34" width="10" height="36" rx="3" fill="#2B4C8A"/><rect x="92" y="34" width="10" height="36" rx="3" fill="#2B4C8A"/><ellipse cx="48" cy="12" rx="10" ry="6" fill="#FFD166"/><circle cx="76" cy="12" r="6" fill="#FF8FB3"/></svg>`;
  }
  if (type === "ocean-shelf") {
    return `<svg viewBox="0 0 92 120"><rect x="8" y="8" width="76" height="104" rx="10" fill="#2B4C8A"/><ellipse cx="30" cy="34" rx="12" ry="8" fill="#FFD166"/><circle cx="58" cy="34" r="9" fill="#FF8FB3"/><path d="M18 78 Q30 66 42 78" fill="#8ED8FF"/><circle cx="62" cy="80" r="8" fill="#7BD389"/></svg>`;
  }
  if (type === "ocean-shell") {
    return `<svg viewBox="0 0 70 60"><path d="M35 50 Q8 40 12 22 Q20 8 35 18 Q50 8 58 22 Q62 40 35 50 Z" fill="#FFD6E8"/><path d="M35 18 V50 M22 22 Q35 34 48 22" fill="none" stroke="#FF8FB3" stroke-width="3"/><ellipse cx="35" cy="52" rx="16" ry="5" fill="#E0AC69"/></svg>`;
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
    "gift-mood-monkey": ["#C9A0FF", "#FF8FB3"],
    "gift-golden-unicorn": ["#FFD166", "#FFF3C9"],
    "gift-party-penguin": ["#FF4DFF", "#3DFFF3"],
    "gift-diamond-bear": ["#B9F3FF", "#7ED0FF"],
    "gift-grape-turtle": ["#9B5DE5", "#7B3FA0"],
  };
  const [main, accent] = colors[type] || ["#FFD6E8", "#FF6B9D"];
  return `<svg viewBox="0 0 78 78"><rect x="10" y="28" width="58" height="38" rx="12" fill="${main}"/><rect x="16" y="18" width="46" height="16" rx="8" fill="${accent}"/><circle cx="39" cy="46" r="8" fill="${accent}"/></svg>`;
}
