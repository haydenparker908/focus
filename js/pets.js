export function petSVG(id) {
  if (id === "cat") {
    return `<svg viewBox="0 0 90 80" aria-hidden="true"><ellipse cx="45" cy="50" rx="28" ry="22" fill="#F4C7A1"/><circle cx="45" cy="34" r="20" fill="#F4C7A1"/><path d="M28 22 L32 8 L40 22 Z" fill="#F4C7A1"/><path d="M62 22 L58 8 L50 22 Z" fill="#F4C7A1"/><circle cx="38" cy="34" r="3" fill="#2B2D42"/><circle cx="52" cy="34" r="3" fill="#2B2D42"/><path d="M42 40 Q45 44 48 40" fill="none" stroke="#2B2D42" stroke-width="2"/><path d="M70 52 Q84 40 78 62" fill="none" stroke="#F4C7A1" stroke-width="8" stroke-linecap="round"/></svg>`;
  }
  if (id === "dog") {
    return `<svg viewBox="0 0 90 80" aria-hidden="true"><ellipse cx="46" cy="52" rx="28" ry="20" fill="#E0AC69"/><circle cx="44" cy="34" r="20" fill="#E0AC69"/><ellipse cx="26" cy="30" rx="8" ry="14" fill="#C68642"/><ellipse cx="62" cy="30" rx="8" ry="14" fill="#C68642"/><circle cx="37" cy="34" r="3" fill="#2B2D42"/><circle cx="51" cy="34" r="3" fill="#2B2D42"/><ellipse cx="44" cy="42" rx="6" ry="4" fill="#2B2D42"/><path d="M70 54 Q86 48 80 66" fill="none" stroke="#E0AC69" stroke-width="8" stroke-linecap="round"/></svg>`;
  }
  if (id === "bunny") {
    return `<svg viewBox="0 0 90 90" aria-hidden="true"><ellipse cx="34" cy="22" rx="8" ry="20" fill="#F7F1E5"/><ellipse cx="56" cy="22" rx="8" ry="20" fill="#F7F1E5"/><ellipse cx="34" cy="24" rx="4" ry="14" fill="#FFD6E8"/><ellipse cx="56" cy="24" rx="4" ry="14" fill="#FFD6E8"/><circle cx="45" cy="48" r="22" fill="#F7F1E5"/><circle cx="37" cy="46" r="3" fill="#2B2D42"/><circle cx="53" cy="46" r="3" fill="#2B2D42"/><ellipse cx="45" cy="54" rx="5" ry="3" fill="#FF8FB3"/><ellipse cx="45" cy="74" rx="20" ry="12" fill="#F7F1E5"/></svg>`;
  }
  if (id === "frog") {
    return `<svg viewBox="0 0 90 80" aria-hidden="true"><ellipse cx="45" cy="50" rx="30" ry="22" fill="#7BD389"/><circle cx="30" cy="30" r="12" fill="#7BD389"/><circle cx="60" cy="30" r="12" fill="#7BD389"/><circle cx="30" cy="30" r="5" fill="#fff"/><circle cx="60" cy="30" r="5" fill="#fff"/><circle cx="31" cy="31" r="2.5" fill="#2B2D42"/><circle cx="61" cy="31" r="2.5" fill="#2B2D42"/><path d="M34 54 Q45 62 56 54" fill="none" stroke="#2B2D42" stroke-width="3" stroke-linecap="round"/></svg>`;
  }
  return "";
}
