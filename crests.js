// Escudos SVG ligeros y de alto contraste (funcionan al instante sin internet lento ni enlaces rotos)
window.getTeamCrestSvg = function (teamName) {
  const name = String(teamName || "");
  const k = name.toLowerCase();

  let h = 0;
  for (let i = 0; i < k.length; i++) h = ((h << 5) - h + k.charCodeAt(i)) | 0;
  const uid = Math.abs(h);

  const shield = (inner, stroke = "#0f172a") =>
    `<svg viewBox="0 0 40 44" class="crest-svg" aria-hidden="true">
      <defs><clipPath id="sc-${uid}"><path d="M4 5 L20 2 L36 5 L36 22 C36 33 20 41 20 41 C20 41 4 33 4 22 Z"/></clipPath></defs>
      <g clip-path="url(#sc-${uid})">${inner}</g>
      <path d="M4 5 L20 2 L36 5 L36 22 C36 33 20 41 20 41 C20 41 4 33 4 22 Z" fill="none" stroke="${stroke}" stroke-width="2.2"/>
    </svg>`;

  const circle = (inner, stroke = "#0f172a") =>
    `<svg viewBox="0 0 40 40" class="crest-svg" aria-hidden="true">
      <defs><clipPath id="cc-${uid}"><circle cx="20" cy="20" r="17.5"/></clipPath></defs>
      <g clip-path="url(#cc-${uid})">${inner}</g>
      <circle cx="20" cy="20" r="17.5" fill="none" stroke="${stroke}" stroke-width="2.2"/>
    </svg>`;

  // Liga MX
  if (k.includes("toluca")) {
    return shield(`<rect width="40" height="44" fill="#dc2626"/><rect y="13" width="40" height="14" fill="#fff"/><text x="20" y="23.5" text-anchor="middle" font-size="10.5" font-weight="900" fill="#b91c1c" font-family="sans-serif">TOL</text><polygon points="20,4 22,9 18,9" fill="#facc15"/>`, "#991b1b");
  }
  if (k.includes("cruz azul")) {
    return circle(`<circle cx="20" cy="20" r="18" fill="#1d4ed8"/><circle cx="20" cy="20" r="13.5" fill="#fff"/><circle cx="20" cy="20" r="11" fill="#dc2626"/><rect x="17.2" y="11.5" width="5.6" height="17" fill="#fff"/><rect x="11.5" y="17.2" width="17" height="5.6" fill="#fff"/>`, "#1e3a8a");
  }
  if (k.includes("monterrey") || k.includes("rayados")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect x="4" width="6.5" height="44" fill="#0f2957"/><rect x="16.8" width="6.5" height="44" fill="#0f2957"/><rect x="29.5" width="6.5" height="44" fill="#0f2957"/><rect y="14" width="40" height="11" fill="#0f2957"/><text x="20" y="22.5" text-anchor="middle" font-size="9" font-weight="900" fill="#fff" font-family="sans-serif">MTY</text>`, "#0f2957");
  }
  if (k.includes("guadalajara") || k.includes("chivas")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect x="4" y="11" width="6" height="33" fill="#dc2626"/><rect x="17" y="11" width="6" height="33" fill="#dc2626"/><rect x="30" y="11" width="6" height="33" fill="#dc2626"/><rect width="40" height="12" fill="#1d4ed8"/><text x="20" y="10" text-anchor="middle" font-size="8" font-weight="900" fill="#facc15" font-family="sans-serif">★ ★ ★</text>`, "#1e3a8a");
  }
  if (k.includes("américa") || k.includes("america")) {
    return circle(`<circle cx="20" cy="20" r="18" fill="#facc15"/><circle cx="20" cy="20" r="13.5" fill="#1e3a8a"/><text x="20" y="24" text-anchor="middle" font-size="11" font-weight="900" fill="#facc15" font-family="sans-serif">CA</text>`, "#b91c1c");
  }
  if (k.includes("tigres")) {
    return shield(`<rect width="40" height="44" fill="#facc15"/><rect y="14" width="40" height="13" fill="#1d4ed8"/><text x="20" y="24" text-anchor="middle" font-size="9.5" font-weight="900" fill="#facc15" font-family="sans-serif">TIG</text>`, "#1e3a8a");
  }
  if (k.includes("pumas")) {
    return shield(`<rect width="40" height="44" fill="#1e3a8a"/><circle cx="20" cy="22" r="10" fill="#eab308"/><text x="20" y="25.5" text-anchor="middle" font-size="8.5" font-weight="900" fill="#1e3a8a" font-family="sans-serif">UNAM</text>`, "#ca8a04");
  }
  if (k.includes("león") || k.includes("leon")) {
    return shield(`<rect width="40" height="44" fill="#15803d"/><rect y="14" width="40" height="13" fill="#facc15"/><text x="20" y="24" text-anchor="middle" font-size="9.5" font-weight="900" fill="#14532d" font-family="sans-serif">LEO</text>`, "#14532d");
  }
  if (k.includes("pachuca")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect x="6" width="7" height="44" fill="#1d4ed8"/><rect x="27" width="7" height="44" fill="#1d4ed8"/><rect y="15" width="40" height="11" fill="#1e3a8a"/><text x="20" y="23.5" text-anchor="middle" font-size="9" font-weight="900" fill="#fff" font-family="sans-serif">PAC</text>`, "#1e3a8a");
  }
  if (k.includes("atlas")) {
    return shield(`<rect width="20" height="44" fill="#dc2626"/><rect x="20" width="20" height="44" fill="#111827"/><text x="20" y="26" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" font-family="sans-serif">A</text>`, "#111827");
  }
  if (k.includes("necaxa")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect x="4" width="6.5" height="44" fill="#dc2626"/><rect x="16.8" width="6.5" height="44" fill="#dc2626"/><rect x="29.5" width="6.5" height="44" fill="#dc2626"/><rect width="40" height="11" fill="#dc2626"/><text x="20" y="9" text-anchor="middle" font-size="7.5" font-weight="900" fill="#facc15" font-family="sans-serif">★ ★ ★</text><rect y="16" width="40" height="11" fill="#b91c1c"/><text x="20" y="24.5" text-anchor="middle" font-size="9" font-weight="900" fill="#fff" font-family="sans-serif">NEC</text>`, "#991b1b");
  }
  if (k.includes("morelia")) {
    return shield(`<rect width="40" height="44" fill="#facc15"/><polygon points="2,6 13,6 38,31 38,40 27,40 2,15" fill="#dc2626"/><rect y="15" width="40" height="11" fill="#b91c1c"/><text x="20" y="23.5" text-anchor="middle" font-size="9" font-weight="900" fill="#facc15" font-family="sans-serif">MOR</text>`, "#b91c1c");
  }
  if (k.includes("tijuana") || k.includes("xolos")) {
    return shield(`<rect width="40" height="44" fill="#111827"/><polygon points="0,0 40,0 20,24" fill="#dc2626"/><rect y="15" width="40" height="12" fill="#dc2626"/><text x="20" y="24" text-anchor="middle" font-size="9" font-weight="900" fill="#fff" font-family="sans-serif">XOL</text>`, "#991b1b");
  }
  if (k.includes("puebla")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><polygon points="2,6 13,6 38,31 38,40 27,40 2,15" fill="#0284c7"/><rect y="15" width="40" height="11" fill="#0369a1"/><text x="20" y="23.5" text-anchor="middle" font-size="9" font-weight="900" fill="#fff" font-family="sans-serif">PUE</text>`, "#0369a1");
  }
  if (k.includes("correcamino")) {
    return shield(`<rect width="40" height="44" fill="#f97316"/><rect y="0" width="40" height="12" fill="#1d4ed8"/><text x="20" y="9.5" text-anchor="middle" font-size="8" font-weight="900" fill="#fff" font-family="sans-serif">UAT</text><rect y="16" width="40" height="12" fill="#fff"/><text x="20" y="25" text-anchor="middle" font-size="9" font-weight="900" fill="#ea580c" font-family="sans-serif">COR</text>`, "#c2410c");
  }

  // España
  if (k.includes("real sociedad")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect x="5" width="6" height="44" fill="#0284c7"/><rect x="17" width="6" height="44" fill="#0284c7"/><rect x="29" width="6" height="44" fill="#0284c7"/><rect width="40" height="11" fill="#facc15"/><text x="20" y="9" text-anchor="middle" font-size="8" font-weight="900" fill="#0369a1" font-family="sans-serif">RSO</text>`, "#0369a1");
  }
  if (k.includes("real madrid")) {
    return circle(`<circle cx="20" cy="20" r="18" fill="#fff"/><path d="M5 10 L35 30 L30 36 L2 16 Z" fill="#6366f1"/><circle cx="20" cy="20" r="14" fill="none" stroke="#eab308" stroke-width="2.5"/><text x="20" y="24" text-anchor="middle" font-size="11" font-weight="900" fill="#1e293b" font-family="serif">RMA</text>`, "#ca8a04");
  }
  if (k.includes("barcelona")) {
    return shield(`<rect width="20" height="18" fill="#fff"/><rect x="8.5" width="3" height="18" fill="#dc2626"/><rect y="7.5" width="20" height="3" fill="#dc2626"/><rect x="20" width="20" height="18" fill="#facc15"/><rect x="24" width="3" height="18" fill="#dc2626"/><rect x="30" width="3" height="18" fill="#dc2626"/><rect y="18" width="40" height="5" fill="#facc15"/><rect y="23" width="40" height="21" fill="#1d4ed8"/><rect x="9" y="23" width="6" height="21" fill="#b91c1c"/><rect x="25" y="23" width="6" height="21" fill="#b91c1c"/>`, "#ca8a04");
  }
  if (k.includes("atlético") || k.includes("atletico") || k.includes("atlet") || k.includes("alt madrid")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect x="4" width="6.5" height="44" fill="#dc2626"/><rect x="16.8" width="6.5" height="44" fill="#dc2626"/><rect x="29.5" width="6.5" height="44" fill="#dc2626"/><polygon points="0,0 25,0 0,24" fill="#1e3a8a"/><text x="8.5" y="13" text-anchor="middle" font-size="8" font-weight="900" fill="#fff" font-family="sans-serif">★</text>`, "#1e3a8a");
  }
  if (k.includes("betis")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect x="5" width="6.5" height="44" fill="#16a34a"/><rect x="17" width="6.5" height="44" fill="#16a34a"/><rect x="29" width="6.5" height="44" fill="#16a34a"/><rect y="14" width="40" height="11" fill="#15803d"/><text x="20" y="22.5" text-anchor="middle" font-size="8.5" font-weight="900" fill="#fff" font-family="sans-serif">BET</text>`, "#15803d");
  }
  if (k.includes("villarreal")) {
    return shield(`<rect width="40" height="44" fill="#facc15"/><rect y="14" width="40" height="12" fill="#1d4ed8"/><text x="20" y="23" text-anchor="middle" font-size="9" font-weight="900" fill="#facc15" font-family="sans-serif">VIL</text>`, "#1e3a8a");
  }
  if (k.includes("rayo") || k.includes("vallecan")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><polygon points="2,6 10,6 38,34 38,40 30,40 2,12" fill="#dc2626"/><text x="20" y="24" text-anchor="middle" font-size="9.5" font-weight="900" fill="#111827" stroke="#fff" stroke-width="0.6" font-family="sans-serif">RVM</text>`, "#dc2626");
  }
  if (k.includes("valencia")) {
    return shield(`<rect width="40" height="14" fill="#111827"/><path d="M8 9 Q14 4 20 8 Q26 4 32 9 Q26 11 20 10 Q14 11 8 9 Z" fill="#f97316"/><rect y="14" width="40" height="12" fill="#f97316"/><text x="20" y="23" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fff" font-family="sans-serif">VCF</text><rect y="26" width="40" height="18" fill="#facc15"/><rect x="10" y="26" width="5" height="18" fill="#dc2626"/><rect x="25" y="26" width="5" height="18" fill="#dc2626"/>`, "#111827");
  }
  if (k.includes("espanyol")) {
    return circle(`<circle cx="20" cy="20" r="18" fill="#fff"/><rect x="6" width="6" height="40" fill="#0284c7"/><rect x="17" width="6" height="40" fill="#0284c7"/><rect x="28" width="6" height="40" fill="#0284c7"/><circle cx="20" cy="20" r="17.5" fill="none" stroke="#dc2626" stroke-width="3.2"/><rect x="5" y="14.5" width="30" height="11" rx="3" fill="#0369a1"/><text x="20" y="22.5" text-anchor="middle" font-size="8" font-weight="900" fill="#facc15" font-family="sans-serif">RCDE</text>`, "#ca8a04");
  }
  if (k.includes("osasuna")) {
    return shield(`<rect width="40" height="44" fill="#b91c1c"/><rect y="0" width="40" height="11" fill="#facc15"/><text x="20" y="9" text-anchor="middle" font-size="8" font-weight="900" fill="#1e3a8a" font-family="sans-serif">♛</text><rect y="27" width="40" height="17" fill="#1e3a8a"/><text x="20" y="23" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fff" font-family="sans-serif">OSA</text>`, "#1e3a8a");
  }
  if (k.includes("celta")) {
    return shield(`<rect width="40" height="44" fill="#7dd3fc"/><rect x="18" y="6" width="4" height="32" fill="#dc2626"/><rect x="10" y="14" width="20" height="4" fill="#dc2626"/><rect y="25" width="40" height="10" fill="#0369a1"/><text x="20" y="32.5" text-anchor="middle" font-size="8.5" font-weight="900" fill="#fff" font-family="sans-serif">CEL</text>`, "#0284c7");
  }
  if (k.includes("athletic")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect x="4" width="6.5" height="44" fill="#dc2626"/><rect x="16.8" width="6.5" height="44" fill="#dc2626"/><rect x="29.5" width="6.5" height="44" fill="#dc2626"/><rect width="20" height="15" fill="#111827"/><text x="10" y="11" text-anchor="middle" font-size="7.5" font-weight="900" fill="#facc15" font-family="sans-serif">AC</text><rect y="22" width="40" height="10" fill="#111827"/><text x="20" y="29.5" text-anchor="middle" font-size="8.5" font-weight="900" fill="#fff" font-family="sans-serif">ATH</text>`, "#111827");
  }
  if (k.includes("levante")) {
    return shield(`<rect width="40" height="44" fill="#1e3a8a"/><rect x="4" width="7" height="44" fill="#b91c1c"/><rect x="16.5" width="7" height="44" fill="#b91c1c"/><rect x="29" width="7" height="44" fill="#b91c1c"/><rect width="40" height="11" fill="#111827"/><text x="20" y="9" text-anchor="middle" font-size="8" font-weight="900" fill="#facc15" font-family="sans-serif">★</text><rect y="16" width="40" height="11" fill="#1e3a8a"/><text x="20" y="24.5" text-anchor="middle" font-size="9" font-weight="900" fill="#facc15" font-family="sans-serif">LUD</text>`, "#1e3a8a");
  }
  if (k.includes("sevilla")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect x="4" y="22" width="6.5" height="22" fill="#dc2626"/><rect x="16.8" y="22" width="6.5" height="22" fill="#dc2626"/><rect x="29.5" y="22" width="6.5" height="22" fill="#dc2626"/><rect y="13" width="40" height="11" fill="#dc2626"/><text x="20" y="21.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#facc15" font-family="sans-serif">SFC</text>`, "#b91c1c");
  }

  // Premier League
  if (k.includes("chelsea")) {
    return circle(`<circle cx="20" cy="20" r="18" fill="#1d4ed8"/><circle cx="20" cy="20" r="13" fill="#fff"/><circle cx="20" cy="20" r="10.5" fill="#1d4ed8"/><text x="20" y="23.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#facc15" font-family="sans-serif">CFC</text>`, "#1e3a8a");
  }
  if (k.includes("crystal")) {
    return shield(`<rect width="40" height="44" fill="#1d4ed8"/><rect x="8" width="8" height="44" fill="#dc2626"/><rect x="24" width="8" height="44" fill="#dc2626"/><rect y="14" width="40" height="12" fill="#0f172a" opacity="0.85"/><text x="20" y="23" text-anchor="middle" font-size="9" font-weight="900" fill="#facc15" font-family="sans-serif">CRY</text>`, "#1e3a8a");
  }
  if (k.includes("liverpool")) {
    return shield(`<rect width="40" height="44" fill="#c8102e"/><rect width="40" height="11" fill="#0f766e"/><text x="20" y="9" text-anchor="middle" font-size="7.5" font-weight="900" fill="#fff" font-family="sans-serif">YNWA</text><text x="20" y="28" text-anchor="middle" font-size="11" font-weight="900" fill="#fde047" font-family="sans-serif">LFC</text>`, "#991b1b");
  }
  if (k.includes("sunderland")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect x="4" width="6.5" height="44" fill="#dc2626"/><rect x="16.8" width="6.5" height="44" fill="#dc2626"/><rect x="29.5" width="6.5" height="44" fill="#dc2626"/><rect y="14" width="40" height="11" fill="#0f172a"/><text x="20" y="22.5" text-anchor="middle" font-size="8.5" font-weight="900" fill="#facc15" font-family="sans-serif">SAFC</text>`, "#0f172a");
  }
  if (k.includes("city")) {
    return circle(`<circle cx="20" cy="20" r="18" fill="#60a5fa"/><circle cx="20" cy="20" r="13.5" fill="#fff"/><circle cx="20" cy="20" r="10.5" fill="#38bdf8"/><text x="20" y="23.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0f172a" font-family="sans-serif">MCI</text>`, "#0284c7");
  }
  if (k.includes("leeds") || k.includes("ledds")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect width="40" height="12" fill="#1d4ed8"/><rect y="12" width="40" height="6" fill="#facc15"/><text x="20" y="31" text-anchor="middle" font-size="9.5" font-weight="900" fill="#1e3a8a" font-family="sans-serif">LUFC</text>`, "#1e3a8a");
  }
  if (k.includes("bournemouth") || k.includes("bornemotuh") || k.includes("bourmemout")) {
    return shield(`<rect width="40" height="44" fill="#111827"/><rect x="5" width="7" height="44" fill="#dc2626"/><rect x="17" width="7" height="44" fill="#dc2626"/><rect x="29" width="7" height="44" fill="#dc2626"/><rect y="15" width="40" height="11" fill="#111827"/><text x="20" y="23.5" text-anchor="middle" font-size="8.5" font-weight="900" fill="#fff" font-family="sans-serif">BOU</text>`, "#991b1b");
  }
  if (k.includes("brighton")) {
    return circle(`<circle cx="20" cy="20" r="18" fill="#0284c7"/><circle cx="20" cy="20" r="13" fill="#fff"/><text x="20" y="23.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0369a1" font-family="sans-serif">BHA</text>`, "#0369a1");
  }
  if (k.includes("aston villa")) {
    return shield(`<rect width="40" height="44" fill="#7c1d3d"/><rect width="40" height="13" fill="#7dd3fc"/><text x="20" y="10" text-anchor="middle" font-size="8" font-weight="900" fill="#7c1d3d" font-family="sans-serif">AVFC</text><text x="20" y="29" text-anchor="middle" font-size="13" font-weight="900" fill="#facc15" font-family="sans-serif">★</text>`, "#7c1d3d");
  }
  if (k.includes("everton")) {
    return shield(`<rect width="40" height="44" fill="#1d4ed8"/><polygon points="15,28 20,10 25,28" fill="#fff"/><rect x="13" y="27" width="14" height="4" fill="#facc15"/><text x="20" y="38" text-anchor="middle" font-size="7.5" font-weight="900" fill="#fff" font-family="sans-serif">EFC</text>`, "#1e3a8a");
  }
  if (k.includes("brentford")) {
    return circle(`<circle cx="20" cy="20" r="18" fill="#dc2626"/><circle cx="20" cy="20" r="13" fill="#fff"/><text x="20" y="23.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#b91c1c" font-family="sans-serif">BRE</text>`, "#991b1b");
  }
  if (k.includes("arsenal")) {
    return shield(`<rect width="40" height="44" fill="#dc2626"/><rect width="40" height="11" fill="#1e3a8a"/><text x="20" y="9" text-anchor="middle" font-size="8" font-weight="900" fill="#facc15" font-family="sans-serif">ARS</text><rect x="10" y="20" width="19" height="4.5" rx="2" fill="#facc15"/><circle cx="15" cy="26" r="3.5" fill="none" stroke="#fff" stroke-width="2"/>`, "#ca8a04");
  }
  if (k.includes("newcastle")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect x="5" width="6.5" height="44" fill="#0f172a"/><rect x="16.8" width="6.5" height="44" fill="#0f172a"/><rect x="28.5" width="6.5" height="44" fill="#0f172a"/><rect y="15" width="40" height="11" fill="#0f172a"/><text x="20" y="23.5" text-anchor="middle" font-size="8.5" font-weight="900" fill="#facc15" font-family="sans-serif">NEW</text>`, "#0f172a");
  }
  if (k.includes("united") || k.includes("manch unite")) {
    return shield(`<rect width="40" height="44" fill="#dc2626"/><rect width="40" height="12" fill="#facc15"/><text x="20" y="9.5" text-anchor="middle" font-size="8" font-weight="900" fill="#b91c1c" font-family="sans-serif">MUFC</text><text x="20" y="29" text-anchor="middle" font-size="12" font-weight="900" fill="#facc15" font-family="sans-serif">🔱</text>`, "#991b1b");
  }
  if (k.includes("tottenham")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect y="28" width="40" height="16" fill="#0f2957"/><text x="20" y="22" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0f2957" font-family="sans-serif">TOT</text>`, "#0f2957");
  }
  if (k.includes("nottingham") || k.includes("nottngham") || k.includes("forest")) {
    return shield(`<rect width="40" height="44" fill="#dd0000"/><text x="20" y="10" text-anchor="middle" font-size="7.5" font-weight="900" fill="#facc15" font-family="sans-serif">★ ★</text><circle cx="20" cy="18" r="6" fill="#fff"/><rect x="18.2" y="21" width="3.6" height="8" fill="#fff"/><text x="20" y="36.5" text-anchor="middle" font-size="7.5" font-weight="900" fill="#fff" font-family="sans-serif">NFFC</text>`, "#991b1b");
  }
  if (k.includes("fulham")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect x="20" width="20" height="44" fill="#111827"/><rect y="14" width="40" height="12" fill="#dc2626"/><text x="20" y="23.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fff" font-family="sans-serif">FFC</text>`, "#111827");
  }
  if (k.includes("coventry")) {
    return shield(`<rect width="40" height="44" fill="#38bdf8"/><rect width="40" height="11" fill="#0284c7"/><text x="20" y="9" text-anchor="middle" font-size="7.5" font-weight="900" fill="#fff" font-family="sans-serif">SKY BLUES</text><rect y="16" width="40" height="12" fill="#0369a1"/><text x="20" y="25" text-anchor="middle" font-size="9" font-weight="900" fill="#fff" font-family="sans-serif">CCFC</text>`, "#0369a1");
  }

  // Europa / Internacional (Media Semana)
  if (k.includes("palmeiras")) {
    return circle(`<circle cx="20" cy="20" r="18" fill="#006437"/><circle cx="20" cy="20" r="13.5" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="20" cy="20" r="10.5" fill="#047857"/><text x="20" y="12.5" text-anchor="middle" font-size="6.5" font-weight="900" fill="#fff" font-family="sans-serif">★</text><text x="20" y="25" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff" font-family="sans-serif">SEP</text>`, "#004d2a");
  }
  if (k.includes("psg") || k.includes("paris")) {
    return circle(`<circle cx="20" cy="20" r="18" fill="#004170"/><circle cx="20" cy="20" r="13" fill="none" stroke="#fff" stroke-width="1.4"/><path d="M20 9 L26 27 L22.5 27 L20 19 L17.5 27 L14 27 Z" fill="#da291c"/><rect x="15.5" y="21.5" width="9" height="2" fill="#da291c"/><text x="20" y="34" text-anchor="middle" font-size="7.5" font-weight="900" fill="#fff" font-family="sans-serif">PSG</text>`, "#002b4c");
  }
  if (k.includes("napoli")) {
    return circle(`<circle cx="20" cy="20" r="18" fill="#003c82"/><circle cx="20" cy="20" r="13.5" fill="#009fe3"/><text x="20" y="26.5" text-anchor="middle" font-size="18" font-weight="900" fill="#fff" font-family="sans-serif">N</text>`, "#002a5c");
  }
  if (k.includes("bruja") || k.includes("brugge")) {
    return shield(`<rect width="40" height="44" fill="#0f172a"/><rect x="5" width="7" height="44" fill="#0066b3"/><rect x="16.5" width="7" height="44" fill="#0066b3"/><rect x="28" width="7" height="44" fill="#0066b3"/><rect width="40" height="10" fill="#facc15"/><text x="20" y="8.5" text-anchor="middle" font-size="7.5" font-weight="900" fill="#0f172a" font-family="sans-serif">♛</text><rect y="15" width="40" height="11" fill="#0f172a" opacity="0.9"/><text x="20" y="23.5" text-anchor="middle" font-size="8.5" font-weight="900" fill="#fff" font-family="sans-serif">FCB</text>`, "#0f172a");
  }
  if (k.includes("leipzig") || k.includes("leibzig")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect width="40" height="12" fill="#dd0741"/><text x="20" y="9.5" text-anchor="middle" font-size="8" font-weight="900" fill="#fff" font-family="sans-serif">RBL</text><circle cx="20" cy="23" r="6.5" fill="#facc15"/><path d="M8 23 L16 20 L15 26 Z" fill="#dd0741"/><path d="M32 23 L24 20 L25 26 Z" fill="#dd0741"/>`, "#b91c1c");
  }
  if (k.includes("como")) {
    return shield(`<rect width="40" height="44" fill="#0057a8"/><path d="M0 24 Q10 19 20 24 T40 24 L40 31 Q30 26 20 31 T0 31 Z" fill="#fff"/><text x="20" y="18" text-anchor="middle" font-size="8.5" font-weight="900" fill="#fff" font-family="sans-serif">COMO</text><text x="20" y="38" text-anchor="middle" font-size="7" font-weight="900" fill="#facc15" font-family="sans-serif">1907</text>`, "#003d7a");
  }
  if (k.includes("borussia") || k.includes("dortmund")) {
    return circle(`<circle cx="20" cy="20" r="18" fill="#fde100"/><circle cx="20" cy="20" r="14.5" fill="none" stroke="#111827" stroke-width="1.8"/><text x="20" y="20" text-anchor="middle" font-size="11" font-weight="900" fill="#111827" font-family="sans-serif">BVB</text><text x="20" y="30" text-anchor="middle" font-size="8.5" font-weight="900" fill="#111827" font-family="sans-serif">09</text>`, "#111827");
  }
  if (k.includes("inter")) {
    return circle(`<circle cx="20" cy="20" r="18" fill="#111827"/><circle cx="20" cy="20" r="14" fill="#010e80"/><circle cx="20" cy="20" r="11.5" fill="none" stroke="#fff" stroke-width="1.4"/><text x="20" y="24.5" text-anchor="middle" font-size="12.5" font-weight="900" fill="#fff" font-family="sans-serif">IM</text>`, "#111827");
  }
  if (k.includes("porto")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect x="4" width="7" height="44" fill="#00428c"/><rect x="16.5" width="7" height="44" fill="#00428c"/><rect x="29" width="7" height="44" fill="#00428c"/><rect width="40" height="10" fill="#facc15"/><text x="20" y="8.5" text-anchor="middle" font-size="7.5" font-weight="900" fill="#00428c" font-family="sans-serif">♛</text><rect y="15" width="40" height="11" fill="#00428c"/><text x="20" y="23.5" text-anchor="middle" font-size="8.5" font-weight="900" fill="#fff" font-family="sans-serif">FCP</text>`, "#003066");
  }
  if (k.includes("psv")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect x="4" width="6.5" height="44" fill="#ed1c24"/><rect x="16.8" width="6.5" height="44" fill="#ed1c24"/><rect x="29.5" width="6.5" height="44" fill="#ed1c24"/><rect y="14" width="40" height="12" fill="#facc15"/><text x="20" y="23.5" text-anchor="middle" font-size="10.5" font-weight="900" fill="#111827" font-family="sans-serif">PSV</text>`, "#b91c1c");
  }
  if (k.includes("lazio")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect x="5" width="7" height="44" fill="#87d8f7"/><rect x="16.5" width="7" height="44" fill="#87d8f7"/><rect x="28" width="7" height="44" fill="#87d8f7"/><rect width="40" height="11" fill="#eab308"/><text x="20" y="9" text-anchor="middle" font-size="8" font-weight="900" fill="#0f2957" font-family="sans-serif">★</text><rect y="16" width="40" height="11" fill="#0f2957"/><text x="20" y="24.5" text-anchor="middle" font-size="9" font-weight="900" fill="#fff" font-family="sans-serif">SSL</text>`, "#0284c7");
  }
  if (k.includes("roma")) {
    return shield(`<rect width="40" height="22" fill="#f0bc42"/><rect y="22" width="40" height="22" fill="#8e1f2f"/><text x="20" y="16" text-anchor="middle" font-size="9" font-weight="900" fill="#8e1f2f" font-family="sans-serif">ASR</text><text x="20" y="34" text-anchor="middle" font-size="8" font-weight="900" fill="#f0bc42" font-family="sans-serif">1927</text>`, "#8e1f2f");
  }
  if (k.includes("ac milan") || ((k.includes("milan") || k.includes("milán")) && !k.includes("inter"))) {
    return circle(`<circle cx="20" cy="20" r="18" fill="#111827"/><rect x="3" y="0" width="5.5" height="40" fill="#dc2626"/><rect x="12" y="0" width="5.5" height="40" fill="#dc2626"/><rect x="20" y="0" width="20" height="40" fill="#fff"/><rect x="27.5" y="0" width="5" height="40" fill="#dc2626"/><rect x="20" y="17.5" width="20" height="5" fill="#dc2626"/><rect x="4" y="26" width="32" height="9" fill="#111827"/><text x="20" y="33" text-anchor="middle" font-size="7.5" font-weight="900" fill="#facc15" font-family="sans-serif">ACM</text>`, "#111827");
  }
  if (k.includes("juventus") || k.includes("juve")) {
    return shield(`<rect width="40" height="44" fill="#fff"/><rect x="4" width="6.5" height="44" fill="#111827"/><rect x="16.8" width="6.5" height="44" fill="#111827"/><rect x="29.5" width="6.5" height="44" fill="#111827"/><rect y="14" width="40" height="12" fill="#111827"/><text x="20" y="23.5" text-anchor="middle" font-size="10" font-weight="900" fill="#facc15" font-family="sans-serif">JUV</text>`, "#111827");
  }
  if (k.includes("atalanta")) {
    return circle(`<circle cx="20" cy="20" r="18" fill="#111827"/><rect x="5" width="6" height="40" fill="#1d4ed8"/><rect x="17" width="6" height="40" fill="#1d4ed8"/><rect x="29" width="6" height="40" fill="#1d4ed8"/><rect x="3" y="14" width="34" height="12" fill="#111827"/><text x="20" y="23" text-anchor="middle" font-size="9.5" font-weight="900" fill="#facc15" font-family="sans-serif">ATA</text>`, "#ca8a04");
  }
  if (k.includes("fiorentina") || k.includes("viola")) {
    return shield(`<rect width="40" height="44" fill="#6d28d9"/><polygon points="20,4 34,20 20,38 6,20" fill="#fff" stroke="#facc15" stroke-width="1.5"/><text x="20" y="23.5" text-anchor="middle" font-size="9.5" font-weight="900" fill="#dc2626" font-family="sans-serif">ACF</text>`, "#5b21b6");
  }
  if (k.includes("bolonia") || k.includes("bologna")) {
    return shield(`<rect width="40" height="44" fill="#1e3a8a"/><rect x="4" y="13" width="7" height="31" fill="#dc2626"/><rect x="16.5" y="13" width="7" height="31" fill="#dc2626"/><rect x="29" y="13" width="7" height="31" fill="#dc2626"/><rect width="40" height="13" fill="#fff"/><rect x="18" y="2" width="4" height="10" fill="#dc2626"/><rect x="13" y="5.5" width="14" height="3" fill="#dc2626"/><rect y="20" width="40" height="11" fill="#0f172a" opacity="0.9"/><text x="20" y="28.5" text-anchor="middle" font-size="9" font-weight="900" fill="#facc15" font-family="sans-serif">BFC</text>`, "#1e3a8a");
  }

  // Escudo automático para cualquier equipo nuevo que agregue Nolo en el futuro
  const palette = ["#1d4ed8", "#dc2626", "#15803d", "#7c3aed", "#0369a1", "#b45309", "#0f766e"];
  const bg = palette[uid % palette.length];
  const abbr = name.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g, "").slice(0, 3).toUpperCase() || "EQ";
  return shield(`<rect width="40" height="44" fill="${bg}"/><rect y="0" width="40" height="10" fill="rgba(255,255,255,0.22)"/><text x="20" y="27" text-anchor="middle" font-size="11" font-weight="900" fill="#fff" font-family="sans-serif">${abbr}</text>`, "#0f172a");
};
