function shineEyes(lx, ly, rx, ry, size = 6.2) {
  return `
    <ellipse cx="${lx}" cy="${ly}" rx="${size}" ry="${size + 1.4}" fill="#1B1B1F"/>
    <ellipse cx="${rx}" cy="${ry}" rx="${size}" ry="${size + 1.4}" fill="#1B1B1F"/>
    <circle cx="${lx - 1.8}" cy="${ly - 2.2}" r="2.1" fill="#fff"/>
    <circle cx="${rx - 1.8}" cy="${ry - 2.2}" r="2.1" fill="#fff"/>
    <circle cx="${lx + 1.6}" cy="${ly + 1.8}" r="0.9" fill="#fff" opacity="0.75"/>
    <circle cx="${rx + 1.6}" cy="${ry + 1.8}" r="0.9" fill="#fff" opacity="0.75"/>
  `;
}

function blush(lx, ly, rx, ry) {
  return `<ellipse cx="${lx}" cy="${ly}" rx="5" ry="2.6" fill="#FF8FB3" opacity="0.55"/><ellipse cx="${rx}" cy="${ry}" rx="5" ry="2.6" fill="#FF8FB3" opacity="0.55"/>`;
}

function feet(color, y = 78) {
  return `<ellipse cx="36" cy="${y}" rx="8" ry="5" fill="${color}"/><ellipse cx="64" cy="${y}" rx="8" ry="5" fill="${color}"/>`;
}

const PET_ART = {
  cat: `
    ${feet("#F4C7A1")}
    <ellipse cx="50" cy="58" rx="26" ry="20" fill="#F6D2AE"/>
    <circle cx="50" cy="38" r="24" fill="#F8D7B4"/>
    <path d="M30 24 L34 6 L46 24 Z" fill="#F8D7B4"/><path d="M70 24 L66 6 L54 24 Z" fill="#F8D7B4"/>
    <path d="M33 22 L36 10 L44 22 Z" fill="#FFD6E8"/><path d="M67 22 L64 10 L56 22 Z" fill="#FFD6E8"/>
    ${shineEyes(41, 38, 59, 38)}
    ${blush(34, 46, 66, 46)}
    <ellipse cx="50" cy="46" rx="4" ry="2.6" fill="#FF8FB3"/>
    <path d="M46 50 Q50 54 54 50" fill="none" stroke="#2B2D42" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M74 56 Q92 42 84 70" fill="none" stroke="#F6D2AE" stroke-width="9" stroke-linecap="round"/>
  `,
  dog: `
    ${feet("#C68642")}
    <ellipse cx="50" cy="58" rx="27" ry="20" fill="#E8B87A"/>
    <circle cx="50" cy="38" r="24" fill="#F0C48A"/>
    <ellipse cx="28" cy="36" rx="10" ry="16" fill="#C68642"/>
    <ellipse cx="72" cy="36" rx="10" ry="16" fill="#C68642"/>
    ${shineEyes(41, 38, 59, 38)}
    ${blush(34, 47, 66, 47)}
    <ellipse cx="50" cy="47" rx="6" ry="4.2" fill="#2B2D42"/>
    <path d="M46 52 Q50 56 54 52" fill="none" stroke="#2B2D42" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M76 56 Q94 50 86 72" fill="none" stroke="#E8B87A" stroke-width="9" stroke-linecap="round"/>
  `,
  bunny: `
    <ellipse cx="36" cy="20" rx="8" ry="20" fill="#FFF8EE"/><ellipse cx="64" cy="20" rx="8" ry="20" fill="#FFF8EE"/>
    <ellipse cx="36" cy="22" rx="4" ry="14" fill="#FFD6E8"/><ellipse cx="64" cy="22" rx="4" ry="14" fill="#FFD6E8"/>
    ${feet("#FFF8EE")}
    <ellipse cx="50" cy="60" rx="24" ry="18" fill="#FFF8EE"/>
    <circle cx="50" cy="42" r="23" fill="#FFFDF8"/>
    ${shineEyes(41, 42, 59, 42)}
    ${blush(34, 50, 66, 50)}
    <ellipse cx="50" cy="50" rx="4.5" ry="3" fill="#FF8FB3"/>
  `,
  frog: `
    ${feet("#5FBF72", 76)}
    <ellipse cx="50" cy="56" rx="30" ry="22" fill="#7EDC8A"/>
    <circle cx="34" cy="30" r="13" fill="#7EDC8A"/><circle cx="66" cy="30" r="13" fill="#7EDC8A"/>
    ${shineEyes(34, 30, 66, 30, 6.4)}
    ${blush(32, 52, 68, 52)}
    <path d="M38 58 Q50 68 62 58" fill="none" stroke="#2B2D42" stroke-width="2.4" stroke-linecap="round"/>
  `,
  hamster: `
    ${feet("#E0AC69")}
    <ellipse cx="50" cy="58" rx="28" ry="21" fill="#F0C98A"/>
    <circle cx="50" cy="38" r="24" fill="#F6D7A4"/>
    <circle cx="30" cy="24" r="9" fill="#F0C98A"/><circle cx="70" cy="24" r="9" fill="#F0C98A"/>
    <circle cx="30" cy="24" r="4.5" fill="#FFD6E8"/><circle cx="70" cy="24" r="4.5" fill="#FFD6E8"/>
    ${shineEyes(41, 38, 59, 38)}
    ${blush(33, 47, 67, 47)}
    <ellipse cx="50" cy="46" rx="4" ry="3" fill="#C68642"/>
  `,
  bird: `
    ${feet("#FF8A4C", 76)}
    <ellipse cx="50" cy="54" rx="24" ry="22" fill="#FFD166"/>
    <circle cx="50" cy="34" r="20" fill="#FFE08A"/>
    ${shineEyes(42, 34, 58, 34, 5.6)}
    ${blush(34, 42, 66, 42)}
    <path d="M50 38 L64 42 L50 46 Z" fill="#FF8A4C"/>
    <path d="M28 50 Q14 42 22 62" fill="#FF8A4C"/><path d="M72 50 Q86 42 78 62" fill="#FF8A4C"/>
  `,
  turtle: `
    <ellipse cx="34" cy="74" rx="8" ry="5" fill="#8FCB7A"/><ellipse cx="66" cy="74" rx="8" ry="5" fill="#8FCB7A"/>
    <ellipse cx="52" cy="52" rx="30" ry="22" fill="#4CAF7A"/>
    <ellipse cx="52" cy="50" rx="20" ry="14" fill="#7EDC8A"/>
    <circle cx="24" cy="46" r="14" fill="#8FCB7A"/>
    ${shineEyes(20, 44, 30, 44, 4.4)}
    ${blush(16, 52, 32, 52)}
  `,
  penguin: `
    <ellipse cx="36" cy="80" rx="9" ry="4.5" fill="#FF8A4C"/><ellipse cx="64" cy="80" rx="9" ry="4.5" fill="#FF8A4C"/>
    <ellipse cx="50" cy="50" rx="24" ry="28" fill="#2B2D42"/>
    <ellipse cx="50" cy="56" rx="15" ry="18" fill="#FFF8EE"/>
    <circle cx="50" cy="28" r="16" fill="#2B2D42"/>
    ${shineEyes(43, 28, 57, 28, 4.8)}
    <path d="M50 32 L60 36 L50 39 Z" fill="#FF8A4C"/>
    ${blush(36, 36, 64, 36)}
  `,
  mouse: `
    ${feet("#C9C2D6")}
    <ellipse cx="50" cy="58" rx="24" ry="18" fill="#D4CEE0"/>
    <circle cx="50" cy="38" r="20" fill="#E4DEEE"/>
    <circle cx="32" cy="24" r="11" fill="#D4CEE0"/><circle cx="68" cy="24" r="11" fill="#D4CEE0"/>
    <circle cx="32" cy="24" r="6" fill="#FFD6E8"/><circle cx="68" cy="24" r="6" fill="#FFD6E8"/>
    ${shineEyes(42, 38, 58, 38, 5.4)}
    ${blush(34, 46, 66, 46)}
    <ellipse cx="50" cy="45" rx="3.2" ry="2.2" fill="#FF8FB3"/>
    <path d="M72 56 Q90 50 82 70" fill="none" stroke="#D4CEE0" stroke-width="5" stroke-linecap="round"/>
  `,
  pig: `
    ${feet("#FFB6C8")}
    <ellipse cx="50" cy="58" rx="28" ry="20" fill="#FFC2D1"/>
    <circle cx="50" cy="38" r="23" fill="#FFD0DC"/>
    <ellipse cx="30" cy="28" rx="8" ry="10" fill="#FFB6C8"/><ellipse cx="70" cy="28" rx="8" ry="10" fill="#FFB6C8"/>
    ${shineEyes(41, 36, 59, 36)}
    ${blush(33, 46, 67, 46)}
    <ellipse cx="50" cy="46" rx="9" ry="6.5" fill="#FF8FB3"/>
    <circle cx="46.5" cy="46" r="1.5" fill="#2B2D42"/><circle cx="53.5" cy="46" r="1.5" fill="#2B2D42"/>
  `,
  sheep: `
    ${feet("#E8D7C3")}
    <circle cx="34" cy="52" r="14" fill="#FFFDF8"/><circle cx="66" cy="52" r="14" fill="#FFFDF8"/>
    <circle cx="50" cy="44" r="16" fill="#FFFDF8"/><circle cx="50" cy="60" r="16" fill="#FFF8EE"/>
    <circle cx="50" cy="40" r="16" fill="#F3E2D0"/>
    ${shineEyes(43, 40, 57, 40, 5)}
    ${blush(36, 47, 64, 47)}
  `,
  duck: `
    ${feet("#FF8A4C", 76)}
    <ellipse cx="50" cy="56" rx="26" ry="18" fill="#FFE08A"/>
    <circle cx="44" cy="36" r="18" fill="#FFD166"/>
    ${shineEyes(38, 34, 50, 34, 5)}
    ${blush(32, 42, 54, 42)}
    <path d="M52 38 L70 42 L52 46 Z" fill="#FF8A4C"/>
  `,
  hedgehog: `
    ${feet("#C68642")}
    <ellipse cx="54" cy="56" rx="28" ry="20" fill="#8D5524"/>
    <path d="M28 42 L34 18 L40 42 L48 14 L54 42 L62 16 L68 42 L74 24 L76 46" fill="#6B3F24"/>
    <circle cx="36" cy="50" r="14" fill="#E8B87A"/>
    ${shineEyes(32, 48, 42, 48, 4.4)}
    ${blush(26, 56, 46, 56)}
    <ellipse cx="28" cy="54" rx="3.4" ry="2.4" fill="#2B2D42"/>
  `,
  koala: `
    ${feet("#B7B1C2")}
    <ellipse cx="50" cy="58" rx="25" ry="20" fill="#C4BED0"/>
    <circle cx="50" cy="38" r="22" fill="#D2CCDC"/>
    <circle cx="28" cy="28" r="12" fill="#D2CCDC"/><circle cx="72" cy="28" r="12" fill="#D2CCDC"/>
    <circle cx="28" cy="28" r="6" fill="#FFD6E8"/><circle cx="72" cy="28" r="6" fill="#FFD6E8"/>
    ${shineEyes(41, 38, 59, 38)}
    ${blush(34, 47, 66, 47)}
    <ellipse cx="50" cy="47" rx="6" ry="4.5" fill="#6B6F8A"/>
  `,
  otter: `
    ${feet("#A86B3C")}
    <ellipse cx="50" cy="58" rx="28" ry="18" fill="#C68642"/>
    <circle cx="44" cy="38" r="20" fill="#E0AC69"/>
    ${shineEyes(36, 36, 50, 36, 5.2)}
    ${blush(30, 45, 56, 45)}
    <ellipse cx="43" cy="45" rx="5.5" ry="3.6" fill="#2B2D42"/>
    <path d="M74 54 Q92 42 84 70" fill="none" stroke="#C68642" stroke-width="9" stroke-linecap="round"/>
  `,
  chick: `
    ${feet("#FF8A4C", 76)}
    <circle cx="50" cy="48" r="26" fill="#FFE08A"/>
    ${shineEyes(41, 46, 59, 46)}
    ${blush(34, 55, 66, 55)}
    <path d="M50 50 L62 54 L50 57 Z" fill="#FF8A4C"/>
    <path d="M50 22 L54 10 L58 22" fill="#FFD166"/>
  `,
  cow: `
    ${feet("#F7F1E5")}
    <ellipse cx="50" cy="58" rx="28" ry="20" fill="#FFFDF8"/>
    <circle cx="48" cy="38" r="22" fill="#FFFDF8"/>
    <ellipse cx="36" cy="32" rx="9" ry="7" fill="#2B2D42"/>
    <ellipse cx="62" cy="54" rx="8" ry="6" fill="#2B2D42"/>
    <path d="M30 22 L34 8 L42 22" fill="#E0AC69"/><path d="M66 22 L62 8 L54 22" fill="#E0AC69"/>
    ${shineEyes(40, 38, 56, 38)}
    ${blush(32, 47, 62, 47)}
    <ellipse cx="48" cy="47" rx="8" ry="5.5" fill="#FFD6E8"/>
  `,
  goat: `
    ${feet("#E8D7C3")}
    <ellipse cx="50" cy="58" rx="26" ry="18" fill="#F0E2D0"/>
    <circle cx="48" cy="40" r="20" fill="#F7EBDD"/>
    <path d="M32 26 L26 6 L40 24" fill="#C9A27A"/><path d="M64 26 L70 6 L56 24" fill="#C9A27A"/>
    ${shineEyes(40, 40, 56, 40)}
    ${blush(33, 48, 61, 48)}
    <ellipse cx="48" cy="48" rx="4.5" ry="3" fill="#C9A27A"/>
  `,
  fox: `
    ${feet("#FF8A4C")}
    <ellipse cx="50" cy="58" rx="26" ry="19" fill="#FF9A62"/>
    <circle cx="50" cy="38" r="23" fill="#FFB07A"/>
    <path d="M30 26 L34 6 L46 26 Z" fill="#FF9A62"/><path d="M70 26 L66 6 L54 26 Z" fill="#FF9A62"/>
    <path d="M33 24 L36 12 L44 24 Z" fill="#FFF3C9"/><path d="M67 24 L64 12 L56 24 Z" fill="#FFF3C9"/>
    ${shineEyes(41, 38, 59, 38)}
    ${blush(34, 47, 66, 47)}
    <ellipse cx="50" cy="47" rx="5" ry="3.4" fill="#2B2D42"/>
    <path d="M74 54 Q94 36 84 70" fill="none" stroke="#FF9A62" stroke-width="10" stroke-linecap="round"/>
  `,
  unicorn: `
    ${feet("#F7F1E5")}
    <ellipse cx="50" cy="58" rx="26" ry="19" fill="#FFFDF8"/>
    <circle cx="48" cy="40" r="22" fill="#fff"/>
    <path d="M48 18 L52 0 L56 18" fill="#FFD166"/>
    <path d="M30 30 Q20 16 34 14" fill="#FF8FB3"/>
    ${shineEyes(40, 40, 56, 40)}
    ${blush(32, 48, 62, 48)}
    <path d="M72 54 Q90 40 82 70" fill="none" stroke="#C9A0FF" stroke-width="8" stroke-linecap="round"/>
  `,
  dragon: `
    ${feet("#4CAF7A")}
    <ellipse cx="50" cy="58" rx="26" ry="19" fill="#7EDC8A"/>
    <circle cx="48" cy="38" r="21" fill="#95E39A"/>
    <path d="M30 24 L24 6 L40 24" fill="#4CAF7A"/><path d="M66 24 L74 6 L58 24" fill="#4CAF7A"/>
    ${shineEyes(40, 38, 56, 38)}
    ${blush(33, 47, 61, 47)}
    <path d="M30 54 Q14 42 22 64" fill="#FF8A4C"/>
    <path d="M72 54 Q90 44 82 70" fill="none" stroke="#7EDC8A" stroke-width="8" stroke-linecap="round"/>
  `,
  panda: `
    ${feet("#2B2D42")}
    <ellipse cx="50" cy="58" rx="27" ry="20" fill="#FFFDF8"/>
    <circle cx="50" cy="38" r="23" fill="#fff"/>
    <circle cx="28" cy="22" r="10" fill="#2B2D42"/><circle cx="72" cy="22" r="10" fill="#2B2D42"/>
    <ellipse cx="40" cy="38" rx="8" ry="9" fill="#2B2D42"/><ellipse cx="60" cy="38" rx="8" ry="9" fill="#2B2D42"/>
    <circle cx="40" cy="38" r="3.4" fill="#fff"/><circle cx="60" cy="38" r="3.4" fill="#fff"/>
    <circle cx="38.6" cy="36.4" r="1.3" fill="#1B1B1F"/><circle cx="58.6" cy="36.4" r="1.3" fill="#1B1B1F"/>
    ${blush(32, 48, 68, 48)}
  `,
  owl: `
    ${feet("#C68642", 76)}
    <ellipse cx="50" cy="54" rx="24" ry="24" fill="#E0AC69"/>
    <circle cx="50" cy="36" r="22" fill="#F0C48A"/>
    <circle cx="40" cy="36" r="9" fill="#FFF6D8"/><circle cx="60" cy="36" r="9" fill="#FFF6D8"/>
    ${shineEyes(40, 36, 60, 36, 4.6)}
    <path d="M50 42 L55 50 L45 50 Z" fill="#FF8A4C"/>
    <path d="M32 20 L36 6 L44 22" fill="#C68642"/><path d="M68 20 L64 6 L56 22" fill="#C68642"/>
  `,
  axolotl: `
    ${feet("#FF8FB3")}
    <ellipse cx="50" cy="56" rx="26" ry="18" fill="#FFB6C8"/>
    <circle cx="50" cy="38" r="20" fill="#FFC6D4"/>
    <path d="M30 30 Q14 16 26 40" fill="#FF6B9D"/><path d="M70 30 Q86 16 74 40" fill="#FF6B9D"/>
    ${shineEyes(42, 38, 58, 38, 5.4)}
    ${blush(34, 46, 66, 46)}
    <path d="M42 48 Q50 54 58 48" fill="none" stroke="#2B2D42" stroke-width="2" stroke-linecap="round"/>
  `,
  deer: `
    ${feet("#C68642")}
    <ellipse cx="50" cy="58" rx="26" ry="18" fill="#E0AC69"/>
    <circle cx="48" cy="40" r="20" fill="#F0C48A"/>
    <path d="M32 24 L24 6 L36 18 M32 24 L40 8" stroke="#8D5524" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M64 24 L72 6 L60 18 M64 24 L56 8" stroke="#8D5524" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    ${shineEyes(40, 40, 56, 40)}
    ${blush(33, 48, 61, 48)}
    <ellipse cx="48" cy="48" rx="4.2" ry="3" fill="#2B2D42"/>
  `,
  redpanda: `
    ${feet("#C45C26")}
    <ellipse cx="50" cy="58" rx="26" ry="19" fill="#E07A3D"/>
    <circle cx="48" cy="38" r="21" fill="#F08A4B"/>
    <path d="M30 26 L34 8 L44 26" fill="#C45C26"/><path d="M66 26 L62 8 L52 26" fill="#C45C26"/>
    ${shineEyes(40, 38, 56, 38)}
    ${blush(33, 47, 61, 47)}
    <ellipse cx="48" cy="47" rx="5.5" ry="3.6" fill="#FFF8EE"/>
    <path d="M72 54 Q92 38 82 70" fill="none" stroke="#E07A3D" stroke-width="9" stroke-linecap="round"/>
  `,
  phoenix: `
    ${feet("#FF6B3D", 76)}
    <ellipse cx="50" cy="54" rx="22" ry="20" fill="#FF7A4A"/>
    <circle cx="50" cy="34" r="18" fill="#FF9A62"/>
    <path d="M50 16 L54 0 L58 16" fill="#FFD166"/>
    ${shineEyes(43, 34, 57, 34, 5)}
    ${blush(36, 42, 64, 42)}
    <path d="M26 50 Q8 34 20 66" fill="#FFD166"/><path d="M74 50 Q92 34 80 66" fill="#FFD166"/>
  `,
  wolf: `
    ${feet("#8A8FA8")}
    <ellipse cx="50" cy="58" rx="26" ry="19" fill="#9AA0B8"/>
    <circle cx="48" cy="38" r="21" fill="#B4BAD0"/>
    <path d="M30 26 L32 6 L44 26" fill="#9AA0B8"/><path d="M66 26 L64 6 L52 26" fill="#9AA0B8"/>
    ${shineEyes(40, 38, 56, 38)}
    ${blush(33, 47, 61, 47)}
    <ellipse cx="48" cy="47" rx="5" ry="3.4" fill="#2B2D42"/>
    <path d="M72 54 Q90 42 82 70" fill="none" stroke="#9AA0B8" stroke-width="8" stroke-linecap="round"/>
  `,
  "golden-unicorn": `
    ${feet("#FFD166")}
    <ellipse cx="50" cy="58" rx="26" ry="19" fill="#FFD166"/>
    <circle cx="48" cy="40" r="22" fill="#FFE08A"/>
    <path d="M48 18 L52 0 L56 18" fill="#FFF3C9"/>
    <path d="M30 30 Q18 14 34 12" fill="#FF8A4C"/>
    ${shineEyes(40, 40, 56, 40)}
    ${blush(32, 48, 62, 48)}
    <path d="M72 54 Q92 38 82 70" fill="none" stroke="#FFD166" stroke-width="8" stroke-linecap="round"/>
    <circle cx="78" cy="16" r="3.4" fill="#FFF3C9"/>
  `,
  "party-penguin": `
    <ellipse cx="36" cy="80" rx="9" ry="4.5" fill="#FFE600"/><ellipse cx="64" cy="80" rx="9" ry="4.5" fill="#FF4DFF"/>
    <ellipse cx="50" cy="50" rx="24" ry="28" fill="#7CFF6B"/>
    <ellipse cx="50" cy="56" rx="15" ry="18" fill="#FF4DFF"/>
    <circle cx="50" cy="28" r="16" fill="#3DFFF3"/>
    ${shineEyes(43, 28, 57, 28, 4.8)}
    <path d="M50 32 L60 36 L50 39 Z" fill="#FFE600"/>
    <path d="M32 12 L50 2 L68 12" fill="#FF4DFF"/>
    ${blush(36, 36, 64, 36)}
  `,
  "diamond-bear": `
    ${feet("#B9F3FF")}
    <ellipse cx="50" cy="58" rx="27" ry="20" fill="#C9F6FF"/>
    <circle cx="50" cy="38" r="23" fill="#E8FBFF"/>
    <circle cx="30" cy="22" r="10" fill="#C9F6FF"/><circle cx="70" cy="22" r="10" fill="#C9F6FF"/>
    ${shineEyes(41, 38, 59, 38)}
    ${blush(34, 47, 66, 47)}
    <ellipse cx="50" cy="47" rx="5.5" ry="3.6" fill="#7ED0FF"/>
    <path d="M50 16 L58 28 L50 36 L42 28 Z" fill="#fff"/>
  `,
  "grape-turtle": `
    <ellipse cx="34" cy="74" rx="8" ry="5" fill="#8FCB7A"/><ellipse cx="66" cy="74" rx="8" ry="5" fill="#8FCB7A"/>
    <ellipse cx="54" cy="52" rx="30" ry="22" fill="#5B2A86"/>
    <circle cx="42" cy="42" r="4.4" fill="#9B5DE5"/><circle cx="52" cy="40" r="4.4" fill="#C9A0FF"/>
    <circle cx="62" cy="42" r="4.4" fill="#9B5DE5"/><circle cx="70" cy="46" r="4" fill="#7B3FA0"/>
    <circle cx="40" cy="52" r="4.4" fill="#C9A0FF"/><circle cx="50" cy="50" r="4.4" fill="#9B5DE5"/>
    <circle cx="60" cy="50" r="4.4" fill="#C9A0FF"/><circle cx="68" cy="54" r="4" fill="#9B5DE5"/>
    <circle cx="46" cy="60" r="4.2" fill="#7B3FA0"/><circle cx="56" cy="60" r="4.2" fill="#9B5DE5"/>
    <circle cx="64" cy="60" r="4" fill="#C9A0FF"/><circle cx="54" cy="67" r="3.6" fill="#9B5DE5"/>
    <circle cx="24" cy="46" r="14" fill="#8FCB7A"/>
    ${shineEyes(20, 44, 30, 44, 4.4)}
    ${blush(16, 52, 32, 52)}
  `,
};

export function petSVG(id) {
  const art = PET_ART[id];
  if (!art) return "";
  return `<svg viewBox="0 0 100 92" aria-hidden="true"><ellipse cx="50" cy="86" rx="22" ry="4" fill="rgba(43,45,66,0.12)"/>${art}</svg>`;
}

export function eggSVG(type) {
  if (type === "rare") {
    return `<svg viewBox="0 0 90 80" aria-hidden="true"><ellipse cx="45" cy="46" rx="24" ry="30" fill="#C9A0FF"/><ellipse cx="45" cy="46" rx="15" ry="21" fill="#E8D7FF"/><ellipse cx="36" cy="32" rx="6" ry="9" fill="#fff" opacity="0.55"/><circle cx="52" cy="54" r="3" fill="#9B5DE5"/><path d="M45 10 L49 20 L45 17 L41 20 Z" fill="#FFD166"/></svg>`;
  }
  if (type === "newyear") {
    return `<svg viewBox="0 0 90 80" aria-hidden="true"><ellipse cx="45" cy="46" rx="24" ry="30" fill="#FFD166"/><ellipse cx="45" cy="46" rx="15" ry="21" fill="#FFF3C9"/><ellipse cx="36" cy="32" rx="6" ry="9" fill="#fff" opacity="0.55"/><path d="M28 50 H62" stroke="#FF8A4C" stroke-width="3"/><path d="M45 8 L48 16 L56 16 L50 21 L52 29 L45 24 L38 29 L40 21 L34 16 L42 16 Z" fill="#FF6B9D"/></svg>`;
  }
  return `<svg viewBox="0 0 90 80" aria-hidden="true"><ellipse cx="45" cy="46" rx="24" ry="30" fill="#FFF8EE"/><ellipse cx="45" cy="46" rx="15" ry="21" fill="#fff"/><ellipse cx="36" cy="32" rx="6" ry="9" fill="#fff" opacity="0.7"/><circle cx="38" cy="40" r="3.2" fill="#FFD6E8"/><circle cx="54" cy="54" r="2.8" fill="#FFE08A"/></svg>`;
}
