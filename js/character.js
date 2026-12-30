const OUT = "#3A2418";
const SW = 4.4;

function outlined(shape) {
  return shape
    .replace("<path ", `<path stroke="${OUT}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round" `)
    .replace("<ellipse ", `<ellipse stroke="${OUT}" stroke-width="${SW}" `)
    .replace("<circle ", `<circle stroke="${OUT}" stroke-width="${SW}" `)
    .replace("<rect ", `<rect stroke="${OUT}" stroke-width="${SW}" `);
}

const CROWN_STYLES = new Set([
  "long",
  "wavy",
  "wolf",
  "layered",
  "bob",
  "bangs",
  "halfup",
  "shoulder",
]);

function hairBack(style, color, sitting) {
  const longEnd = sitting ? 208 : 226;
  const waveEnd = sitting ? 200 : 216;
  if (style === "long") {
    return outlined(
      `<path d="M46 92 C28 122, 26 170, 48 ${longEnd} C78 ${longEnd + 10}, 142 ${longEnd + 10}, 172 ${longEnd} C194 170, 192 122, 174 92 C164 46, 148 28, 110 26 C72 28, 56 46, 46 92Z" fill="${color}"/>`
    );
  }
  if (style === "wavy") {
    return outlined(
      `<path d="M48 92 C30 104, 20 118, 34 132 C18 146, 20 162, 38 174 C22 188, 30 202, 52 ${waveEnd} C80 ${waveEnd + 8}, 140 ${waveEnd + 8}, 168 ${waveEnd} C190 202, 198 188, 182 174 C200 162, 202 146, 186 132 C200 118, 190 104, 172 92 C162 48, 148 30, 110 28 C72 30, 58 48, 48 92Z" fill="${color}"/>`
    );
  }
  if (style === "wolf") {
    return outlined(
      `<path d="M50 94 C32 112, 28 140, 46 158 C30 172, 36 190, 58 ${waveEnd - 8} C82 ${waveEnd}, 138 ${waveEnd}, 162 ${waveEnd - 8} C184 190, 190 172, 174 158 C192 140, 188 112, 170 94 C160 50, 148 32, 110 30 C72 32, 60 50, 50 94Z" fill="${color}"/>`
    );
  }
  if (style === "layered") {
    return outlined(
      `<path d="M50 92 C34 120, 36 160, 58 196 C82 206, 138 206, 162 196 C184 160, 186 120, 170 92 C162 48, 148 30, 110 28 C72 30, 58 48, 50 92Z" fill="${color}"/>`
    );
  }
  if (style === "bob" || style === "bangs" || style === "halfup") {
    return outlined(
      `<path d="M50 94 C36 118, 40 150, 62 170 C86 180, 134 180, 158 170 C180 150, 184 118, 170 94 C162 50, 148 32, 110 30 C72 32, 58 50, 50 94Z" fill="${color}"/>`
    );
  }
  if (style === "shoulder") {
    return outlined(
      `<path d="M48 94 C32 118, 34 152, 56 182 C82 192, 138 192, 164 182 C186 152, 188 118, 172 94 C162 48, 148 30, 110 28 C72 30, 58 48, 48 94Z" fill="${color}"/>`
    );
  }
  if (style === "curly" || style === "afro") {
    return `
      ${outlined(`<circle cx="50" cy="96" r="30" fill="${color}"/>`)}
      ${outlined(`<circle cx="170" cy="96" r="30" fill="${color}"/>`)}
      ${outlined(`<circle cx="56" cy="130" r="26" fill="${color}"/>`)}
      ${outlined(`<circle cx="164" cy="130" r="26" fill="${color}"/>`)}
      ${outlined(`<circle cx="110" cy="152" r="24" fill="${color}"/>`)}
    `;
  }
  if (style === "puffs" || style === "spacebuns") {
    const y = style === "spacebuns" ? 36 : 56;
    return `
      ${outlined(`<circle cx="42" cy="${y}" r="32" fill="${color}"/>`)}
      ${outlined(`<circle cx="178" cy="${y}" r="32" fill="${color}"/>`)}
    `;
  }
  if (style === "ponytail" || style === "sidepony") {
    const x = style === "sidepony" ? 166 : 148;
    const end = sitting ? 184 : 204;
    return outlined(
      `<path d="M${x} 68 C210 86, 216 136, 184 ${end} C170 ${end - 20}, 182 138, 192 110 C182 88, 168 78, ${x} 78Z" fill="${color}"/>`
    );
  }
  if (style === "twintails" || style === "braids" || style === "pigtails") {
    const end = style === "pigtails" ? (sitting ? 192 : 208) : 180;
    return `
      ${outlined(`<path d="M52 94 C20 108, 14 ${end - 14}, 36 ${end} C48 ${end - 20}, 44 140, 52 116 C56 106, 60 100, 68 98Z" fill="${color}"/>`)}
      ${outlined(`<path d="M168 94 C200 108, 206 ${end - 14}, 184 ${end} C172 ${end - 20}, 176 140, 168 116 C164 106, 160 100, 152 98Z" fill="${color}"/>`)}
      ${
        style === "pigtails"
          ? `${outlined(`<circle cx="54" cy="100" r="9" fill="#FF6B9D"/>`)}${outlined(`<circle cx="166" cy="100" r="9" fill="#FF6B9D"/>`)}`
          : ""
      }
    `;
  }
  if (style === "locs") {
    return `
      ${outlined(`<rect x="46" y="98" width="16" height="78" rx="8" fill="${color}"/>`)}
      ${outlined(`<rect x="66" y="104" width="16" height="86" rx="8" fill="${color}"/>`)}
      ${outlined(`<rect x="138" y="104" width="16" height="86" rx="8" fill="${color}"/>`)}
      ${outlined(`<rect x="158" y="98" width="16" height="78" rx="8" fill="${color}"/>`)}
    `;
  }
  return "";
}

function hairHelmet(style, color) {
  if (CROWN_STYLES.has(style)) {
    return "";
  }
  if (style === "afro") {
    return outlined(`<circle cx="110" cy="84" r="72" fill="${color}"/>`);
  }
  if (style === "mohawk") {
    return `
      ${outlined(`<path d="M56 102 C56 62, 76 46, 110 46 C144 46, 164 62, 164 102 C164 122, 146 134, 110 134 C74 134, 56 122, 56 102Z" fill="${color}"/>`)}
      ${outlined(`<path d="M92 72 C94 12, 126 12, 128 72 C122 64, 98 64, 92 72Z" fill="${color}"/>`)}
    `;
  }
  if (style === "buzz") {
    return outlined(`<path d="M60 102 C60 64, 78 52, 110 52 C142 52, 160 64, 160 102 C160 120, 142 130, 110 130 C78 130, 60 120, 60 102Z" fill="${color}"/>`);
  }
  if (style === "short") {
    return outlined(
      `<path d="M50 100 C48 58, 72 40, 110 38 C148 40, 172 58, 170 100 C170 122, 148 136, 110 136 C72 136, 50 122, 50 100Z" fill="${color}"/>`
    );
  }
  if (style === "pixie") {
    return outlined(
      `<path d="M56 98 C54 62, 76 44, 110 42 C144 44, 166 62, 164 98 C158 116, 138 126, 110 126 C82 126, 62 116, 56 98Z" fill="${color}"/>`
    );
  }
  return outlined(
    `<path d="M44 102 C40 52, 68 30, 110 28 C152 30, 180 52, 176 102 C176 126, 150 142, 110 142 C70 142, 44 126, 44 102Z" fill="${color}"/>`
  );
}

function hairFront(style, color) {
  if (style === "bangs") {
    return outlined(
      `<path d="M68 72 C82 56, 138 56, 152 72 C148 92, 130 100, 110 98 C90 100, 72 92, 68 72Z" fill="${color}"/>`
    );
  }
  if (style === "bun" || style === "halfup") {
    return outlined(`<circle cx="110" cy="22" r="22" fill="${color}"/>`);
  }
  return "";
}

function accessory(kind) {
  if (kind === "glasses") {
    return `
      <circle cx="86" cy="110" r="15" fill="none" stroke="${OUT}" stroke-width="3.4"/>
      <circle cx="134" cy="110" r="15" fill="none" stroke="${OUT}" stroke-width="3.4"/>
      <path d="M101 110 H119" stroke="${OUT}" stroke-width="3.4"/>
    `;
  }
  if (kind === "bow") {
    return `
      <g transform="translate(150 46) rotate(16)">
        <path d="M0 9 C-9 -11, -30 -11, -25 9 C-23 23, -9 22, 0 14 Z" fill="#FF7AA8" stroke="${OUT}" stroke-width="3.1" stroke-linejoin="round"/>
        <path d="M0 9 C9 -11, 30 -11, 25 9 C23 23, 9 22, 0 14 Z" fill="#FF9CBC" stroke="${OUT}" stroke-width="3.1" stroke-linejoin="round"/>
        <path d="M-5 16 L-14 34 L-1 18 Z" fill="#FF7AA8" stroke="${OUT}" stroke-width="2.9" stroke-linejoin="round"/>
        <path d="M5 16 L14 34 L1 18 Z" fill="#FF9CBC" stroke="${OUT}" stroke-width="2.9" stroke-linejoin="round"/>
        <circle cx="0" cy="12" r="7" fill="#FFD166" stroke="${OUT}" stroke-width="2.9"/>
      </g>
    `;
  }
  if (kind === "headphones") {
    return `
      <path d="M50 110 C50 34, 170 34, 170 110" fill="none" stroke="#FF6B9D" stroke-width="11" stroke-linecap="round"/>
      <rect x="34" y="96" width="24" height="36" rx="12" fill="#FF8FB3" stroke="${OUT}" stroke-width="3.2"/>
      <rect x="162" y="96" width="24" height="36" rx="12" fill="#FF8FB3" stroke="${OUT}" stroke-width="3.2"/>
    `;
  }
  if (kind === "hat") {
    return `
      <ellipse cx="110" cy="46" rx="70" ry="12" fill="#FF8A4C" stroke="${OUT}" stroke-width="3.2"/>
      <path d="M62 46 C66 8, 154 8, 158 46 Z" fill="#FFB703" stroke="${OUT}" stroke-width="3.2"/>
    `;
  }
  return "";
}

function clothes(look, sitting, bodyY) {
  const bottom = look.bottomColor;
  const dress = look.dress;
  const shoe = "#3A2418";

  if (dress === "sundress" || dress === "party") {
    const color = dress === "party" ? "#9B5DE5" : look.topColor;
    return `
      ${outlined(`<path d="M82 ${bodyY} H138 L154 ${sitting ? 202 : 212} H66 Z" fill="${color}"/>`)}
      ${outlined(`<path d="M84 ${bodyY} H136 C136 ${bodyY + 22}, 84 ${bodyY + 22}, 84 ${bodyY}Z" fill="${color}"/>`)}
    `;
  }

  let torso = outlined(
    `<path d="M78 ${bodyY + 2} C78 ${bodyY - 6}, 142 ${bodyY - 6}, 142 ${bodyY + 2} L146 ${bodyY + 42} C146 ${bodyY + 52}, 74 ${bodyY + 52}, 74 ${bodyY + 42} Z" fill="${look.topColor}"/>`
  );
  if (look.top === "tee" || look.top === "heart-tee") {
    torso = `
      ${outlined(`<path d="M74 ${bodyY} H146 L150 ${bodyY + 44} H70 Z" fill="${look.topColor}"/>`)}
      ${outlined(`<path d="M74 ${bodyY + 4} C56 ${bodyY + 6}, 52 ${bodyY + 22}, 66 ${bodyY + 26} L74 ${bodyY + 18} Z" fill="${look.topColor}"/>`)}
      ${outlined(`<path d="M146 ${bodyY + 4} C164 ${bodyY + 6}, 168 ${bodyY + 22}, 154 ${bodyY + 26} L146 ${bodyY + 18} Z" fill="${look.topColor}"/>`)}
      ${look.top === "heart-tee" ? `<path d="M110 ${bodyY + 22} C110 ${bodyY + 16}, 100 ${bodyY + 16}, 100 ${bodyY + 22} C100 ${bodyY + 28}, 110 ${bodyY + 34}, 110 ${bodyY + 34} C110 ${bodyY + 34}, 120 ${bodyY + 28}, 120 ${bodyY + 22} C120 ${bodyY + 16}, 110 ${bodyY + 16}, 110 ${bodyY + 22}Z" fill="#fff"/>` : ""}
    `;
  }
  if (look.top === "hoodie") {
    torso = `
      ${outlined(`<path d="M82 ${bodyY - 2} C82 ${bodyY - 24}, 138 ${bodyY - 24}, 138 ${bodyY - 2}" fill="${look.topColor}"/>`)}
      ${outlined(`<rect x="72" y="${bodyY}" width="76" height="48" rx="16" fill="${look.topColor}"/>`)}
      <rect x="98" y="${bodyY + 22}" width="24" height="14" rx="7" fill="rgba(255,255,255,0.28)"/>
    `;
  }
  if (look.top === "sweater") {
    torso = `
      ${outlined(`<rect x="70" y="${bodyY}" width="80" height="48" rx="14" fill="${look.topColor}"/>`)}
      <path d="M84 ${bodyY + 14} H136 M84 ${bodyY + 24} H136 M84 ${bodyY + 34} H136" stroke="rgba(255,255,255,0.35)" stroke-width="3"/>
    `;
  }

  let legs;
  if (look.bottom === "skirt" || look.bottom === "pleated") {
    legs = sitting
      ? outlined(`<path d="M76 190 H144 L152 212 H68 Z" fill="${bottom}"/>`)
      : `${outlined(`<path d="M78 200 H142 L154 232 H66 Z" fill="${bottom}"/>`)}
         ${look.bottom === "pleated" ? `<path d="M92 206 V226 M110 206 V230 M128 206 V226" stroke="${OUT}" stroke-width="2.2"/>` : ""}`;
  } else if (look.bottom === "shorts") {
    legs = sitting
      ? `${outlined(`<rect x="80" y="190" width="24" height="16" rx="8" fill="${bottom}"/>`)}${outlined(`<rect x="116" y="190" width="24" height="16" rx="8" fill="${bottom}"/>`)}`
      : `${outlined(`<rect x="86" y="202" width="20" height="22" rx="10" fill="${bottom}"/>`)}${outlined(`<rect x="114" y="202" width="20" height="22" rx="10" fill="${bottom}"/>`)}`;
  } else {
    legs = sitting
      ? `${outlined(`<rect x="78" y="190" width="26" height="16" rx="8" fill="${bottom}"/>`)}${outlined(`<rect x="116" y="190" width="26" height="16" rx="8" fill="${bottom}"/>`)}`
      : `${outlined(`<rect x="86" y="202" width="20" height="32" rx="10" fill="${bottom}"/>`)}${outlined(`<rect x="114" y="202" width="20" height="32" rx="10" fill="${bottom}"/>`)}`;
  }

  const feet = sitting
    ? `${outlined(`<ellipse cx="86" cy="210" rx="14" ry="8" fill="${shoe}"/>`)}${outlined(`<ellipse cx="134" cy="210" rx="14" ry="8" fill="${shoe}"/>`)}`
    : `${outlined(`<ellipse cx="96" cy="242" rx="14" ry="8" fill="${shoe}"/>`)}${outlined(`<ellipse cx="124" cy="242" rx="14" ry="8" fill="${shoe}"/>`)}`;

  return `${legs}${feet}${torso}`;
}

export function characterSVG(look, pose = "stand") {
  const sitting = pose === "sit" || pose === "study";
  const studying = pose === "study";
  const bodyY = sitting ? 152 : 158;
  const viewBox = sitting ? "-16 -20 252 264" : "-16 -20 252 286";
  const girl = look.gender === "girl";
  const sleeve = look.top === "tee" || look.top === "heart-tee" || look.top === "hoodie" || look.top === "sweater" || look.dress;

  const arms = studying
    ? `
      ${outlined(`<rect x="56" y="${bodyY + 6}" width="18" height="32" rx="9" fill="${look.topColor}"/>`)}
      ${outlined(`<rect x="146" y="${bodyY + 6}" width="18" height="32" rx="9" fill="${look.topColor}"/>`)}
    `
    : `
      ${outlined(`<rect x="54" y="${bodyY + 2}" width="20" height="42" rx="10" fill="${sleeve ? look.topColor : look.skin}"/>`)}
      ${outlined(`<rect x="146" y="${bodyY + 2}" width="20" height="42" rx="10" fill="${sleeve ? look.topColor : look.skin}"/>`)}
      ${outlined(`<circle cx="64" cy="${bodyY + 46}" r="11" fill="${look.skin}"/>`)}
      ${outlined(`<circle cx="156" cy="${bodyY + 46}" r="11" fill="${look.skin}"/>`)}
    `;

  return `
    <svg class="character-svg pose-${pose}" viewBox="${viewBox}" aria-hidden="true">
      <ellipse cx="110" cy="${sitting ? 220 : 256}" rx="44" ry="7" fill="rgba(58,36,24,0.14)"/>
      ${hairBack(look.hair, look.hairColor, sitting)}
      ${clothes(look, sitting, bodyY)}
      ${arms}
      ${outlined(`<rect x="100" y="146" width="20" height="14" rx="7" fill="${look.skin}"/>`)}
      ${hairHelmet(look.hair, look.hairColor)}
      ${outlined(`<ellipse cx="54" cy="114" rx="12" ry="15" fill="${look.skin}"/>`)}
      ${outlined(`<ellipse cx="166" cy="114" rx="12" ry="15" fill="${look.skin}"/>`)}
      ${outlined(`<path d="M54 104 C54 70, 72 54, 110 54 C148 54, 166 70, 166 104 C166 132, 148 158, 110 158 C72 158, 54 132, 54 104Z" fill="${look.skin}"/>`)}
      <ellipse cx="76" cy="122" rx="12" ry="7" fill="#E39A8C" opacity="0.82"/>
      <ellipse cx="144" cy="122" rx="12" ry="7" fill="#E39A8C" opacity="0.82"/>
      <path d="M72 92 Q86 84 100 92" fill="none" stroke="${OUT}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M120 92 Q134 84 148 92" fill="none" stroke="${OUT}" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="84" cy="108" rx="15" ry="16" fill="#1A120E"/>
      <ellipse cx="136" cy="108" rx="15" ry="16" fill="#1A120E"/>
      <circle cx="89.5" cy="102" r="4" fill="#fff"/>
      <circle cx="141.5" cy="102" r="4" fill="#fff"/>
      ${
        girl
          ? `<path d="M68 98 L63 91 M73 96 L70 88 M79 95 L78 87" fill="none" stroke="${OUT}" stroke-width="2.2" stroke-linecap="round"/><path d="M152 98 L157 91 M147 96 L150 88 M141 95 L142 87" fill="none" stroke="${OUT}" stroke-width="2.2" stroke-linecap="round"/>`
          : ""
      }
      <ellipse cx="110" cy="128" rx="3" ry="3.8" fill="${OUT}"/>
      <path d="M102 141 Q110 148 118 141" fill="none" stroke="${OUT}" stroke-width="2.6" stroke-linecap="round"/>
      ${hairFront(look.hair, look.hairColor)}
      ${accessory(look.accessory)}
      ${
        studying
          ? `<rect x="88" y="192" width="44" height="9" rx="4" fill="#FFF6D8" stroke="${OUT}" stroke-width="2.4"/><rect x="126" y="182" width="6" height="20" rx="2" fill="#FF8A4C" stroke="${OUT}" stroke-width="2"/>`
          : ""
      }
    </svg>
  `;
}
