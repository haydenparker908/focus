function hairBack(style, color) {
  if (style === "long" || style === "wavy" || style === "wolf") {
    return `<path d="M42 108 C32 176, 52 214, 76 222 L144 222 C168 214, 188 176, 178 108 C164 70, 56 70, 42 108Z" fill="${color}"/>`;
  }
  if (style === "bob" || style === "bangs" || style === "halfup") {
    return `<path d="M46 112 C40 160, 56 184, 78 188 L142 188 C164 184, 180 160, 174 112 C158 78, 62 78, 46 112Z" fill="${color}"/>`;
  }
  if (style === "curly" || style === "afro") {
    return `
      <circle cx="52" cy="100" r="28" fill="${color}"/>
      <circle cx="168" cy="100" r="28" fill="${color}"/>
      <circle cx="58" cy="138" r="24" fill="${color}"/>
      <circle cx="162" cy="138" r="24" fill="${color}"/>
      <circle cx="110" cy="168" r="22" fill="${color}"/>
    `;
  }
  if (style === "puffs" || style === "spacebuns") {
    const y = style === "spacebuns" ? 52 : 74;
    return `
      <circle cx="44" cy="${y}" r="30" fill="${color}"/>
      <circle cx="176" cy="${y}" r="30" fill="${color}"/>
    `;
  }
  if (style === "ponytail" || style === "sidepony") {
    const side = style === "sidepony" ? 168 : 150;
    return `<path d="M${side} 88 C206 100, 210 158, 176 186 C186 146, 176 112, ${side} 100Z" fill="${color}"/>`;
  }
  if (style === "twintails" || style === "braids") {
    return `
      <path d="M48 100 C18 120, 16 176, 42 196 C36 156, 42 124, 58 108Z" fill="${color}"/>
      <path d="M172 100 C202 120, 204 176, 178 196 C184 156, 178 124, 162 108Z" fill="${color}"/>
    `;
  }
  if (style === "locs") {
    return `
      <rect x="48" y="108" width="14" height="78" rx="7" fill="${color}"/>
      <rect x="70" y="112" width="14" height="86" rx="7" fill="${color}"/>
      <rect x="136" y="112" width="14" height="86" rx="7" fill="${color}"/>
      <rect x="158" y="108" width="14" height="78" rx="7" fill="${color}"/>
    `;
  }
  return "";
}

function hairHelmet(style, color) {
  if (style === "afro") {
    return `<circle cx="110" cy="96" r="72" fill="${color}"/>`;
  }
  if (style === "mohawk") {
    return `
      <ellipse cx="110" cy="100" rx="62" ry="58" fill="${color}"/>
      <path d="M92 78 C96 18, 124 18, 128 78 Z" fill="${color}"/>
    `;
  }
  if (style === "buzz") {
    return `<ellipse cx="110" cy="100" rx="60" ry="58" fill="${color}"/>`;
  }
  return `<ellipse cx="110" cy="96" rx="66" ry="64" fill="${color}"/>`;
}

function hairFront(style, color) {
  const bangs = `<path d="M64 86 C78 72, 142 72, 156 86 C150 102, 132 108, 110 106 C88 108, 70 102, 64 86Z" fill="${color}"/>`;
  const sideBangs = `<path d="M62 84 C70 70, 96 68, 108 86 C96 100, 74 102, 62 92Z" fill="${color}"/>`;
  if (style === "short" || style === "pixie" || style === "buzz") {
    return `<path d="M66 84 C82 74, 138 74, 154 84 C146 96, 128 98, 110 96 C92 98, 74 96, 66 84Z" fill="${color}"/>`;
  }
  if (style === "bun" || style === "halfup") {
    return `<circle cx="110" cy="34" r="22" fill="${color}"/>${bangs}`;
  }
  if (style === "mohawk") {
    return `<path d="M96 86 C100 70, 120 70, 124 86 C120 96, 100 96, 96 86Z" fill="${color}"/>`;
  }
  if (style === "sidepony") {
    return `${sideBangs}`;
  }
  if (style === "wavy" || style === "wolf") {
    return `<path d="M62 88 C74 70, 96 78, 110 72 C124 78, 146 70, 158 88 C148 104, 130 108, 110 104 C90 108, 72 104, 62 88Z" fill="${color}"/>`;
  }
  return bangs;
}

function accessory(kind) {
  if (kind === "glasses") {
    return `
      <circle cx="88" cy="118" r="15" fill="none" stroke="#2B2D42" stroke-width="4"/>
      <circle cx="132" cy="118" r="15" fill="none" stroke="#2B2D42" stroke-width="4"/>
      <path d="M103 118 H117" stroke="#2B2D42" stroke-width="4"/>
    `;
  }
  if (kind === "bow") {
    return `
      <ellipse cx="148" cy="58" rx="18" ry="13" fill="#FF5D8F" transform="rotate(-28 148 58)"/>
      <ellipse cx="176" cy="58" rx="18" ry="13" fill="#FF8FB3" transform="rotate(28 176 58)"/>
      <circle cx="162" cy="60" r="8" fill="#FFD166"/>
      <path d="M156 66 L148 86 L160 70 Z" fill="#FF5D8F"/>
      <path d="M168 66 L178 86 L164 70 Z" fill="#FF8FB3"/>
    `;
  }
  if (kind === "headphones") {
    return `
      <path d="M58 118 C58 48, 162 48, 162 118" fill="none" stroke="#FF6B9D" stroke-width="10" stroke-linecap="round"/>
      <rect x="42" y="108" width="22" height="32" rx="10" fill="#FF8FB3"/>
      <rect x="156" y="108" width="22" height="32" rx="10" fill="#FF8FB3"/>
    `;
  }
  if (kind === "hat") {
    return `
      <ellipse cx="110" cy="58" rx="64" ry="12" fill="#FF8A4C"/>
      <path d="M68 58 C72 18, 148 18, 152 58 Z" fill="#FFB703"/>
    `;
  }
  return "";
}

function clothes(look, sitting, bodyY) {
  const skin = look.skin;
  const top = look.dress ? look.topColor : look.topColor;
  const bottom = look.bottomColor;
  const dress = look.dress;

  if (dress === "sundress" || dress === "party") {
    const color = dress === "party" ? "#9B5DE5" : look.topColor;
    return `
      <path d="M78 ${bodyY} H142 L158 ${sitting ? 206 : 214} H62 Z" fill="${color}"/>
      <rect x="78" y="${bodyY}" width="64" height="36" rx="16" fill="${color}"/>
    `;
  }

  let torso = `<rect x="74" y="${bodyY}" width="72" height="58" rx="26" fill="${look.topColor}"/>`;
  if (look.top === "tee" || look.top === "heart-tee") {
    torso = `
      <rect x="70" y="${bodyY}" width="80" height="56" rx="18" fill="${look.topColor}"/>
      <rect x="52" y="${bodyY + 6}" width="22" height="28" rx="10" fill="${look.topColor}"/>
      <rect x="146" y="${bodyY + 6}" width="22" height="28" rx="10" fill="${look.topColor}"/>
      ${look.top === "heart-tee" ? `<path d="M110 ${bodyY + 28} C110 ${bodyY + 20}, 98 ${bodyY + 20}, 98 ${bodyY + 28} C98 ${bodyY + 36}, 110 ${bodyY + 42}, 110 ${bodyY + 42} C110 ${bodyY + 42}, 122 ${bodyY + 36}, 122 ${bodyY + 28} C122 ${bodyY + 20}, 110 ${bodyY + 20}, 110 ${bodyY + 28}Z" fill="#fff"/>` : ""}
    `;
  }
  if (look.top === "hoodie") {
    torso = `
      <path d="M78 ${bodyY - 8} C78 ${bodyY - 28}, 142 ${bodyY - 28}, 142 ${bodyY - 8}" fill="${look.topColor}"/>
      <rect x="70" y="${bodyY}" width="80" height="60" rx="20" fill="${look.topColor}"/>
      <rect x="96" y="${bodyY + 28}" width="28" height="18" rx="8" fill="rgba(255,255,255,0.28)"/>
    `;
  }
  if (look.top === "sweater") {
    torso = `
      <rect x="68" y="${bodyY}" width="84" height="60" rx="18" fill="${look.topColor}"/>
      <path d="M78 ${bodyY + 16} H142 M78 ${bodyY + 28} H142 M78 ${bodyY + 40} H142" stroke="rgba(255,255,255,0.35)" stroke-width="3"/>
    `;
  }

  let legs;
  if (look.bottom === "skirt" || look.bottom === "pleated") {
    legs = sitting
      ? `<path d="M72 196 H148 L156 220 H64 Z" fill="${bottom}"/>`
      : `<path d="M74 204 H146 L160 248 H60 Z" fill="${bottom}"/>
         ${look.bottom === "pleated" ? `<path d="M86 210 V244 M110 210 V248 M134 210 V244" stroke="rgba(43,45,66,0.18)" stroke-width="3"/>` : ""}`;
  } else if (look.bottom === "shorts") {
    legs = sitting
      ? `<rect x="74" y="196" width="30" height="18" rx="8" fill="${bottom}"/><rect x="116" y="196" width="30" height="18" rx="8" fill="${bottom}"/>`
      : `<rect x="84" y="208" width="22" height="28" rx="10" fill="${bottom}"/><rect x="114" y="208" width="22" height="28" rx="10" fill="${bottom}"/>`;
  } else {
    legs = sitting
      ? `<rect x="72" y="196" width="32" height="20" rx="9" fill="${bottom}"/><rect x="116" y="196" width="32" height="20" rx="9" fill="${bottom}"/>`
      : `<rect x="84" y="208" width="22" height="50" rx="10" fill="${bottom}"/><rect x="114" y="208" width="22" height="50" rx="10" fill="${bottom}"/>`;
  }

  const feet = sitting
    ? `<ellipse cx="80" cy="218" rx="15" ry="8" fill="${skin}"/><ellipse cx="140" cy="218" rx="15" ry="8" fill="${skin}"/>`
    : look.bottom === "skirt" || look.bottom === "pleated"
      ? `<ellipse cx="96" cy="262" rx="15" ry="8" fill="${skin}"/><ellipse cx="124" cy="262" rx="15" ry="8" fill="${skin}"/>`
      : `<ellipse cx="95" cy="262" rx="15" ry="8" fill="${skin}"/><ellipse cx="125" cy="262" rx="15" ry="8" fill="${skin}"/>`;

  return `${legs}${feet}${torso}`;
}

export function characterSVG(look, pose = "stand") {
  const sitting = pose === "sit" || pose === "study";
  const studying = pose === "study";
  const bodyY = sitting ? 148 : 154;
  const viewBox = sitting ? "0 0 220 236" : "0 0 220 286";
  const girl = look.gender === "girl";

  const arms = studying
    ? `
      <rect x="54" y="${bodyY + 10}" width="18" height="42" rx="9" fill="${look.topColor}" transform="rotate(26 63 ${bodyY + 10})"/>
      <rect x="148" y="${bodyY + 10}" width="18" height="42" rx="9" fill="${look.topColor}" transform="rotate(-26 157 ${bodyY + 10})"/>
    `
    : `
      <rect x="50" y="${bodyY + 8}" width="18" height="50" rx="9" fill="${look.topColor}"/>
      <rect x="152" y="${bodyY + 8}" width="18" height="50" rx="9" fill="${look.topColor}"/>
      <circle cx="59" cy="${bodyY + 60}" r="11" fill="${look.skin}"/>
      <circle cx="161" cy="${bodyY + 60}" r="11" fill="${look.skin}"/>
    `;

  return `
    <svg class="character-svg pose-${pose}" viewBox="${viewBox}" aria-hidden="true">
      <ellipse cx="110" cy="${sitting ? 226 : 274}" rx="48" ry="8" fill="rgba(43,45,66,0.12)"/>
      ${hairBack(look.hair, look.hairColor)}
      ${clothes(look, sitting, bodyY)}
      ${arms}
      ${hairHelmet(look.hair, look.hairColor)}
      <ellipse cx="52" cy="120" rx="11" ry="15" fill="${look.skin}"/>
      <ellipse cx="168" cy="120" rx="11" ry="15" fill="${look.skin}"/>
      <ellipse cx="110" cy="122" rx="50" ry="44" fill="${look.skin}"/>
      <ellipse cx="76" cy="128" rx="11" ry="7" fill="#FF9AA2" opacity="0.75"/>
      <ellipse cx="144" cy="128" rx="11" ry="7" fill="#FF9AA2" opacity="0.75"/>
      <ellipse cx="90" cy="118" rx="8" ry="10" fill="#2B2D42"/>
      <ellipse cx="130" cy="118" rx="8" ry="10" fill="#2B2D42"/>
      <circle cx="93" cy="115" r="2.6" fill="#fff"/>
      <circle cx="133" cy="115" r="2.6" fill="#fff"/>
      ${girl ? `<path d="M80 110 Q90 104 100 110" fill="none" stroke="#2B2D42" stroke-width="2.4" stroke-linecap="round"/><path d="M120 110 Q130 104 140 110" fill="none" stroke="#2B2D42" stroke-width="2.4" stroke-linecap="round"/>` : ""}
      <path d="M98 138 Q110 148 122 138" fill="none" stroke="#2B2D42" stroke-width="3.5" stroke-linecap="round"/>
      ${hairFront(look.hair, look.hairColor)}
      ${accessory(look.accessory)}
      ${
        studying
          ? `<rect x="86" y="196" width="48" height="10" rx="4" fill="#FFF6D8"/><rect x="128" y="186" width="6" height="22" rx="2" fill="#FF8A4C"/>`
          : ""
      }
    </svg>
  `;
}
