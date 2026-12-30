function hairBack(style, color) {
  if (style === "long") {
    return `<path d="M48 92 C40 150, 52 188, 70 198 L150 198 C168 188, 180 150, 172 92 C160 70, 60 70, 48 92Z" fill="${color}"/>`;
  }
  if (style === "bob") {
    return `<path d="M52 100 C46 140, 58 158, 78 162 L142 162 C162 158, 174 140, 168 100 C150 78, 70 78, 52 100Z" fill="${color}"/>`;
  }
  if (style === "curly") {
    return `
      <circle cx="62" cy="108" r="22" fill="${color}"/>
      <circle cx="158" cy="108" r="22" fill="${color}"/>
      <circle cx="70" cy="138" r="20" fill="${color}"/>
      <circle cx="150" cy="138" r="20" fill="${color}"/>
    `;
  }
  if (style === "puffs") {
    return `
      <circle cx="52" cy="78" r="26" fill="${color}"/>
      <circle cx="168" cy="78" r="26" fill="${color}"/>
    `;
  }
  return "";
}

function hairFront(style, color) {
  if (style === "short") {
    return `<path d="M62 86 C70 48, 150 48, 158 86 C150 70, 132 64, 110 66 C88 64, 70 72, 62 86Z" fill="${color}"/>`;
  }
  if (style === "bob") {
    return `<path d="M58 92 C64 46, 156 46, 162 92 C148 70, 128 64, 110 66 C90 64, 72 72, 58 92Z" fill="${color}"/>`;
  }
  if (style === "puffs") {
    return `<path d="M64 88 C74 50, 146 50, 156 88 C142 68, 126 62, 110 64 C92 62, 76 70, 64 88Z" fill="${color}"/>`;
  }
  if (style === "bun") {
    return `
      <circle cx="110" cy="42" r="22" fill="${color}"/>
      <path d="M62 88 C72 50, 148 50, 158 88 C144 68, 128 62, 110 64 C90 62, 74 70, 62 88Z" fill="${color}"/>
    `;
  }
  if (style === "long") {
    return `<path d="M58 90 C66 46, 154 46, 162 90 C146 68, 128 62, 110 64 C90 62, 72 70, 58 90Z" fill="${color}"/>`;
  }
  return `
    <circle cx="78" cy="70" r="16" fill="${color}"/>
    <circle cx="110" cy="58" r="18" fill="${color}"/>
    <circle cx="142" cy="70" r="16" fill="${color}"/>
    <path d="M64 90 C74 58, 146 58, 156 90 C140 74, 126 70, 110 72 C92 70, 76 76, 64 90Z" fill="${color}"/>
  `;
}

function accessory(kind) {
  if (kind === "glasses") {
    return `
      <circle cx="90" cy="108" r="14" fill="none" stroke="#2B2D42" stroke-width="4"/>
      <circle cx="130" cy="108" r="14" fill="none" stroke="#2B2D42" stroke-width="4"/>
      <path d="M104 108 H116" stroke="#2B2D42" stroke-width="4"/>
    `;
  }
  if (kind === "bow") {
    return `
      <path d="M146 62 L168 50 L164 74 Z" fill="#FF5D8F"/>
      <path d="M146 62 L168 78 L160 52 Z" fill="#FF8FB3"/>
      <circle cx="146" cy="62" r="6" fill="#FFD166"/>
    `;
  }
  if (kind === "headphones") {
    return `
      <path d="M62 108 C62 62, 158 62, 158 108" fill="none" stroke="#2B2D42" stroke-width="8"/>
      <rect x="50" y="100" width="18" height="28" rx="8" fill="#4C6FFF"/>
      <rect x="152" y="100" width="18" height="28" rx="8" fill="#4C6FFF"/>
    `;
  }
  if (kind === "hat") {
    return `
      <ellipse cx="110" cy="78" rx="58" ry="12" fill="#FF8A4C"/>
      <path d="M74 78 C78 42, 142 42, 146 78 Z" fill="#FFB703"/>
    `;
  }
  return "";
}

export function characterSVG(look, pose = "stand") {
  const sitting = pose === "sit" || pose === "study";
  const studying = pose === "study";
  const bodyY = sitting ? 150 : 158;
  const viewBox = sitting ? "0 0 220 230" : "0 0 220 290";
  const leg = sitting
    ? `
      <rect x="70" y="198" width="34" height="18" rx="9" fill="${look.pants}"/>
      <rect x="116" y="198" width="34" height="18" rx="9" fill="${look.pants}"/>
      <ellipse cx="78" cy="214" rx="16" ry="8" fill="${look.skin}"/>
      <ellipse cx="142" cy="214" rx="16" ry="8" fill="${look.skin}"/>
    `
    : `
      <rect x="86" y="214" width="20" height="52" rx="10" fill="${look.pants}"/>
      <rect x="114" y="214" width="20" height="52" rx="10" fill="${look.pants}"/>
      <ellipse cx="96" cy="268" rx="16" ry="8" fill="${look.skin}"/>
      <ellipse cx="124" cy="268" rx="16" ry="8" fill="${look.skin}"/>
    `;

  const arms = studying
    ? `
      <rect x="58" y="${bodyY + 8}" width="18" height="46" rx="9" fill="${look.shirt}" transform="rotate(28 67 ${bodyY + 8})"/>
      <rect x="144" y="${bodyY + 8}" width="18" height="46" rx="9" fill="${look.shirt}" transform="rotate(-28 153 ${bodyY + 8})"/>
    `
    : sitting
      ? `
      <rect x="54" y="${bodyY + 10}" width="18" height="40" rx="9" fill="${look.shirt}" transform="rotate(18 63 ${bodyY + 10})"/>
      <rect x="148" y="${bodyY + 10}" width="18" height="40" rx="9" fill="${look.shirt}" transform="rotate(-18 157 ${bodyY + 10})"/>
    `
      : `
      <rect x="52" y="${bodyY + 6}" width="18" height="54" rx="9" fill="${look.shirt}"/>
      <rect x="150" y="${bodyY + 6}" width="18" height="54" rx="9" fill="${look.shirt}"/>
      <circle cx="61" cy="${bodyY + 62}" r="10" fill="${look.skin}"/>
      <circle cx="159" cy="${bodyY + 62}" r="10" fill="${look.skin}"/>
    `;

  return `
    <svg class="character-svg pose-${pose}" viewBox="${viewBox}" aria-hidden="true">
      <ellipse cx="110" cy="${sitting ? 222 : 276}" rx="46" ry="8" fill="rgba(43,45,66,0.12)"/>
      ${hairBack(look.hair, look.hairColor)}
      ${leg}
      <rect x="74" y="${bodyY}" width="72" height="64" rx="28" fill="${look.shirt}"/>
      ${arms}
      <circle cx="110" cy="108" r="52" fill="${look.skin}"/>
      <ellipse cx="78" cy="118" rx="10" ry="6" fill="#FF9AA2" opacity="0.7"/>
      <ellipse cx="142" cy="118" rx="10" ry="6" fill="#FF9AA2" opacity="0.7"/>
      <circle cx="92" cy="108" r="7" fill="#2B2D42"/>
      <circle cx="128" cy="108" r="7" fill="#2B2D42"/>
      <circle cx="94" cy="106" r="2.4" fill="#fff"/>
      <circle cx="130" cy="106" r="2.4" fill="#fff"/>
      <path d="M98 128 Q110 138 122 128" fill="none" stroke="#2B2D42" stroke-width="3.5" stroke-linecap="round"/>
      ${hairFront(look.hair, look.hairColor)}
      ${accessory(look.accessory)}
      ${
        studying
          ? `<rect x="86" y="198" width="48" height="10" rx="4" fill="#FFF6D8"/><rect x="128" y="188" width="6" height="22" rx="2" fill="#FF8A4C"/>`
          : ""
      }
    </svg>
  `;
}
