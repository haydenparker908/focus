const OUT = "#3A2418";
const SW = 3.4;

function outlined(shape) {
  return shape.replace("<path ", `<path stroke="${OUT}" stroke-width="${SW}" stroke-linejoin="round" `)
    .replace("<ellipse ", `<ellipse stroke="${OUT}" stroke-width="${SW}" `)
    .replace("<circle ", `<circle stroke="${OUT}" stroke-width="${SW}" `)
    .replace("<rect ", `<rect stroke="${OUT}" stroke-width="${SW}" `);
}

function hairBack(style, color, sitting) {
  const longEnd = sitting ? 236 : 258;
  const waveEnd = sitting ? 228 : 244;
  const layerEnd = sitting ? 220 : 236;
  if (style === "long") {
    return outlined(
      `<path d="M34 110 C16 168, 24 ${longEnd - 18}, 68 ${longEnd} L152 ${longEnd} C196 ${longEnd - 18}, 204 168, 186 110 C168 56, 52 56, 34 110Z" fill="${color}"/>`
    );
  }
  if (style === "wavy" || style === "wolf") {
    return outlined(
      `<path d="M38 112 C22 164, 40 ${waveEnd - 16}, 72 ${waveEnd} C88 ${waveEnd - 10}, 96 ${waveEnd + 4}, 110 ${waveEnd - 6} C124 ${waveEnd + 4}, 132 ${waveEnd - 10}, 148 ${waveEnd} C180 ${waveEnd - 16}, 198 164, 182 112 C166 64, 54 64, 38 112Z" fill="${color}"/>`
    );
  }
  if (style === "layered") {
    return outlined(
      `<path d="M40 112 C26 158, 38 ${layerEnd - 12}, 74 ${layerEnd} L146 ${layerEnd} C182 ${layerEnd - 12}, 194 158, 180 112 C164 66, 56 66, 40 112Z" fill="${color}"/>`
    );
  }
  if (style === "bob" || style === "bangs" || style === "halfup" || style === "shoulder" || style === "curtain") {
    const end = style === "shoulder" || style === "curtain" ? 214 : 196;
    return outlined(
      `<path d="M42 114 C32 162, 50 ${end - 8}, 78 ${end} L142 ${end} C170 ${end - 8}, 188 162, 178 114 C160 74, 60 74, 42 114Z" fill="${color}"/>`
    );
  }
  if (style === "curly" || style === "afro") {
    return `
      ${outlined(`<circle cx="50" cy="104" r="30" fill="${color}"/>`)}
      ${outlined(`<circle cx="170" cy="104" r="30" fill="${color}"/>`)}
      ${outlined(`<circle cx="56" cy="142" r="26" fill="${color}"/>`)}
      ${outlined(`<circle cx="164" cy="142" r="26" fill="${color}"/>`)}
      ${outlined(`<circle cx="110" cy="172" r="24" fill="${color}"/>`)}
    `;
  }
  if (style === "puffs" || style === "spacebuns") {
    const y = style === "spacebuns" ? 50 : 72;
    return `
      ${outlined(`<circle cx="42" cy="${y}" r="32" fill="${color}"/>`)}
      ${outlined(`<circle cx="178" cy="${y}" r="32" fill="${color}"/>`)}
    `;
  }
  if (style === "ponytail" || style === "sidepony") {
    const side = style === "sidepony" ? 168 : 152;
    const tailEnd = sitting ? 206 : 228;
    return outlined(
      `<path d="M${side} 86 C214 104, 218 ${tailEnd - 20}, 176 ${tailEnd} C190 ${tailEnd - 48}, 180 118, ${side} 98Z" fill="${color}"/>`
    );
  }
  if (style === "twintails" || style === "braids" || style === "pigtails") {
    const tailEnd = style === "pigtails" ? (sitting ? 214 : 236) : 200;
    return `
      ${outlined(`<path d="M48 108 C12 128, 10 ${tailEnd - 16}, 38 ${tailEnd} C32 ${tailEnd - 42}, 40 132, 60 114Z" fill="${color}"/>`)}
      ${outlined(`<path d="M172 108 C208 128, 210 ${tailEnd - 16}, 182 ${tailEnd} C188 ${tailEnd - 42}, 180 132, 160 114Z" fill="${color}"/>`)}
      ${
        style === "pigtails"
          ? `${outlined(`<circle cx="50" cy="112" r="9" fill="#FF6B9D"/>`)}${outlined(`<circle cx="170" cy="112" r="9" fill="#FF6B9D"/>`)}`
          : ""
      }
    `;
  }
  if (style === "locs") {
    return `
      ${outlined(`<rect x="46" y="110" width="16" height="82" rx="8" fill="${color}"/>`)}
      ${outlined(`<rect x="68" y="114" width="16" height="90" rx="8" fill="${color}"/>`)}
      ${outlined(`<rect x="136" y="114" width="16" height="90" rx="8" fill="${color}"/>`)}
      ${outlined(`<rect x="158" y="110" width="16" height="82" rx="8" fill="${color}"/>`)}
    `;
  }
  return "";
}

function hairHelmet(style, color) {
  if (style === "afro") {
    return outlined(`<circle cx="110" cy="96" r="74" fill="${color}"/>`);
  }
  if (style === "mohawk") {
    return `
      ${outlined(`<ellipse cx="110" cy="102" rx="62" ry="58" fill="${color}"/>`)}
      ${outlined(`<path d="M90 80 C94 14, 126 14, 130 80 Z" fill="${color}"/>`)}
    `;
  }
  if (style === "buzz") {
    return outlined(`<ellipse cx="110" cy="102" rx="60" ry="58" fill="${color}"/>`);
  }
  return outlined(`<ellipse cx="110" cy="96" rx="68" ry="66" fill="${color}"/>`);
}

function hairFront(style, color) {
  const bangs = outlined(`<path d="M62 88 C76 70, 144 70, 158 88 C150 106, 132 112, 110 110 C88 112, 70 106, 62 88Z" fill="${color}"/>`);
  const sideBangs = outlined(`<path d="M60 86 C70 68, 98 66, 110 88 C96 104, 72 106, 60 94Z" fill="${color}"/>`);
  if (style === "short" || style === "pixie" || style === "buzz") {
    return outlined(`<path d="M64 86 C82 74, 138 74, 156 86 C146 100, 128 102, 110 100 C92 102, 74 100, 64 86Z" fill="${color}"/>`);
  }
  if (style === "bun" || style === "halfup") {
    return `${outlined(`<circle cx="110" cy="32" r="24" fill="${color}"/>`)}${bangs}`;
  }
  if (style === "mohawk") {
    return outlined(`<path d="M96 88 C100 70, 120 70, 124 88 C120 100, 100 100, 96 88Z" fill="${color}"/>`);
  }
  if (style === "sidepony") {
    return sideBangs;
  }
  if (style === "wavy" || style === "wolf" || style === "layered") {
    return outlined(`<path d="M60 90 C74 68, 96 78, 110 70 C124 78, 146 68, 160 90 C148 108, 130 112, 110 108 C90 112, 72 108, 60 90Z" fill="${color}"/>`);
  }
  if (style === "curtain") {
    return `
      ${outlined(`<path d="M62 84 C78 66, 102 74, 110 98 C96 110, 70 112, 62 96Z" fill="${color}"/>`)}
      ${outlined(`<path d="M158 84 C142 66, 118 74, 110 98 C124 110, 150 112, 158 96Z" fill="${color}"/>`)}
    `;
  }
  if (style === "long" || style === "shoulder") {
    return outlined(`<path d="M58 86 C74 66, 146 66, 162 86 C154 108, 134 114, 110 112 C86 114, 66 108, 58 86Z" fill="${color}"/>`);
  }
  return bangs;
}

function accessory(kind) {
  if (kind === "glasses") {
    return `
      <circle cx="88" cy="120" r="15" fill="none" stroke="${OUT}" stroke-width="3.5"/>
      <circle cx="132" cy="120" r="15" fill="none" stroke="${OUT}" stroke-width="3.5"/>
      <path d="M103 120 H117" stroke="${OUT}" stroke-width="3.5"/>
    `;
  }
  if (kind === "bow") {
    return `
      <g transform="translate(156 46)">
        <path d="M0 10 C-8 -10, -34 -8, -30 12 C-28 26, -10 24, 0 16 Z" fill="#FF5D8F" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M0 10 C8 -10, 34 -8, 30 12 C28 26, 10 24, 0 16 Z" fill="#FF8FB3" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M-5 18 L-16 42 L-1 22 Z" fill="#FF5D8F" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M5 18 L16 42 L1 22 Z" fill="#FF8FB3" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="0" cy="14" r="8" fill="#FFD166" stroke="${OUT}" stroke-width="3"/>
      </g>
    `;
  }
  if (kind === "headphones") {
    return `
      <path d="M56 120 C56 46, 164 46, 164 120" fill="none" stroke="#FF6B9D" stroke-width="10" stroke-linecap="round"/>
      <rect x="40" y="108" width="24" height="34" rx="11" fill="#FF8FB3" stroke="${OUT}" stroke-width="3"/>
      <rect x="156" y="108" width="24" height="34" rx="11" fill="#FF8FB3" stroke="${OUT}" stroke-width="3"/>
    `;
  }
  if (kind === "hat") {
    return `
      <ellipse cx="110" cy="58" rx="66" ry="12" fill="#FF8A4C" stroke="${OUT}" stroke-width="3"/>
      <path d="M66 58 C70 16, 150 16, 154 58 Z" fill="#FFB703" stroke="${OUT}" stroke-width="3"/>
    `;
  }
  return "";
}

function clothes(look, sitting, bodyY) {
  const skin = look.skin;
  const bottom = look.bottomColor;
  const dress = look.dress;

  if (dress === "sundress" || dress === "party") {
    const color = dress === "party" ? "#9B5DE5" : look.topColor;
    return `
      ${outlined(`<path d="M76 ${bodyY} H144 L160 ${sitting ? 208 : 216} H60 Z" fill="${color}"/>`)}
      ${outlined(`<rect x="76" y="${bodyY}" width="68" height="38" rx="16" fill="${color}"/>`)}
    `;
  }

  let torso = outlined(`<rect x="72" y="${bodyY}" width="76" height="58" rx="24" fill="${look.topColor}"/>`);
  if (look.top === "tee" || look.top === "heart-tee") {
    torso = `
      ${outlined(`<rect x="68" y="${bodyY}" width="84" height="56" rx="16" fill="${look.topColor}"/>`)}
      ${outlined(`<rect x="50" y="${bodyY + 6}" width="24" height="28" rx="10" fill="${look.topColor}"/>`)}
      ${outlined(`<rect x="146" y="${bodyY + 6}" width="24" height="28" rx="10" fill="${look.topColor}"/>`)}
      ${look.top === "heart-tee" ? `<path d="M110 ${bodyY + 28} C110 ${bodyY + 20}, 98 ${bodyY + 20}, 98 ${bodyY + 28} C98 ${bodyY + 36}, 110 ${bodyY + 42}, 110 ${bodyY + 42} C110 ${bodyY + 42}, 122 ${bodyY + 36}, 122 ${bodyY + 28} C122 ${bodyY + 20}, 110 ${bodyY + 20}, 110 ${bodyY + 28}Z" fill="#fff"/>` : ""}
    `;
  }
  if (look.top === "hoodie") {
    torso = `
      ${outlined(`<path d="M76 ${bodyY - 6} C76 ${bodyY - 30}, 144 ${bodyY - 30}, 144 ${bodyY - 6}" fill="${look.topColor}"/>`)}
      ${outlined(`<rect x="68" y="${bodyY}" width="84" height="60" rx="18" fill="${look.topColor}"/>`)}
      <rect x="96" y="${bodyY + 28}" width="28" height="18" rx="8" fill="rgba(255,255,255,0.28)"/>
    `;
  }
  if (look.top === "sweater") {
    torso = `
      ${outlined(`<rect x="66" y="${bodyY}" width="88" height="60" rx="16" fill="${look.topColor}"/>`)}
      <path d="M78 ${bodyY + 16} H142 M78 ${bodyY + 28} H142 M78 ${bodyY + 40} H142" stroke="rgba(255,255,255,0.35)" stroke-width="3"/>
    `;
  }

  let legs;
  if (look.bottom === "skirt" || look.bottom === "pleated") {
    legs = sitting
      ? outlined(`<path d="M70 196 H150 L158 222 H62 Z" fill="${bottom}"/>`)
      : `${outlined(`<path d="M72 204 H148 L162 250 H58 Z" fill="${bottom}"/>`)}
         ${look.bottom === "pleated" ? `<path d="M86 210 V244 M110 210 V248 M134 210 V244" stroke="${OUT}" stroke-width="2.2"/>` : ""}`;
  } else if (look.bottom === "shorts") {
    legs = sitting
      ? `${outlined(`<rect x="72" y="196" width="32" height="20" rx="8" fill="${bottom}"/>`)}${outlined(`<rect x="116" y="196" width="32" height="20" rx="8" fill="${bottom}"/>`)}`
      : `${outlined(`<rect x="82" y="208" width="24" height="30" rx="10" fill="${bottom}"/>`)}${outlined(`<rect x="114" y="208" width="24" height="30" rx="10" fill="${bottom}"/>`)}`;
  } else {
    legs = sitting
      ? `${outlined(`<rect x="70" y="196" width="34" height="22" rx="9" fill="${bottom}"/>`)}${outlined(`<rect x="116" y="196" width="34" height="22" rx="9" fill="${bottom}"/>`)}`
      : `${outlined(`<rect x="82" y="208" width="24" height="52" rx="10" fill="${bottom}"/>`)}${outlined(`<rect x="114" y="208" width="24" height="52" rx="10" fill="${bottom}"/>`)}`;
  }

  const feet = sitting
    ? `${outlined(`<ellipse cx="80" cy="220" rx="16" ry="8" fill="${skin}"/>`)}${outlined(`<ellipse cx="140" cy="220" rx="16" ry="8" fill="${skin}"/>`)}`
    : `${outlined(`<ellipse cx="94" cy="264" rx="16" ry="8" fill="${skin}"/>`)}${outlined(`<ellipse cx="126" cy="264" rx="16" ry="8" fill="${skin}"/>`)}`;

  return `${legs}${feet}${torso}`;
}

export function characterSVG(look, pose = "stand") {
  const sitting = pose === "sit" || pose === "study";
  const studying = pose === "study";
  const bodyY = sitting ? 150 : 156;
  const viewBox = sitting ? "-8 -12 236 280" : "-8 -12 236 310";
  const girl = look.gender === "girl";

  const arms = studying
    ? `
      ${outlined(`<rect x="52" y="${bodyY + 10}" width="18" height="42" rx="9" fill="${look.topColor}"/>`)}
      ${outlined(`<rect x="150" y="${bodyY + 10}" width="18" height="42" rx="9" fill="${look.topColor}"/>`)}
    `
    : `
      ${outlined(`<rect x="48" y="${bodyY + 8}" width="18" height="52" rx="9" fill="${look.skin}"/>`)}
      ${outlined(`<rect x="154" y="${bodyY + 8}" width="18" height="52" rx="9" fill="${look.skin}"/>`)}
      ${outlined(`<circle cx="57" cy="${bodyY + 62}" r="11" fill="${look.skin}"/>`)}
      ${outlined(`<circle cx="163" cy="${bodyY + 62}" r="11" fill="${look.skin}"/>`)}
    `;

  return `
    <svg class="character-svg pose-${pose}" viewBox="${viewBox}" aria-hidden="true">
      <ellipse cx="110" cy="${sitting ? 230 : 278}" rx="48" ry="8" fill="rgba(58,36,24,0.14)"/>
      ${hairBack(look.hair, look.hairColor, sitting)}
      ${clothes(look, sitting, bodyY)}
      ${arms}
      ${hairHelmet(look.hair, look.hairColor)}
      ${outlined(`<ellipse cx="50" cy="122" rx="12" ry="16" fill="${look.skin}"/>`)}
      ${outlined(`<ellipse cx="170" cy="122" rx="12" ry="16" fill="${look.skin}"/>`)}
      ${outlined(`<ellipse cx="110" cy="124" rx="50" ry="44" fill="${look.skin}"/>`)}
      <ellipse cx="78" cy="132" rx="10" ry="6" fill="#E8A090" opacity="0.8"/>
      <ellipse cx="142" cy="132" rx="10" ry="6" fill="#E8A090" opacity="0.8"/>
      <ellipse cx="90" cy="120" rx="9" ry="12" fill="#1A120E"/>
      <ellipse cx="130" cy="120" rx="9" ry="12" fill="#1A120E"/>
      <circle cx="93" cy="116" r="2.8" fill="#fff"/>
      <circle cx="133" cy="116" r="2.8" fill="#fff"/>
      ${girl ? `<path d="M78 110 Q90 102 102 110" fill="none" stroke="${OUT}" stroke-width="2.6" stroke-linecap="round"/><path d="M118 110 Q130 102 142 110" fill="none" stroke="${OUT}" stroke-width="2.6" stroke-linecap="round"/>` : ""}
      <ellipse cx="110" cy="136" rx="4.5" ry="5.5" fill="none" stroke="${OUT}" stroke-width="2.4"/>
      <path d="M100 148 Q110 156 120 148" fill="none" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/>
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
