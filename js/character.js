const OUT = "#3A2418";
const SW = 4;

function outlined(shape) {
  return shape
    .replace("<path ", `<path stroke="${OUT}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round" `)
    .replace("<ellipse ", `<ellipse stroke="${OUT}" stroke-width="${SW}" `)
    .replace("<circle ", `<circle stroke="${OUT}" stroke-width="${SW}" `)
    .replace("<rect ", `<rect stroke="${OUT}" stroke-width="${SW}" `);
}

function hairBack(style, color, sitting) {
  const longEnd = sitting ? 228 : 248;
  const waveEnd = sitting ? 220 : 238;
  if (style === "long") {
    return outlined(
      `<path d="M34 96 C16 138, 18 196, 46 ${longEnd} C62 ${longEnd - 18}, 70 176, 74 148 C78 188, 92 ${longEnd + 4}, 110 ${longEnd - 8} C128 ${longEnd + 4}, 142 188, 146 148 C150 176, 158 ${longEnd - 18}, 174 ${longEnd} C202 196, 204 138, 186 96 C170 48, 50 48, 34 96Z" fill="${color}"/>`
    );
  }
  if (style === "wavy" || style === "wolf") {
    return outlined(
      `<path d="M36 98 C18 140, 22 188, 52 ${waveEnd} C68 ${waveEnd - 16}, 78 176, 82 150 C90 186, 100 ${waveEnd + 6}, 110 ${waveEnd - 6} C120 ${waveEnd + 6}, 130 186, 138 150 C142 176, 152 ${waveEnd - 16}, 168 ${waveEnd} C198 188, 202 140, 184 98 C168 50, 52 50, 36 98Z" fill="${color}"/>`
    );
  }
  if (style === "layered") {
    return outlined(
      `<path d="M38 100 C24 142, 30 186, 58 214 C74 196, 80 168, 84 146 C90 176, 100 214, 110 206 C120 214, 130 176, 136 146 C140 168, 146 196, 162 214 C190 186, 196 142, 182 100 C166 54, 54 54, 38 100Z" fill="${color}"/>`
    );
  }
  if (style === "bob" || style === "bangs" || style === "halfup") {
    return outlined(
      `<path d="M40 104 C28 142, 36 176, 62 188 C78 176, 84 154, 86 136 C90 160, 100 188, 110 184 C120 188, 130 160, 134 136 C136 154, 142 176, 158 188 C184 176, 192 142, 180 104 C164 62, 56 62, 40 104Z" fill="${color}"/>`
    );
  }
  if (style === "shoulder" || style === "curtain") {
    return outlined(
      `<path d="M38 102 C24 144, 30 184, 56 206 C74 190, 80 162, 84 140 C88 168, 98 206, 110 200 C122 206, 132 168, 136 140 C140 162, 146 190, 164 206 C190 184, 196 144, 182 102 C166 58, 54 58, 38 102Z" fill="${color}"/>`
    );
  }
  if (style === "curly" || style === "afro") {
    return `
      ${outlined(`<circle cx="46" cy="100" r="34" fill="${color}"/>`)}
      ${outlined(`<circle cx="174" cy="100" r="34" fill="${color}"/>`)}
      ${outlined(`<circle cx="52" cy="140" r="30" fill="${color}"/>`)}
      ${outlined(`<circle cx="168" cy="140" r="30" fill="${color}"/>`)}
      ${outlined(`<circle cx="110" cy="168" r="28" fill="${color}"/>`)}
    `;
  }
  if (style === "puffs" || style === "spacebuns") {
    const y = style === "spacebuns" ? 42 : 64;
    return `
      ${outlined(`<circle cx="38" cy="${y}" r="36" fill="${color}"/>`)}
      ${outlined(`<circle cx="182" cy="${y}" r="36" fill="${color}"/>`)}
    `;
  }
  if (style === "ponytail" || style === "sidepony") {
    const x = style === "sidepony" ? 168 : 150;
    const end = sitting ? 200 : 224;
    return outlined(
      `<path d="M${x} 78 C214 96, 222 150, 188 ${end} C176 ${end - 28}, 186 150, 196 118 C186 96, 172 86, ${x} 86Z" fill="${color}"/>`
    );
  }
  if (style === "twintails" || style === "braids" || style === "pigtails") {
    const end = style === "pigtails" ? (sitting ? 210 : 230) : 196;
    return `
      ${outlined(`<path d="M48 102 C12 118, 6 ${end - 20}, 32 ${end} C42 ${end - 24}, 40 150, 46 124 C50 112, 54 106, 62 104Z" fill="${color}"/>`)}
      ${outlined(`<path d="M172 102 C208 118, 214 ${end - 20}, 188 ${end} C178 ${end - 24}, 180 150, 174 124 C170 112, 166 106, 158 104Z" fill="${color}"/>`)}
      ${
        style === "pigtails"
          ? `${outlined(`<circle cx="50" cy="108" r="10" fill="#FF6B9D"/>`)}${outlined(`<circle cx="170" cy="108" r="10" fill="#FF6B9D"/>`)}`
          : ""
      }
    `;
  }
  if (style === "locs") {
    return `
      ${outlined(`<rect x="42" y="104" width="18" height="88" rx="9" fill="${color}"/>`)}
      ${outlined(`<rect x="64" y="110" width="18" height="96" rx="9" fill="${color}"/>`)}
      ${outlined(`<rect x="138" y="110" width="18" height="96" rx="9" fill="${color}"/>`)}
      ${outlined(`<rect x="160" y="104" width="18" height="88" rx="9" fill="${color}"/>`)}
    `;
  }
  return "";
}

function hairHelmet(style, color) {
  if (style === "afro") {
    return outlined(`<circle cx="110" cy="90" r="78" fill="${color}"/>`);
  }
  if (style === "mohawk") {
    return `
      ${outlined(`<ellipse cx="110" cy="96" rx="62" ry="58" fill="${color}"/>`)}
      ${outlined(`<path d="M90 78 C92 8, 128 8, 130 78 C124 70, 96 70, 90 78Z" fill="${color}"/>`)}
    `;
  }
  if (style === "buzz") {
    return outlined(`<ellipse cx="110" cy="98" rx="58" ry="54" fill="${color}"/>`);
  }
  if (style === "short" || style === "pixie") {
    return outlined(`<ellipse cx="110" cy="94" rx="66" ry="62" fill="${color}"/>`);
  }
  return outlined(`<ellipse cx="110" cy="92" rx="70" ry="66" fill="${color}"/>`);
}

function hairFront(style, color) {
  if (style === "bangs") {
    return outlined(
      `<path d="M66 78 C80 64, 140 64, 154 78 C150 96, 134 104, 110 102 C86 104, 70 96, 66 78Z" fill="${color}"/>`
    );
  }
  if (style === "bun" || style === "halfup") {
    return outlined(`<circle cx="110" cy="24" r="26" fill="${color}"/>`);
  }
  if (style === "curtain") {
    return `
      ${outlined(`<path d="M68 80 C78 66, 98 70, 108 92 C96 100, 74 98, 68 86Z" fill="${color}"/>`)}
      ${outlined(`<path d="M152 80 C142 66, 122 70, 112 92 C124 100, 146 98, 152 86Z" fill="${color}"/>`)}
    `;
  }
  return "";
}

function accessory(kind) {
  if (kind === "glasses") {
    return `
      <circle cx="88" cy="116" r="16" fill="none" stroke="${OUT}" stroke-width="3.6"/>
      <circle cx="132" cy="116" r="16" fill="none" stroke="${OUT}" stroke-width="3.6"/>
      <path d="M104 116 H116" stroke="${OUT}" stroke-width="3.6"/>
    `;
  }
  if (kind === "bow") {
    return `
      <g transform="translate(148 34)">
        <path d="M0 14 C-12 -16, -46 -14, -40 16 C-36 36, -14 34, 0 20 Z" fill="#FF5D8F" stroke="${OUT}" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M0 14 C12 -16, 46 -14, 40 16 C36 36, 14 34, 0 20 Z" fill="#FF8FB3" stroke="${OUT}" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M-7 24 L-22 54 L-1 28 Z" fill="#FF5D8F" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M7 24 L22 54 L1 28 Z" fill="#FF8FB3" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="0" cy="18" r="10" fill="#FFD166" stroke="${OUT}" stroke-width="3.2"/>
      </g>
    `;
  }
  if (kind === "headphones") {
    return `
      <path d="M50 116 C50 36, 170 36, 170 116" fill="none" stroke="#FF6B9D" stroke-width="11" stroke-linecap="round"/>
      <rect x="34" y="102" width="26" height="38" rx="13" fill="#FF8FB3" stroke="${OUT}" stroke-width="3.2"/>
      <rect x="160" y="102" width="26" height="38" rx="13" fill="#FF8FB3" stroke="${OUT}" stroke-width="3.2"/>
    `;
  }
  if (kind === "hat") {
    return `
      <ellipse cx="110" cy="50" rx="70" ry="13" fill="#FF8A4C" stroke="${OUT}" stroke-width="3.2"/>
      <path d="M62 50 C66 8, 154 8, 158 50 Z" fill="#FFB703" stroke="${OUT}" stroke-width="3.2"/>
    `;
  }
  return "";
}

function clothes(look, sitting, bodyY) {
  const skin = look.skin;
  const bottom = look.bottomColor;
  const dress = look.dress;
  const shoe = "#3A2418";

  if (dress === "sundress" || dress === "party") {
    const color = dress === "party" ? "#9B5DE5" : look.topColor;
    return `
      ${outlined(`<path d="M76 ${bodyY} H144 L162 ${sitting ? 208 : 220} H58 Z" fill="${color}"/>`)}
      ${outlined(`<path d="M78 ${bodyY} H142 C142 ${bodyY + 28}, 78 ${bodyY + 28}, 78 ${bodyY}Z" fill="${color}"/>`)}
    `;
  }

  let torso = outlined(
    `<path d="M74 ${bodyY + 4} C74 ${bodyY - 6}, 146 ${bodyY - 6}, 146 ${bodyY + 4} L150 ${bodyY + 52} C150 ${bodyY + 62}, 70 ${bodyY + 62}, 70 ${bodyY + 52} Z" fill="${look.topColor}"/>`
  );
  if (look.top === "tee" || look.top === "heart-tee") {
    torso = `
      ${outlined(`<path d="M70 ${bodyY + 2} H150 L154 ${bodyY + 54} H66 Z" fill="${look.topColor}"/>`)}
      ${outlined(`<path d="M70 ${bodyY + 6} C52 ${bodyY + 8}, 48 ${bodyY + 28}, 62 ${bodyY + 32} L70 ${bodyY + 24} Z" fill="${look.topColor}"/>`)}
      ${outlined(`<path d="M150 ${bodyY + 6} C168 ${bodyY + 8}, 172 ${bodyY + 28}, 158 ${bodyY + 32} L150 ${bodyY + 24} Z" fill="${look.topColor}"/>`)}
      ${look.top === "heart-tee" ? `<path d="M110 ${bodyY + 28} C110 ${bodyY + 20}, 98 ${bodyY + 20}, 98 ${bodyY + 28} C98 ${bodyY + 36}, 110 ${bodyY + 42}, 110 ${bodyY + 42} C110 ${bodyY + 42}, 122 ${bodyY + 36}, 122 ${bodyY + 28} C122 ${bodyY + 20}, 110 ${bodyY + 20}, 110 ${bodyY + 28}Z" fill="#fff"/>` : ""}
    `;
  }
  if (look.top === "hoodie") {
    torso = `
      ${outlined(`<path d="M78 ${bodyY - 2} C78 ${bodyY - 28}, 142 ${bodyY - 28}, 142 ${bodyY - 2}" fill="${look.topColor}"/>`)}
      ${outlined(`<rect x="68" y="${bodyY}" width="84" height="58" rx="18" fill="${look.topColor}"/>`)}
      <rect x="96" y="${bodyY + 28}" width="28" height="16" rx="8" fill="rgba(255,255,255,0.28)"/>
    `;
  }
  if (look.top === "sweater") {
    torso = `
      ${outlined(`<rect x="66" y="${bodyY}" width="88" height="58" rx="16" fill="${look.topColor}"/>`)}
      <path d="M80 ${bodyY + 16} H140 M80 ${bodyY + 28} H140 M80 ${bodyY + 40} H140" stroke="rgba(255,255,255,0.35)" stroke-width="3"/>
    `;
  }

  let legs;
  if (look.bottom === "skirt" || look.bottom === "pleated") {
    legs = sitting
      ? outlined(`<path d="M70 196 H150 L160 222 H60 Z" fill="${bottom}"/>`)
      : `${outlined(`<path d="M72 206 H148 L164 248 H56 Z" fill="${bottom}"/>`)}
         ${look.bottom === "pleated" ? `<path d="M88 212 V242 M110 212 V246 M132 212 V242" stroke="${OUT}" stroke-width="2.2"/>` : ""}`;
  } else if (look.bottom === "shorts") {
    legs = sitting
      ? `${outlined(`<rect x="74" y="196" width="30" height="18" rx="8" fill="${bottom}"/>`)}${outlined(`<rect x="116" y="196" width="30" height="18" rx="8" fill="${bottom}"/>`)}`
      : `${outlined(`<rect x="82" y="208" width="24" height="28" rx="10" fill="${bottom}"/>`)}${outlined(`<rect x="114" y="208" width="24" height="28" rx="10" fill="${bottom}"/>`)}`;
  } else {
    legs = sitting
      ? `${outlined(`<rect x="72" y="196" width="32" height="20" rx="9" fill="${bottom}"/>`)}${outlined(`<rect x="116" y="196" width="32" height="20" rx="9" fill="${bottom}"/>`)}`
      : `${outlined(`<rect x="82" y="208" width="24" height="42" rx="10" fill="${bottom}"/>`)}${outlined(`<rect x="114" y="208" width="24" height="42" rx="10" fill="${bottom}"/>`)}`;
  }

  const feet = sitting
    ? `${outlined(`<ellipse cx="82" cy="220" rx="16" ry="9" fill="${shoe}"/>`)}${outlined(`<ellipse cx="138" cy="220" rx="16" ry="9" fill="${shoe}"/>`)}`
    : `${outlined(`<ellipse cx="94" cy="258" rx="16" ry="9" fill="${shoe}"/>`)}${outlined(`<ellipse cx="126" cy="258" rx="16" ry="9" fill="${shoe}"/>`)}`;

  return `${legs}${feet}${torso}`;
}

export function characterSVG(look, pose = "stand") {
  const sitting = pose === "sit" || pose === "study";
  const studying = pose === "study";
  const bodyY = sitting ? 150 : 156;
  const viewBox = sitting ? "-16 -22 252 280" : "-16 -22 252 312";
  const girl = look.gender === "girl";
  const sleeve = look.top === "tee" || look.top === "heart-tee" || look.top === "hoodie" || look.top === "sweater" || look.dress;

  const arms = studying
    ? `
      ${outlined(`<rect x="52" y="${bodyY + 8}" width="18" height="40" rx="9" fill="${look.topColor}"/>`)}
      ${outlined(`<rect x="150" y="${bodyY + 8}" width="18" height="40" rx="9" fill="${look.topColor}"/>`)}
    `
    : `
      ${outlined(`<rect x="46" y="${bodyY + 6}" width="20" height="50" rx="10" fill="${sleeve ? look.topColor : look.skin}"/>`)}
      ${outlined(`<rect x="154" y="${bodyY + 6}" width="20" height="50" rx="10" fill="${sleeve ? look.topColor : look.skin}"/>`)}
      ${outlined(`<circle cx="56" cy="${bodyY + 58}" r="11" fill="${look.skin}"/>`)}
      ${outlined(`<circle cx="164" cy="${bodyY + 58}" r="11" fill="${look.skin}"/>`)}
    `;

  return `
    <svg class="character-svg pose-${pose}" viewBox="${viewBox}" aria-hidden="true">
      <ellipse cx="110" cy="${sitting ? 230 : 274}" rx="48" ry="8" fill="rgba(58,36,24,0.14)"/>
      ${hairBack(look.hair, look.hairColor, sitting)}
      ${clothes(look, sitting, bodyY)}
      ${arms}
      ${outlined(`<rect x="98" y="148" width="24" height="16" rx="8" fill="${look.skin}"/>`)}
      ${hairHelmet(look.hair, look.hairColor)}
      ${outlined(`<ellipse cx="50" cy="120" rx="13" ry="17" fill="${look.skin}"/>`)}
      ${outlined(`<ellipse cx="170" cy="120" rx="13" ry="17" fill="${look.skin}"/>`)}
      ${outlined(`<path d="M60 116 C60 78, 80 62, 110 62 C140 62, 160 78, 160 116 C160 150, 142 168, 110 168 C78 168, 60 150, 60 116Z" fill="${look.skin}"/>`)}
      <ellipse cx="78" cy="130" rx="12" ry="7" fill="#E39A8C" opacity="0.8"/>
      <ellipse cx="142" cy="130" rx="12" ry="7" fill="#E39A8C" opacity="0.8"/>
      <path d="M74 100 Q88 92 100 100" fill="none" stroke="${OUT}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M120 100 Q132 92 146 100" fill="none" stroke="${OUT}" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="88" cy="116" rx="13" ry="15" fill="#1A120E"/>
      <ellipse cx="132" cy="116" rx="13" ry="15" fill="#1A120E"/>
      <circle cx="93" cy="111" r="3.4" fill="#fff"/>
      <circle cx="137" cy="111" r="3.4" fill="#fff"/>
      ${
        girl
          ? `<path d="M74 106 L70 100 M78 104 L76 97 M84 103 L84 96" fill="none" stroke="${OUT}" stroke-width="2.2" stroke-linecap="round"/><path d="M146 106 L150 100 M142 104 L144 97 M136 103 L136 96" fill="none" stroke="${OUT}" stroke-width="2.2" stroke-linecap="round"/>`
          : ""
      }
      <ellipse cx="110" cy="134" rx="3.4" ry="4.2" fill="${OUT}"/>
      <path d="M102 146 Q110 153 118 146" fill="none" stroke="${OUT}" stroke-width="2.8" stroke-linecap="round"/>
      ${hairFront(look.hair, look.hairColor)}
      ${accessory(look.accessory)}
      ${
        studying
          ? `<rect x="86" y="198" width="48" height="10" rx="4" fill="#FFF6D8" stroke="${OUT}" stroke-width="2.4"/><rect x="128" y="188" width="6" height="22" rx="2" fill="#FF8A4C" stroke="${OUT}" stroke-width="2"/>`
          : ""
      }
    </svg>
  `;
}
