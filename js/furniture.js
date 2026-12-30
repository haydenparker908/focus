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
  return `<svg viewBox="0 0 110 90"><rect x="8" y="8" width="94" height="74" rx="12" fill="#8ED8FF"/><rect x="16" y="16" width="78" height="58" rx="8" fill="#DDF6FF"/><path d="M16 46 H94" stroke="#fff" stroke-width="4"/><path d="M55 16 V74" stroke="#fff" stroke-width="4"/></svg>`;
}
