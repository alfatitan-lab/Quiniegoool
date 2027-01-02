// Lógica principal de QUINIEGOOOL
// Soporta envío directo por WhatsApp + guardado automático y tablero En Vivo con Google Sheets (Apps Script)

const STORAGE_KEYS = {
  entries: "quiniegoool_local_entries_v1",
  results: "quiniegoool_local_results_v1",
  config: "quiniegoool_local_config_v1",
  myNick: "quiniegoool_my_nick_v1",
  visitorId: "quiniegoool_visitor_id_v1",
  visitSession: "quiniegoool_visit_sent_v1"
};

let state = {
  config: loadInitialConfig(),
  officialResults: [],
  entries: [],
  currentPicks: {},
  savedEntries: [],
  selectedLiveId: null,
  showAllLeaderboard: false,
  adminUnlocked: false,
  cloudMode: false,
  cloudConfigSynced: false,
  visits: null,
  todayKey: "",
  prevSearch: "",
  prevShowAll: false,
  prevSelectedNum: null
};

function getEntryTimestamp(entry) {
  const m = /^q-(\d+)-/.exec(String((entry && entry.id) || ""));
  if (m) return Number(m[1]) || 0;
  if (entry && entry.createdTs) return Number(entry.createdTs) || 0;
  if (entry && entry.createdAt) {
    const t = Date.parse(String(entry.createdAt).replace(" ", "T"));
    if (!Number.isNaN(t)) return t;
  }
  return 0;
}

function buildMergedEntries(extraEntries) {
  const base = window.QUINIEGOOOL_CONFIG || {};
  const seed = Array.isArray(base.seedEntries) ? base.seedEntries : [];
  const paidMap = (state.config && state.config.seedPaidMap) || {};
  const deletedSet = new Set(Array.isArray(state.config && state.config.deletedIds) ? state.config.deletedIds : []);
  const startedAt = Number(state.config.jornadaStartedAt || base.jornadaStartedAt || 0);

  const seedMapped = seed
    .map((s) => ({
      ...s,
      paid: Object.prototype.hasOwnProperty.call(paidMap, s.id) ? !!paidMap[s.id] : !!s.paid
    }))
    .filter((s) => !deletedSet.has(s.id));

  const incoming = Array.isArray(extraEntries) ? extraEntries : [];
  const filteredNew = incoming.filter((e) => {
    if (!e || String(e.id || "").startsWith("seed-")) return false;
    if (!startedAt) return true;
    return getEntryTimestamp(e) >= startedAt;
  });

  // Asignar folios estables antes de filtrar eliminados para no cambiar el número de boleto a nadie
  const renumberedNew = filteredNew
    .map((e, i) => ({
      ...e,
      num: seed.length + i + 1
    }))
    .filter((e) => !deletedSet.has(e.id));

  return [...seedMapped, ...renumberedNew];
}

async function syncConfigToCloud() {
  if (state.cloudMode) {
    await postToCloud({
      action: "updateConfig",
      pin: state.config.adminPin,
      config: stripSeedFromConfig(state.config)
    });
    state.cloudConfigSynced = true;
  } else {
    persistLocalFallback();
  }
}

function stripSeedFromConfig(cfg) {
  const copy = JSON.parse(JSON.stringify(cfg || {}));
  delete copy.seedEntries;
  delete copy.previousArchive;
  delete copy.apiUrl;
  delete copy.adminPin;
  return copy;
}

function loadInitialConfig() {
  const base = JSON.parse(JSON.stringify(window.QUINIEGOOOL_CONFIG));
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.config) || "null");
    if (
      saved &&
      Array.isArray(saved.matches) &&
      saved.matches.length > 0 &&
      !base.apiUrl &&
      saved.jornadaId === base.jornadaId
    ) {
      return { ...base, ...saved, seedEntries: base.seedEntries, jornadaStartedAt: base.jornadaStartedAt };
    }
  } catch (_) {}
  return base;
}

function loadLocalFallbackData() {
  const base = window.QUINIEGOOOL_CONFIG || {};
  try {
    const savedCfg = JSON.parse(localStorage.getItem(STORAGE_KEYS.config) || "null");
    const sameJornada = savedCfg && savedCfg.jornadaId === base.jornadaId;
    const res = sameJornada ? JSON.parse(localStorage.getItem(STORAGE_KEYS.results) || "null") : null;
    state.officialResults = Array.isArray(res) && res.length === state.config.matches.length
      ? res
      : state.config.matches.map((_, i) => (state.config.initialOfficialResults || [])[i] || "");
  } catch (_) {
    state.officialResults = state.config.matches.map(() => "");
  }

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.entries) || "null");
    state.entries = buildMergedEntries(Array.isArray(saved) ? saved : []);
  } catch (_) {
    state.entries = buildMergedEntries([]);
  }
}

function persistLocalFallback() {
  if (state.cloudMode) return;
  try {
    localStorage.setItem(STORAGE_KEYS.results, JSON.stringify(state.officialResults));
    localStorage.setItem(STORAGE_KEYS.entries, JSON.stringify(state.entries));
    localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(state.config));
  } catch (_) {}
}

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ==================== NAVEGACIÓN ====================
function switchTab(tab) {
  if (tab === "admin" && !state.adminUnlocked) {
    openAdminGate();
    return;
  }

  document.getElementById("viewClient").classList.toggle("hidden", tab !== "client");
  document.getElementById("viewLive").classList.toggle("hidden", tab !== "live");
  document.getElementById("viewAdmin").classList.toggle("hidden", tab !== "admin");

  document.getElementById("tabClient").classList.toggle("active", tab === "client");
  document.getElementById("tabLive").classList.toggle("active", tab === "live");
  document.getElementById("tabAdmin").classList.toggle("active", tab === "admin");

  if (tab === "live") {
    renderLiveView();
    if (state.cloudMode) refreshFromCloud(false);
  }
  if (tab === "admin") {
    renderAdminView();
  }
}

function toggleModal(id, show) {
  document.getElementById(id).classList.toggle("hidden", !show);
}

// ==================== CONEXIÓN GOOGLE SHEETS (NUBE GRATIS) ====================
async function refreshFromCloud(showFeedback) {
  const apiUrl = (state.config.apiUrl || "").trim();
  if (!apiUrl) {
    state.cloudMode = false;
    updateCloudNotices();
    renderLiveView();
    return;
  }

  const btn = document.getElementById("refreshLiveBtn");
  if (showFeedback && btn) btn.textContent = "⏳ Actualizando...";

  try {
    const res = await fetch(`${apiUrl}?action=getState&t=${Date.now()}`);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (data && data.ok) {
      state.cloudMode = true;
      const base = window.QUINIEGOOOL_CONFIG || {};
      const cloudMatchesJornada = Boolean(
        data.config &&
        (!base.jornadaId || data.config.jornadaId === base.jornadaId)
      );
      state.cloudConfigSynced = cloudMatchesJornada;

      if (cloudMatchesJornada && Array.isArray(data.config.matches) && data.config.matches.length > 0) {
        state.config = {
          ...state.config,
          ...data.config,
          apiUrl,
          seedEntries: base.seedEntries,
          jornadaStartedAt: base.jornadaStartedAt,
          previousWinners: data.config.previousWinners || base.previousWinners || null,
          previousArchive: base.previousArchive || null
        };
      }
      if (cloudMatchesJornada && Array.isArray(data.officialResults)) {
        state.officialResults = state.config.matches.map((_, i) => data.officialResults[i] || "");
      } else if (!cloudMatchesJornada) {
        state.officialResults = state.config.matches.map((_, i) => (base.initialOfficialResults || [])[i] || "");
      }
      if (Array.isArray(data.entries)) {
        state.entries = buildMergedEntries(data.entries);
      }
      if (data.visits && typeof data.visits === "object") {
        state.visits = data.visits;
        if (data.todayKey) state.todayKey = String(data.todayKey);
      }
      renderHeader();
      renderMatches();
      renderLiveView();
      if (state.adminUnlocked) renderAdminView();
    }
  } catch (err) {
    console.warn("No se pudo conectar con Google Sheets:", err);
  } finally {
    updateCloudNotices();
    if (btn) btn.textContent = "🔄 Actualizar";
  }
}

async function postToCloud(payload) {
  const apiUrl = (state.config.apiUrl || "").trim();
  if (!apiUrl) return { ok: false, offline: true };

  // text/plain evita preflight CORS en Google Apps Script Web App
  const res = await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });
  return await res.json();
}

function updateCloudNotices() {
  const notice = document.getElementById("cloudNotice");
  const adminHint = document.getElementById("adminSyncHint");
  if (state.cloudMode) {
    notice.classList.add("hidden");
    adminHint.textContent = "✅ Conectado a Google Sheets: todos los cambios se publican en vivo para todos los celulares.";
  } else {
    notice.classList.remove("hidden");
    notice.textContent = "ℹ️ Modo local activo: las quinielas se envían directo al WhatsApp de Quiniegoool. Conecta tu Google Sheet en config.js (ver README.md) para sincronizar todos los celulares en tiempo real.";
    adminHint.textContent = "Modo local: conecta apiUrl en config.js para que lo que guardes aquí se refleje en todos los teléfonos.";
  }
}

// ==================== VISTA CLIENTE ====================
function renderHeader() {
  const c = state.config;
  document.title = `${c.brand} — Quiniela Oficial`;
  const topBrandEl = document.getElementById("topBrand");
  if (topBrandEl) topBrandEl.textContent = c.brand;
  const hdrBrandEl = document.getElementById("hdrBrand");
  if (hdrBrandEl) hdrBrandEl.textContent = c.brand;
  const hdrSubEl = document.getElementById("hdrSubtitle");
  if (hdrSubEl) hdrSubEl.textContent = c.subtitle;
  const hdrCostEl = document.getElementById("hdrCost");
  if (hdrCostEl) hdrCostEl.textContent = "$" + c.cost;
  const p1El = document.getElementById("hdrPrize1");
  if (p1El) p1El.textContent = c.prize1;
  const p2El = document.getElementById("hdrPrize2");
  if (p2El) p2El.textContent = c.prize2;
  document.getElementById("payBankText").textContent = c.bankInfo;
  document.getElementById("ruleDelivery").textContent = c.deliveryNote;
  document.getElementById("ruleGeneral").textContent = c.rulesNote;
  document.querySelectorAll(".costText").forEach(el => (el.textContent = c.cost));

  const closeStrip = document.getElementById("heroCloseStrip");
  if (closeStrip) {
    const note = String(c.closeNote || "").trim();
    if (note) {
      closeStrip.textContent = c.submissionsClosed
        ? `🔒 Recepción cerrada (${note})`
        : `⏰ Cierre de recepción: ${note}`;
      closeStrip.classList.remove("hidden");
    } else {
      closeStrip.classList.add("hidden");
    }
  }

  const schedCard = document.getElementById("scheduleNoticeCard");
  const schedText = document.getElementById("scheduleNoticeText");
  const liveSched = document.getElementById("liveScheduleNotice");
  const schedNote = String(c.scheduleNotice || "").trim();
  if (schedCard && schedText) {
    if (schedNote) {
      schedText.textContent = schedNote;
      schedCard.classList.remove("hidden");
    } else {
      schedCard.classList.add("hidden");
    }
  }
  if (liveSched) {
    if (schedNote) {
      liveSched.textContent = "🏟️ " + schedNote;
      liveSched.classList.remove("hidden");
    } else {
      liveSched.classList.add("hidden");
    }
  }

  renderPreviousWinners();
  renderClosedState();
}

let prevArchiveCache = { src: null, data: null };

function getPrevArchiveData() {
  const base = window.QUINIEGOOOL_CONFIG || {};
  const raw = (state.config && state.config.previousArchive) || base.previousArchive || null;
  if (!raw || !Array.isArray(raw.matches) || !Array.isArray(raw.entries) || raw.entries.length === 0) {
    return null;
  }
  if (prevArchiveCache.src === raw && prevArchiveCache.data) return prevArchiveCache.data;

  const official = String(raw.officialResults || "");
  const matches = raw.matches.map((m) => (Array.isArray(m) ? [m[0], m[1]] : [m.home, m.away]));
  const ranked = raw.entries
    .map((item) => {
      const num = Array.isArray(item) ? Number(item[0]) : Number(item.num);
      const name = Array.isArray(item) ? String(item[1] || "") : String(item.name || "");
      const picks = Array.isArray(item) ? String(item[2] || "") : Array.isArray(item.picks) ? item.picks.join("") : String(item.picks || "");
      let hits = 0;
      for (let i = 0; i < official.length; i++) {
        if (official[i] && picks[i] === official[i]) hits++;
      }
      return { num, name, picks, hits, misses: official.length - hits };
    })
    .sort((a, b) => b.hits - a.hits || a.num - b.num);

  let prevHits = -1;
  let rank = 0;
  ranked.forEach((e, idx) => {
    if (e.hits !== prevHits) {
      rank = idx + 1;
      prevHits = e.hits;
    }
    e.rank = rank;
  });

  const data = { official, matches, ranked };
  prevArchiveCache = { src: raw, data };
  return data;
}

function openPrevWinnersModal() {
  state.prevSearch = "";
  state.prevShowAll = false;
  state.prevSelectedNum = null;
  const inp = document.getElementById("prevWinnersSearch");
  if (inp) inp.value = "";
  renderPrevModalView();
  toggleModal("prevWinnersModal", true);
}

function closePrevWinnersModal() {
  state.prevSearch = "";
  state.prevShowAll = false;
  state.prevSelectedNum = null;
  const inp = document.getElementById("prevWinnersSearch");
  if (inp) inp.value = "";
  toggleModal("prevWinnersModal", false);
}

function onPrevWinnersSearchInput(val) {
  state.prevSearch = String(val || "");
  renderPrevModalView();
}

function togglePrevShowAll(show) {
  state.prevShowAll = !!show;
  renderPrevModalView();
}

function openPrevEntryDetail(num) {
  state.prevSelectedNum = Number(num);
  renderPrevModalView();
}

function closePrevEntryDetail() {
  state.prevSelectedNum = null;
  renderPrevModalView();
}

function renderPreviousWinners() {
  const base = window.QUINIEGOOOL_CONFIG || {};
  const pw = (state.config && state.config.previousWinners) || base.previousWinners || null;
  const barBtn = document.getElementById("prevWinnersBtn");
  const barText = document.getElementById("prevWinnersBarText");
  const titleEl = document.getElementById("prevWinnersModalTitle");
  const subEl = document.getElementById("prevWinnersModalSub");
  const closeBtn = document.getElementById("prevWinnersCloseBtn");
  if (!barBtn) return;

  const hasFirst = pw && pw.firstPlace && Array.isArray(pw.firstPlace.winners) && pw.firstPlace.winners.length > 0;
  const hasSecond = pw && pw.secondPlace && Array.isArray(pw.secondPlace.winners) && pw.secondPlace.winners.length > 0;
  if (!pw || (!hasFirst && !hasSecond)) {
    barBtn.classList.add("hidden");
    return;
  }

  barBtn.classList.remove("hidden");
  const label = pw.jornadaLabel || "Jornada anterior";
  const prizesSuffix = pw.totalPrizesText ? ` · ${pw.totalPrizesText}` : "";
  if (barText) {
    barText.innerHTML = `<strong>Ganadores ${escapeHtml(label)}</strong>${escapeHtml(prizesSuffix)}`;
  }
  if (titleEl) titleEl.textContent = `🏆 Resultados · ${label}`;
  if (subEl) subEl.textContent = pw.summary || "";
  if (closeBtn) {
    const cost = Number(state.config.cost) || 100;
    closeBtn.textContent = `Entendido, ir a llenar la nueva ($${cost})`;
  }

  renderPrevModalView();
}

function renderPrevModalView() {
  const base = window.QUINIEGOOOL_CONFIG || {};
  const pw = (state.config && state.config.previousWinners) || base.previousWinners || null;
  const arch = getPrevArchiveData();
  const mainView = document.getElementById("prevWinnersMainView");
  const detailView = document.getElementById("prevWinnerDetailView");
  const bodyEl = document.getElementById("prevWinnersModalBody");
  const lookupBox = document.getElementById("prevLookupBox");
  const lookupRes = document.getElementById("prevLookupResults");
  if (!mainView || !detailView || !bodyEl) return;

  // Vista detalle de un boleto (aciertos y errores partido por partido)
  if (state.prevSelectedNum !== null && arch) {
    const entry = arch.ranked.find((e) => e.num === state.prevSelectedNum);
    if (entry) {
      mainView.classList.add("hidden");
      detailView.classList.remove("hidden");

      const firstPrize = (pw && pw.firstPlace && (pw.firstPlace.eachPrize || pw.firstPlace.prize)) || "";
      const secondPrize = (pw && pw.secondPlace && (pw.secondPlace.eachPrize || pw.secondPlace.prize)) || "";
      const rankBadge =
        entry.rank === 1
          ? `🥇 1er Lugar${firstPrize ? ` · ${firstPrize}` : ""}`
          : entry.rank === 2
          ? `🥈 2do Lugar${secondPrize ? ` · ${secondPrize}` : ""}`
          : `Lugar #${entry.rank} de ${arch.ranked.length}`;
      const badgeCls = entry.rank <= 2 ? "tag tag-champ1" : "tag";
      const badgeStyle = entry.rank > 2 ? `style="background:#f1f5f9; color:var(--text); border:1px solid var(--border-soft);"` : "";

      const pickName = (idx, code) => {
        const pair = arch.matches[idx] || ["Local", "Visita"];
        if (code === "L") return pair[0];
        if (code === "E") return "Empate";
        if (code === "V") return pair[1];
        return "-";
      };

      const rowsHtml = arch.matches
        .map((pair, idx) => {
          const p = entry.picks[idx] || "-";
          const off = arch.official[idx] || "";
          const ok = off && p === off;
          return `
            <div class="prev-detail-match ${ok ? "hit" : "miss"}">
              <div style="min-width:0;">
                <div class="prev-detail-teams truncate">${idx + 1}. ${escapeHtml(pair[0])} vs ${escapeHtml(pair[1])}</div>
                <div class="prev-detail-pick">
                  Eligió: <strong>${escapeHtml(p)} (${escapeHtml(pickName(idx, p))})</strong>${
                    !ok && off
                      ? ` · Oficial: <strong class="off-miss">${escapeHtml(off)} (${escapeHtml(pickName(idx, off))})</strong>`
                      : ""
                  }
                </div>
              </div>
              <span style="font-size:15px; flex-shrink:0;">${ok ? "✅" : "❌"}</span>
            </div>`;
        })
        .join("");

      detailView.innerHTML = `
        <div class="prev-detail-head">
          <button type="button" class="btn btn-secondary" style="padding:7px 11px; font-size:12px;" onclick="closePrevEntryDetail()">
            ← Volver
          </button>
          <span class="${badgeCls}" ${badgeStyle}>${escapeHtml(rankBadge)}</span>
        </div>
        <div class="prev-detail-summary">
          <div style="min-width:0;">
            <div style="font-size:14px; font-weight:900;" class="truncate">#${entry.num} · ${escapeHtml(entry.name)}</div>
            <div class="mono" style="font-size:11px; color:var(--muted); margin-top:2px;">${escapeHtml(entry.picks.split("").join(" "))}</div>
          </div>
          <div style="text-align:right; flex-shrink:0;">
            <div style="font-size:13px; font-weight:900; color:#15803d;">✅ ${entry.hits} aciertos</div>
            <div style="font-size:12px; font-weight:800; color:#b91c1c;">❌ ${entry.misses} errores</div>
          </div>
        </div>
        <div class="prev-detail-scroll stack-sm">${rowsHtml}</div>
      `;
      return;
    }
  }

  // Vista principal: Ganadores + Buscador rápido (Opción 2)
  detailView.classList.add("hidden");
  detailView.innerHTML = "";
  mainView.classList.remove("hidden");

  const q = state.prevSearch.trim().toLowerCase();
  const showList = Boolean(arch && (state.prevShowAll || q.length > 0));

  // Mostrar tarjetas de ganadores cuando no está desplegada la lista/búsqueda
  bodyEl.classList.toggle("hidden", showList);
  if (!showList && pw) {
    const renderTier = (tier, cls, medal, placeLabel) => {
      if (!tier || !Array.isArray(tier.winners) || tier.winners.length === 0) return "";
      const count = tier.winners.length;
      const singleNum = count === 1 && tier.winners[0].num && arch ? Number(tier.winners[0].num) : null;
      const namesHtml = tier.winners
        .map((w) => {
          const numPart = w.num ? ` <span style="color:var(--muted); font-weight:700;">(#${escapeHtml(w.num)})</span>` : "";
          return `${escapeHtml(w.name)}${numPart}`;
        })
        .join(" · ");
      const hitsPart =
        tier.hits !== undefined
          ? `${tier.hits}${tier.totalMatches ? ` de ${tier.totalMatches}` : ""} aciertos${count > 1 ? ` · Empate (${count})` : ""}`
          : count > 1
          ? `Empate (${count} ganadores)`
          : "";
      const amount = tier.eachPrize || tier.prize || "";
      const amountLabel = count > 1 && amount ? `${amount} c/u` : amount;
      const note = count > 1 && tier.prize ? `${tier.prize} repartido` : "Premio íntegro";
      const clickHint = singleNum ? ` · <span class="prev-winner-link">Ver boleto →</span>` : "";
      const inner = `
        <div style="min-width:0;">
          <div class="prev-winner-place">${medal} ${placeLabel}</div>
          <div class="prev-winner-names">${namesHtml}</div>
          ${hitsPart || clickHint ? `<div class="prev-winner-hits">${escapeHtml(hitsPart)}${clickHint}</div>` : ""}
        </div>
        <div class="prev-winner-prize">
          <div class="prev-winner-amount">${escapeHtml(amountLabel)}</div>
          <div class="prev-winner-note">${escapeHtml(note)}</div>
        </div>`;

      return singleNum
        ? `<button type="button" class="prev-winner-card ${cls} clickable" onclick="openPrevEntryDetail(${singleNum})">${inner}</button>`
        : `<div class="prev-winner-card ${cls}">${inner}</div>`;
    };

    bodyEl.innerHTML =
      renderTier(pw.firstPlace, "gold", "🥇", "1er Lugar") +
      renderTier(pw.secondPlace, "silver", "🥈", "2do Lugar");
  }

  // Buscador rápido + tabla completa (70)
  if (!lookupBox || !lookupRes) return;
  if (!arch) {
    lookupBox.classList.add("hidden");
    return;
  }
  lookupBox.classList.remove("hidden");

  if (!showList) {
    lookupRes.innerHTML = `
      <button type="button" class="btn btn-secondary" style="width:100%; padding:10px 12px; font-size:13px;" onclick="togglePrevShowAll(true)">
        📊 Ver tabla completa de los ${arch.ranked.length} participantes
      </button>`;
    return;
  }

  const filtered = q
    ? arch.ranked.filter((e) => e.name.toLowerCase().includes(q) || String(e.num).includes(q) || ("#" + e.num).includes(q))
    : arch.ranked;

  const firstPrize = (pw && pw.firstPlace && (pw.firstPlace.eachPrize || pw.firstPlace.prize)) || "";
  const secondPrize = (pw && pw.secondPlace && (pw.secondPlace.eachPrize || pw.secondPlace.prize)) || "";

  const metaLeft = q
    ? `${filtered.length} coincidencia${filtered.length === 1 ? "" : "s"} · Toca para ver boleto`
    : `Tabla completa (${arch.ranked.length} boletos) · Toca para ver boleto`;
  const hideBtn = !q
    ? `<button type="button" class="link-btn" style="font-size:12px;" onclick="togglePrevShowAll(false)">← Ganadores</button>`
    : "";

  const listHtml = filtered.length
    ? `<div class="prev-list-scroll stack-sm">${filtered
        .map((e) => {
          const rankBadge = e.rank === 1 ? "🥇" : e.rank === 2 ? "🥈" : `#${e.rank}`;
          const prizeTag = e.rank === 1 && firstPrize ? ` · ${firstPrize}` : e.rank === 2 && secondPrize ? ` · ${secondPrize}` : "";
          return `
            <button type="button" class="prev-list-row" onclick="openPrevEntryDetail(${e.num})">
              <div class="prev-list-left">
                <span class="prev-list-rank">${rankBadge}</span>
                <div style="min-width:0;">
                  <div class="prev-list-name truncate">${escapeHtml(e.name)}</div>
                  <div class="prev-list-sub">Boleto #${e.num}${escapeHtml(prizeTag)} · Ver detalle →</div>
                </div>
              </div>
              <div style="text-align:right; flex-shrink:0;">
                <div class="prev-list-pts">${e.hits} pts</div>
                <div class="prev-list-sub">${e.misses} err.</div>
              </div>
            </button>`;
        })
        .join("")}</div>`
    : `<div class="help-text" style="text-align:center; padding:12px 0;">Sin coincidencias. Intenta con otro apodo o folio.</div>`;

  lookupRes.innerHTML = `<div class="prev-lookup-meta"><span>${escapeHtml(metaLeft)}</span>${hideBtn}</div>${listHtml}`;
}

function parsePrizeAmount(str) {
  const cleaned = String(str || "").replace(/[^\d.]/g, "");
  if (!cleaned) return 0;
  const n = parseFloat(cleaned);
  return Number.isFinite(n) ? n : 0;
}

function renderPrizeCards() {
  const closed = !!(state.config && state.config.submissionsClosed);
  const p1 = String((state.config && state.config.prize1) || "").trim();
  const p2 = String((state.config && state.config.prize2) || "").trim();
  const closedCard = document.getElementById("closedPrizeCard");
  const liveCard = document.getElementById("livePrizeCard");
  const hasPrizes = closed && ((p1 && !/por determinar/i.test(p1)) || (p2 && !/por determinar/i.test(p2)));

  if (!hasPrizes) {
    if (closedCard) closedCard.classList.add("hidden");
    if (liveCard) liveCard.classList.add("hidden");
    return;
  }

  const n1 = parsePrizeAmount(p1);
  const n2 = parsePrizeAmount(p2);
  const totalPot = n1 + n2;
  const potText = totalPot > 0 ? `$${totalPot.toLocaleString("en-US")} en juego` : "";

  const closedHtml = `
    <div class="prize-showcase-head">
      <span class="prize-showcase-title">🏆 Premios Oficiales</span>
      ${potText ? `<span class="prize-showcase-pot">${escapeHtml(potText)}</span>` : ""}
    </div>
    <div class="prize-showcase-grid">
      <div class="prize-showcase-box">
        <div class="prize-showcase-lbl">🥇 1er Lugar</div>
        <div class="prize-showcase-val">${escapeHtml(p1 || "—")}</div>
      </div>
      <div class="prize-showcase-box">
        <div class="prize-showcase-lbl">🥈 2do Lugar</div>
        <div class="prize-showcase-val">${escapeHtml(p2 || "—")}</div>
      </div>
    </div>
  `;

  const liveStripHtml = `
    <span class="prize-strip-item">🥇 1er Lugar: <strong>${escapeHtml(p1 || "—")}</strong></span>
    <span class="prize-strip-sep" aria-hidden="true">|</span>
    <span class="prize-strip-item">🥈 2do: <strong>${escapeHtml(p2 || "—")}</strong></span>
  `;

  if (closedCard) {
    closedCard.innerHTML = closedHtml;
    closedCard.classList.remove("hidden");
  }
  if (liveCard) {
    liveCard.innerHTML = liveStripHtml;
    liveCard.classList.remove("hidden");
  }
}

function renderClosedState() {
  const closed = !!state.config.submissionsClosed;
  const banner = document.getElementById("closedBanner");
  if (banner) banner.classList.toggle("hidden", !closed);

  renderPrizeCards();

  const nameInput = document.getElementById("playerName");
  if (nameInput) nameInput.disabled = closed;

  const addBtn = document.getElementById("addAnotherBtn");
  if (addBtn) {
    addBtn.disabled = closed;
    addBtn.style.opacity = closed ? "0.55" : "";
  }

  const sendBtn = document.getElementById("sendBtn");
  if (sendBtn) {
    sendBtn.disabled = closed;
    sendBtn.style.opacity = closed ? "0.55" : "";
    if (closed) sendBtn.textContent = "🔒 Recepción cerrada";
  }

  document.querySelectorAll("#matchesContainer .pick-btn").forEach((btn) => {
    btn.disabled = closed;
    btn.style.opacity = closed ? "0.6" : "";
    btn.style.cursor = closed ? "not-allowed" : "";
  });

  const clearBtn = document.getElementById("clearPicksBtn");
  if (clearBtn && closed) clearBtn.classList.add("hidden");

  if (!closed) updateSummary();
}

function isFinalGalaMatch(m, idx) {
  if (!m) return false;
  if (m.gala) return true;
  return /final/i.test(String(m.meta || ""));
}

function getGalaRibbonText(m) {
  if (m && m.gala) {
    return {
      left: `🏆 ${m.gala}`,
      right: m.galaBadge || "✦ FINAL ✦"
    };
  }
  const meta = String((m && m.meta) || "");
  if (/ida/i.test(meta)) return { left: "🏆 GRAN FINAL · IDA", right: "✦ IDA ✦" };
  if (/vuelta/i.test(meta)) return { left: "🏆 GRAN FINAL · VUELTA", right: "✦ VUELTA ✦" };
  return { left: "🏆 GRAN FINAL", right: "✦ FINAL ✦" };
}

function formatShortMatchTime(meta) {
  const raw = String(meta || "").trim();
  if (!raw) return "";
  const parts = raw.split("·").map(s => s.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return parts.slice(1).join(" · ");
  }
  return raw;
}

function getSideCrestSvg(teamName) {
  if (typeof window.getTeamCrestSvg !== "function") return "";
  return window.getTeamCrestSvg(teamName) || "";
}

function renderMatches() {
  const container = document.getElementById("matchesContainer");
  container.innerHTML = "";

  state.config.matches.forEach((m, idx) => {
    const sel = state.currentPicks[idx] || "";
    const isGala = isFinalGalaMatch(m, idx);
    const shortTime = formatShortMatchTime(m.meta);
    const homeCrest = getSideCrestSvg(m.home);
    const awayCrest = getSideCrestSvg(m.away);
    const row = document.createElement("article");
    row.id = "match-card-" + idx;
    row.className = isGala ? "match-row final-gala" : "match-row";

    const tbdHtml = m.tbdNote
      ? `<div class="gala-tbd-note">⏰ ${escapeHtml(m.tbdNote)}</div>`
      : "";

    const innerHtml = `
      <div class="pick-row-grid">
        <button type="button" class="pick-btn pick-row-btn pick-home ${sel === "L" ? "selected" : ""}" aria-pressed="${sel === "L"}" aria-label="${escapeHtml(m.home)} local, partido ${idx + 1}" onclick="selectPick(${idx}, 'L')">
          <span class="pick-team-wrap">
            <span class="pick-team-name"><span class="pick-idx">${idx + 1}.</span> ${escapeHtml(m.home)}</span>
            ${shortTime ? `<span class="pick-time">${escapeHtml(shortTime)}</span>` : ""}
          </span>
          ${sel === "L" ? `<span class="pick-check" aria-hidden="true">✓</span>` : `<span class="pick-crest-slot" aria-hidden="true">${homeCrest}</span>`}
        </button>
        <button type="button" class="pick-btn pick-row-btn pick-draw ${sel === "E" ? "selected" : ""}" aria-pressed="${sel === "E"}" aria-label="Empate partido ${idx + 1}" onclick="selectPick(${idx}, 'E')">
          <span>${sel === "E" ? "✓" : "E"}</span>
        </button>
        <button type="button" class="pick-btn pick-row-btn pick-away ${sel === "V" ? "selected" : ""}" aria-pressed="${sel === "V"}" aria-label="${escapeHtml(m.away)} visitante, partido ${idx + 1}" onclick="selectPick(${idx}, 'V')">
          ${sel === "V" ? `<span class="pick-check" aria-hidden="true">✓</span>` : `<span class="pick-crest-slot" aria-hidden="true">${awayCrest}</span>`}
          <span class="pick-team-wrap pick-team-right">
            <span class="pick-team-name">${escapeHtml(m.away)}</span>
            ${shortTime ? `<span class="pick-time pick-time-spacer" aria-hidden="true">.</span>` : ""}
          </span>
        </button>
      </div>
      ${tbdHtml}
    `;

    if (isGala) {
      const ribbon = getGalaRibbonText(m);
      row.innerHTML = `<div class="final-gala-ribbon"><span>${escapeHtml(ribbon.left)}</span><span>${escapeHtml(ribbon.right)}</span></div><div class="final-gala-body">${innerHtml}</div>`;
    } else {
      row.innerHTML = innerHtml;
    }
    container.appendChild(row);
  });

  updateProgress();
  renderSavedEntries();
  updateSummary();
  renderClosedState();
}

function selectPick(idx, code) {
  if (state.config.submissionsClosed) return;
  if (state.currentPicks[idx] === code) {
    delete state.currentPicks[idx];
  } else {
    state.currentPicks[idx] = code;
  }
  const card = document.getElementById("match-card-" + idx);
  if (card) card.classList.remove("missing-pulse");
  hideError();
  hideSavedToast();
  renderMatches();
}

function clearCurrentPicks() {
  if (state.config.submissionsClosed) return;
  state.currentPicks = {};
  hideError();
  renderMatches();
}

let savedToastTimer = null;
function showSavedToast(msg) {
  const el = document.getElementById("savedToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  if (savedToastTimer) clearTimeout(savedToastTimer);
  savedToastTimer = setTimeout(() => el.classList.add("hidden"), 5500);
}

function hideSavedToast() {
  const el = document.getElementById("savedToast");
  if (el) el.classList.add("hidden");
}

function scrollToSendSection() {
  const el = document.getElementById("sendSection");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
}

function saveAndAddAnother() {
  hideError();
  if (state.config.submissionsClosed) {
    showError("La recepción de quinielas ya está cerrada.");
    return;
  }
  if (!validateCurrent()) return;

  const name = document.getElementById("playerName").value.trim();
  const picks = state.config.matches.map((_, i) => state.currentPicks[i]);
  state.savedEntries.push({ name, picks });
  state.currentPicks = {};

  renderMatches();
  const count = state.savedEntries.length;
  showSavedToast(`✅ Quiniela #${count} (${name.toUpperCase()}) guardada. Llena la #${count + 1} o toca "Ver y enviar" para mandarlas juntas.`);

  const topCard = document.getElementById("progressCard");
  if (topCard) topCard.scrollIntoView({ behavior: "smooth", block: "start" });
}

function editSavedEntry(idx) {
  if (state.config.submissionsClosed) return;
  const item = state.savedEntries[idx];
  if (!item) return;

  const pickedCount = Object.keys(state.currentPicks).length;
  if (pickedCount > 0 && !confirm("¿Cargar esta quiniela para editarla? Se reemplazarán los pronósticos que tienes marcados ahorita.")) {
    return;
  }

  state.savedEntries.splice(idx, 1);
  state.currentPicks = {};
  (item.picks || []).forEach((p, i) => {
    if (p) state.currentPicks[i] = p;
  });
  const nameInp = document.getElementById("playerName");
  if (nameInp) nameInp.value = item.name || "";

  hideError();
  renderMatches();
  const topCard = document.getElementById("progressCard");
  if (topCard) topCard.scrollIntoView({ behavior: "smooth", block: "start" });
}

function removeSavedEntry(idx) {
  if (idx < 0 || idx >= state.savedEntries.length) return;
  state.savedEntries.splice(idx, 1);
  hideError();
  renderSavedEntries();
  updateProgress();
  updateSummary();
}

function clearSavedEntries() {
  if (state.savedEntries.length === 0) return;
  if (!confirm(`¿Quitar las ${state.savedEntries.length} quinielas guardadas de la lista?`)) return;
  state.savedEntries = [];
  hideError();
  renderSavedEntries();
  updateProgress();
  updateSummary();
}

function renderSavedEntries() {
  const count = state.savedEntries.length;
  const banner = document.getElementById("savedBatchBanner");
  const bannerText = document.getElementById("savedBatchBannerText");
  if (banner && bannerText) {
    banner.classList.toggle("hidden", count === 0);
    if (count > 0) {
      bannerText.textContent = `🎟️ ${count} quiniela${count === 1 ? "" : "s"} guardada${count === 1 ? "" : "s"} · Llenando #${count + 1}`;
    }
  }

  const box = document.getElementById("savedEntriesBox");
  const title = document.getElementById("savedEntriesTitle");
  const listEl = document.getElementById("savedEntriesList");
  if (!box || !title || !listEl) return;

  box.classList.toggle("hidden", count === 0);
  if (count === 0) {
    listEl.innerHTML = "";
    return;
  }

  title.textContent = `🎟️ Quinielas guardadas para enviar juntas (${count})`;
  listEl.innerHTML = state.savedEntries
    .map(
      (item, idx) => `
      <div class="saved-item">
        <div style="min-width:0;">
          <div style="font-weight:900; color:var(--text);" class="truncate">#${idx + 1} · ${escapeHtml(item.name.toUpperCase())}</div>
          <div class="mono" style="font-size:11px; color:var(--muted);">${(item.picks || []).join(" ")}</div>
        </div>
        <div class="saved-item-actions">
          <button type="button" class="res-btn" title="Editar" onclick="editSavedEntry(${idx})">✏️</button>
          <button type="button" class="res-btn" title="Quitar" style="color:var(--red); border-color:var(--red-border); background:var(--red-soft);" onclick="removeSavedEntry(${idx})">🗑️</button>
        </div>
      </div>`
    )
    .join("");
}

function updateProgress() {
  const total = state.config.matches.length;
  const picked = Object.keys(state.currentPicks).length;
  const pct = total ? Math.round((picked / total) * 100) : 0;
  document.getElementById("progressCount").textContent = `${picked} / ${total}`;
  document.getElementById("progressBar").style.width = pct + "%";

  const clearBtn = document.getElementById("clearPicksBtn");
  if (clearBtn) clearBtn.classList.toggle("hidden", picked === 0);

  const lbl = document.getElementById("progressLabel");
  const savedCount = state.savedEntries.length;
  const prefix = savedCount > 0 ? `Quiniela #${savedCount + 1}: ` : "";
  if (picked === total) {
    lbl.textContent = `✅ ${prefix}¡Listo! Ya marcaste los ${total} partidos`;
  } else {
    const left = total - picked;
    lbl.textContent = `${prefix}Te falta${left === 1 ? "" : "n"} ${left} partido${left === 1 ? "" : "s"}`;
  }
}

function updateSummary() {
  const cost = Number(state.config.cost) || 100;
  const savedCount = state.savedEntries.length;
  const pickedCount = Object.keys(state.currentPicks).length;

  let qty = 1;
  let subLabel = "1 quiniela";
  if (savedCount > 0 && pickedCount === 0) {
    qty = savedCount;
    subLabel = `${savedCount} quiniela${savedCount === 1 ? "" : "s"} guardada${savedCount === 1 ? "" : "s"}`;
  } else if (savedCount > 0 && pickedCount > 0) {
    qty = savedCount + 1;
    subLabel = `${qty} quinielas (${savedCount} guardada${savedCount === 1 ? "" : "s"} + actual)`;
  }

  const total = qty * cost;
  document.getElementById("totalEntriesLabel").textContent = subLabel;
  document.getElementById("totalAmountLabel").textContent = "$" + total.toLocaleString("es-MX");

  const sendBtn = document.getElementById("sendBtn");
  if (sendBtn && !state.config.submissionsClosed && !sendBtn.disabled) {
    sendBtn.textContent =
      qty > 1
        ? `📲 Enviar ${qty} quinielas juntas por WhatsApp`
        : "📲 Enviar quiniela por WhatsApp";
  }
}

function validateCurrent() {
  for (let i = 0; i < state.config.matches.length; i++) {
    if (!state.currentPicks[i]) {
      const m = state.config.matches[i];
      showError(`Te falta elegir el partido #${i + 1}: ${m.home} vs ${m.away}`);
      const el = document.getElementById("match-card-" + i);
      if (el) {
        el.classList.add("missing-pulse");
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return false;
    }
  }
  const name = document.getElementById("playerName").value.trim();
  if (!name) {
    showError("Escribe tu nombre o apodo antes de continuar.");
    const inp = document.getElementById("playerName");
    inp.focus();
    inp.scrollIntoView({ behavior: "smooth", block: "center" });
    return false;
  }
  return true;
}

function buildWhatsAppMessage(entries) {
  const c = state.config;
  const lines = [`⚽ *${c.brand}*`, c.subtitle, "────────────────"];
  entries.forEach((entry, idx) => {
    lines.push(
      entries.length > 1
        ? `*Quiniela #${idx + 1} — ${entry.name.toUpperCase()}*`
        : `👤 *Apodo:* ${entry.name.toUpperCase()}`
    );
    entry.picks.forEach((p, mIdx) => {
      const m = c.matches[mIdx];
      const text = p === "L" ? m.home : p === "E" ? "Empate" : m.away;
      lines.push(`${mIdx + 1}. [${p}] ${text}`);
    });
    lines.push(`📋 Clave: ${entry.picks.join("")}`);
    lines.push("────────────────");
  });
  lines.push(`💰 *Total (${entries.length} quiniela${entries.length === 1 ? "" : "s"}): $${(entries.length * c.cost).toLocaleString("es-MX")} MXN*`);
  return lines.join("\n");
}

async function handleSendWhatsApp() {
  hideError();
  if (state.config.submissionsClosed) {
    showError("La recepción de quinielas ya está cerrada.");
    return;
  }

  const totalMatches = state.config.matches.length;
  const pickedCount = Object.keys(state.currentPicks).length;
  const savedCount = state.savedEntries.length;

  let allEntries = [];
  if (savedCount > 0 && pickedCount === 0) {
    allEntries = state.savedEntries.map((e) => ({ name: e.name, picks: [...e.picks] }));
  } else if (savedCount > 0 && pickedCount > 0 && pickedCount < totalMatches) {
    const missing = totalMatches - pickedCount;
    showError(
      `Tienes una quiniela actual sin terminar (te falta${missing === 1 ? "" : "n"} ${missing} partido${missing === 1 ? "" : "s"}). Complétala o toca "Borrar pronósticos actuales" para enviar solo las ${savedCount} guardada${savedCount === 1 ? "" : "s"}.`
    );
    return;
  } else {
    if (!validateCurrent()) return;
    const name = document.getElementById("playerName").value.trim();
    allEntries = [
      ...state.savedEntries.map((e) => ({ name: e.name, picks: [...e.picks] })),
      {
        name,
        picks: state.config.matches.map((_, i) => state.currentPicks[i])
      }
    ];
  }

  const sendBtn = document.getElementById("sendBtn");
  sendBtn.disabled = true;
  sendBtn.textContent = allEntries.length > 1
    ? `⏳ Registrando ${allEntries.length} quinielas...`
    : "⏳ Registrando quiniela...";

  const quoteStartedAt = showFunQuoteOverlay(allEntries.length > 1 ? `Guardando tus ${allEntries.length} quinielas…` : "Guardando tu quiniela…");

  const apiUrl = (state.config.apiUrl || "").trim();
  if (apiUrl) {
    try {
      const checkRes = await fetch(`${apiUrl}?action=getState&t=${Date.now()}`);
      if (checkRes.ok) {
        const fresh = await checkRes.json();
        const base = window.QUINIEGOOOL_CONFIG || {};
        if (
          fresh &&
          fresh.ok &&
          fresh.config &&
          (!base.jornadaId || fresh.config.jornadaId === base.jornadaId) &&
          fresh.config.submissionsClosed
        ) {
          hideFunQuoteOverlay();
          state.config.submissionsClosed = true;
          renderClosedState();
          showError("La recepción de quinielas acaba de cerrarse y ya no se aceptan registros.");
          return;
        }
      }
    } catch (_) {}
  }

  const lastNick = (allEntries[allEntries.length - 1].name || "").toUpperCase();
  try { localStorage.setItem(STORAGE_KEYS.myNick, lastNick); } catch (_) {}

  let cloudSaved = false;
  if (apiUrl) {
    try {
      const resp = await postToCloud({ action: "submit", entries: allEntries });
      if (resp && resp.ok) {
        cloudSaved = true;
        if (Array.isArray(resp.entries)) state.entries = buildMergedEntries(resp.entries);
      }
    } catch (err) {
      console.warn("Error guardando en nube:", err);
    }
  }

  if (!cloudSaved) {
    allEntries.forEach((e) => {
      const nextNum = state.entries.reduce((max, x) => Math.max(max, Number(x.num) || 0), 0) + 1;
      const nowMs = Date.now();
      const newId = "loc-" + nowMs + "-" + Math.floor(Math.random() * 1000);
      state.entries.push({
        id: newId,
        num: nextNum,
        createdTs: nowMs,
        name: e.name.toUpperCase(),
        picks: e.picks,
        paid: false
      });
    });
    persistLocalFallback();
  }

  const waText = buildWhatsAppMessage(allEntries);
  const cleanPhone = String(state.config.whatsapp || "").replace(/\D/g, "");
  document.getElementById("waPreviewText").textContent = waText;
  document.getElementById("waDirectLink").href = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(waText)}`;
  const plural = allEntries.length > 1;
  document.getElementById("waSaveStatus").textContent = cloudSaved
    ? plural
      ? `✅ ¡Tus ${allEntries.length} quinielas quedaron guardadas en la lista oficial! Toca el botón verde para enviarlas todas juntas al WhatsApp de Quiniegoool.`
      : "✅ ¡Guardada automáticamente en la lista oficial! Ahora toca el botón verde para mandarla al WhatsApp de Quiniegoool."
    : plural
      ? `✅ Tus ${allEntries.length} quinielas están listas para enviar juntas al WhatsApp de Quiniegoool (y guardadas en tu teléfono).`
      : "✅ Quiniela lista para enviar al WhatsApp de Quiniegoool (y guardada en tu teléfono para revisar en vivo).";

  const minQuoteMs = 3600;
  const elapsed = Date.now() - quoteStartedAt;
  if (elapsed < minQuoteMs) {
    await new Promise((resolve) => setTimeout(resolve, minQuoteMs - elapsed));
  }
  hideFunQuoteOverlay();

  state.currentPicks = {};
  state.savedEntries = [];
  hideSavedToast();
  sendBtn.disabled = false;
  renderMatches();
  updateLiveIndicators();
  toggleModal("waModal", true);
}

const FUN_QUOTES = [
  "⚽ ¡Ya quedó! Ni el VAR te la puede anular.",
  "🧠 ¡Buen ojo, profe! Si pegas los 11, te fichan en Europa.",
  "🍿 ¡Enviada! Ahora sí a sufrir el fin de semana como Dios manda.",
  "🔥 ¡Ojo con este boleto! Huele a carne asada pagada por la quiniela.",
  "✍️ ¡Firmada y sellada! Que no te falle el de último minuto.",
  "🙏 ¡Listo! Ya tienes más fe que técnico en jornada 17.",
  "📋 ¡Alineación de lujo! Solo falta que corran los 11.",
  "⏱️ ¡Hecho! Prohibido arrepentirse si meten gol al 90+4.",
  "🌮 ¡Vámonos! Si le atinas a todos, ya sabes quién invita los tacos.",
  "🥅 ¡Boleto registrado! Que el poste y el árbitro jueguen a tu favor.",
  "🏆 ¡Con todo! Esta jornada pinta para hacer historia… o pedir revancha.",
  "🎯 ¡Excelente! Más precisa que un centro al área en el último suspiro.",
  "📣 ¡Ya estás dentro! Ahora prepárate para gritar goles ajenos.",
  "🪄 ¡Jugada de pizarrón! A ver si los equipos hacen su parte.",
  "📺 ¡Lista tu quiniela! Que el sábado arranque con puras palomitas.",
  "💰 ¡Boleto en juego! Si ganas, acuérdate de los que confiaron en ti."
];

let lastFunQuoteIdx = -1;
let funQuoteHideTimer = null;

function pickRandomFunQuote() {
  if (FUN_QUOTES.length <= 1) return FUN_QUOTES[0] || "";
  let idx = Math.floor(Math.random() * FUN_QUOTES.length);
  if (idx === lastFunQuoteIdx) {
    idx = (idx + 1) % FUN_QUOTES.length;
  }
  lastFunQuoteIdx = idx;
  return FUN_QUOTES[idx];
}

function showFunQuoteOverlay(statusText) {
  const overlay = document.getElementById("funQuoteOverlay");
  const statusEl = document.getElementById("funQuoteStatus");
  const textEl = document.getElementById("funQuoteText");
  const fillEl = document.getElementById("funQuoteBarFill");
  if (!overlay) return Date.now();

  if (funQuoteHideTimer) {
    clearTimeout(funQuoteHideTimer);
    funQuoteHideTimer = null;
  }
  if (statusEl) statusEl.textContent = statusText || "Guardando tu quiniela…";
  if (textEl) textEl.textContent = pickRandomFunQuote();

  overlay.classList.remove("hidden", "is-visible");
  if (fillEl) {
    fillEl.style.transition = "none";
    fillEl.style.width = "0%";
  }
  void overlay.offsetWidth;
  overlay.classList.add("is-visible");
  if (fillEl) {
    fillEl.style.transition = "width 3.6s linear";
    fillEl.style.width = "100%";
  }
  return Date.now();
}

function hideFunQuoteOverlay() {
  const overlay = document.getElementById("funQuoteOverlay");
  if (!overlay) return;
  overlay.classList.remove("is-visible");
  if (funQuoteHideTimer) clearTimeout(funQuoteHideTimer);
  funQuoteHideTimer = setTimeout(() => {
    overlay.classList.add("hidden");
  }, 260);
}

function goToLiveFromModal() {
  toggleModal("waModal", false);
  switchTab("live");
}

function showError(msg) {
  const b = document.getElementById("errorBanner");
  b.textContent = "⚠️ " + msg;
  b.classList.remove("hidden");
}

function hideError() {
  document.getElementById("errorBanner").classList.add("hidden");
}

function copyBank() {
  const digits = String(state.config.bankInfo || "").replace(/\D/g, "");
  const toCopy = digits.length >= 10 ? digits : state.config.bankInfo;
  navigator.clipboard.writeText(toCopy).then(() => {
    const b = document.getElementById("copyBankBtn");
    b.textContent = digits.length >= 10 ? "✅ ¡Número copiado!" : "✅ ¡Copiado!";
    setTimeout(() => (b.textContent = "📋 Copiar número de tarjeta"), 1800);
  });
}

// ==================== RESULTADOS EN VIVO ====================
function parsePrizeAmount(str) {
  const cleaned = String(str ?? "").replace(/[^0-9.]/g, "");
  if (!cleaned) return NaN;
  const val = parseFloat(cleaned);
  return Number.isFinite(val) ? val : NaN;
}

function formatMoneyMxn(amount) {
  const rounded = Math.round(amount * 100) / 100;
  const isInt = Math.abs(rounded - Math.round(rounded)) < 0.001;
  return (
    "$" +
    rounded.toLocaleString("es-MX", {
      minimumFractionDigits: isInt ? 0 : 2,
      maximumFractionDigits: 2
    })
  );
}

function computeFinalPayout(ranked, config) {
  const paidRanked = ranked.filter((e) => e.paid);
  const paidScores = [...new Set(paidRanked.map((r) => r.hits))];
  const firstScore = paidScores[0];
  const secondScore = paidScores[1];

  const firstWinners = firstScore !== undefined ? paidRanked.filter((r) => r.hits === firstScore) : [];
  const secondWinners = secondScore !== undefined ? paidRanked.filter((r) => r.hits === secondScore) : [];

  const firstTotal = parsePrizeAmount(config.prize1);
  const secondTotal = parsePrizeAmount(config.prize2);

  const firstEach = firstWinners.length > 0 && Number.isFinite(firstTotal) ? firstTotal / firstWinners.length : NaN;
  const secondEach = secondWinners.length > 0 && Number.isFinite(secondTotal) ? secondTotal / secondWinners.length : NaN;

  return {
    paidCount: paidRanked.length,
    unpaidCount: ranked.length - paidRanked.length,
    firstScore,
    secondScore,
    firstWinners,
    secondWinners,
    firstIds: new Set(firstWinners.map((w) => w.id)),
    secondIds: new Set(secondWinners.map((w) => w.id)),
    firstShareText: Number.isFinite(firstEach) ? formatMoneyMxn(firstEach) : String(config.prize1 || ""),
    secondShareText: Number.isFinite(secondEach) ? formatMoneyMxn(secondEach) : String(config.prize2 || "")
  };
}

function renderFinalPayoutCard(payout, isLive) {
  const box = document.getElementById("finalPayoutBox");
  if (!box) return;
  if (isLive || !payout || (payout.paidCount === 0 && payout.unpaidCount === 0)) {
    box.classList.add("hidden");
    box.innerHTML = "";
    return;
  }

  box.classList.remove("hidden");

  if (payout.paidCount === 0) {
    box.innerHTML = `
      <h3 style="margin:0; font-size:17px; font-weight:900; color:#92400e;">🏆 Reparto Oficial de Premios</h3>
      <p class="help-text" style="margin:0; color:#78350f;">No hay boletos pagados confirmados en esta jornada. Solo los boletos pagados tienen derecho a premio.</p>
    `;
    return;
  }

  const fmtList = (arr) =>
    arr.map((w) => `<strong>#${w.num || ""} ${escapeHtml(w.name)}</strong>`).join(" · ");

  const firstBadge =
    payout.firstWinners.length > 1
      ? `${escapeHtml(payout.firstShareText)} c/u (${payout.firstWinners.length} empatados)`
      : escapeHtml(payout.firstShareText);

  const secondHtml =
    payout.secondWinners.length > 0
      ? `
        <div class="payout-tier">
          <div class="payout-tier-head">
            <span style="font-size:14px; font-weight:900;">🥈 2do Lugar (${escapeHtml(state.config.prize2)}) · ${payout.secondScore} aciertos</span>
            <span class="payout-amount">${
              payout.secondWinners.length > 1
                ? `${escapeHtml(payout.secondShareText)} c/u (${payout.secondWinners.length} empatados)`
                : escapeHtml(payout.secondShareText)
            }</span>
          </div>
          <div class="payout-winners">${fmtList(payout.secondWinners)}</div>
        </div>`
      : `
        <div class="payout-tier">
          <div style="font-size:13px; font-weight:700; color:var(--muted);">🥈 2do Lugar: sin participantes en segundo puntaje (todos los boletos pagados empataron en 1er lugar).</div>
        </div>`;

  const unpaidNote =
    payout.unpaidCount > 0
      ? `<p class="help-text" style="margin:0; color:#92400e;">⚠️ ${payout.unpaidCount} boleto${payout.unpaidCount === 1 ? "" : "s"} sin pago confirmado no participa${payout.unpaidCount === 1 ? "" : "n"} en el reparto de premios.</p>`
      : "";

  box.innerHTML = `
    <div>
      <h3 style="margin:0; font-size:17px; font-weight:900; color:#92400e;">🏆 Reparto Oficial de Premios</h3>
      <p class="help-text" style="margin-top:2px; color:#78350f;">Solo boletos pagados · En caso de empate se reparte en partes iguales automáticamente.</p>
    </div>
    <div class="payout-tier gold">
      <div class="payout-tier-head">
        <span style="font-size:14px; font-weight:900; color:#92400e;">🥇 1er Lugar (${escapeHtml(state.config.prize1)}) · ${payout.firstScore} aciertos</span>
        <span class="payout-amount">${firstBadge}</span>
      </div>
      <div class="payout-winners">${fmtList(payout.firstWinners)}</div>
    </div>
    ${secondHtml}
    ${unpaidNote}
  `;
}

function scoreEntry(entry) {
  let hits = 0;
  let played = 0;
  state.config.matches.forEach((_, idx) => {
    const off = state.officialResults[idx];
    if (off) {
      played++;
      if ((entry.picks || [])[idx] === off) hits++;
    }
  });
  return { hits, played };
}

function updateLiveIndicators() {
  const total = state.config.matches.length;
  const played = state.officialResults.filter(Boolean).length;
  const isLive = played < total;
  const dot = document.getElementById("tabLiveDot");
  if (dot) dot.classList.toggle("hidden", !isLive);
}

function renderLiveView() {
  const totalMatches = state.config.matches.length;
  const playedCount = state.officialResults.filter(Boolean).length;
  const remainingCount = totalMatches - playedCount;
  const isLive = remainingCount > 0;

  const remainingText =
    remainingCount === 0
      ? "Jornada terminada"
      : remainingCount === 1
      ? "Falta 1 partido por jugar"
      : `Faltan ${remainingCount} partidos por jugar`;

  updateLiveIndicators();

  const statusPill = document.getElementById("liveStatusPill");
  const lbBadge = document.getElementById("leaderboardLiveBadge");
  if (isLive) {
    statusPill.className = "status-pill live";
    statusPill.innerHTML = `<span class="live-dot-wrap"><span class="live-dot-ping"></span><span class="live-dot-core"></span></span>EN VIVO · JORNADA EN CURSO`;
    lbBadge.className = "status-pill live";
    lbBadge.innerHTML = `<span class="live-dot-wrap" style="width:8px; height:8px;"><span class="live-dot-ping"></span><span class="live-dot-core" style="width:8px; height:8px;"></span></span>EN VIVO`;
  } else {
    statusPill.className = "status-pill final";
    statusPill.textContent = "🏁 JORNADA FINALIZADA";
    lbBadge.className = "status-pill final";
    lbBadge.textContent = "🏁 FINAL";
  }

  document.getElementById("livePlayedSub").innerHTML =
    `<strong>${playedCount} de ${totalMatches} jugados</strong> · <span class="badge-rem">${remainingText}</span>`;

  // Marcadores oficiales
  document.getElementById("officialStrip").innerHTML = state.config.matches
    .map((m, idx) => {
      const r = state.officialResults[idx];
      const badge =
        r === "L"
          ? `<span class="tag tag-win">L · ${escapeHtml(m.home)}</span>`
          : r === "E"
          ? `<span class="tag tag-draw">E · Empate</span>`
          : r === "V"
          ? `<span class="tag tag-win">V · ${escapeHtml(m.away)}</span>`
          : `<span class="tag tag-wait">Pendiente</span>`;
      const isGala = isFinalGalaMatch(m, idx);
      const rowCls = isGala ? "official-row final-gala-row" : "official-row";
      const prefix = isGala ? "🏆 " : "";
      const suffix = isGala
        ? /ida/i.test(String(m.meta || m.gala || ""))
          ? " · Final Ida"
          : /vuelta/i.test(String(m.meta || m.gala || ""))
          ? " · Final Vuelta"
          : " · Gran Final"
        : "";
      return `<div class="${rowCls}"><span class="truncate">${prefix}${idx + 1}. ${escapeHtml(m.home)} vs ${escapeHtml(m.away)}${suffix}</span>${badge}</div>`;
    })
    .join("");

  // Ranking con todas las quinielas registradas (confirmadas y por confirmar)
  const ranked = state.entries
    .map((e) => ({ ...e, ...scoreEntry(e) }))
    .sort((a, b) => b.hits - a.hits || (Number(a.num) || 9999) - (Number(b.num) || 9999));

  const uniqueScores = [...new Set(ranked.map((r) => r.hits))];
  const firstScore = uniqueScores[0] ?? -1;
  const secondScore = uniqueScores[1] ?? -1;

  const payout = !isLive ? computeFinalPayout(ranked, state.config) : null;
  renderFinalPayoutCard(payout, isLive);

  const sel = document.getElementById("livePlayerSelect");
  const detailBox = document.getElementById("selectedEntryDetail");

  if (ranked.length === 0) {
    sel.innerHTML = `<option value="">Aún no hay quinielas registradas</option>`;
    detailBox.classList.add("hidden");
    detailBox.innerHTML = "";
    document.getElementById("liveCountBadge").textContent = "0 quinielas";
    document.getElementById("leaderboardSubtitle").textContent = "Aún no hay registros en esta jornada.";
    document.getElementById("leaderboardList").innerHTML = "";
    document.getElementById("toggleAllBtn").classList.add("hidden");
    return;
  }

  const query = (document.getElementById("liveSearch").value || "").trim().toLowerCase();
  const filtered = query ? ranked.filter((e) => e.name.toLowerCase().includes(query) || String(e.num).includes(query)) : ranked;
  const selectOptions = query ? filtered : ranked;
  const placeholderText = query
    ? selectOptions.length > 0
      ? `— ${selectOptions.length} coincidencia${selectOptions.length === 1 ? "" : "s"}, elige tu apodo —`
      : "— Sin coincidencias —"
    : "— Selecciona tu apodo —";

  sel.innerHTML =
    `<option value="" ${!state.selectedLiveId ? "selected" : ""}>${placeholderText}</option>` +
    selectOptions
      .map((e) => `<option value="${escapeHtml(e.id)}" ${e.id === state.selectedLiveId ? "selected" : ""}>#${e.num || ""} ${escapeHtml(e.name)} (${e.hits} aciertos${e.paid ? "" : " · ⏳ Por confirmar"})</option>`)
      .join("");

  const active = state.selectedLiveId ? ranked.find((e) => e.id === state.selectedLiveId) : null;

  if (!active) {
    detailBox.classList.add("hidden");
    detailBox.innerHTML = "";
  } else {
    const tier = active.hits === firstScore ? 1 : active.hits === secondScore ? 2 : ranked.findIndex((x) => x.id === active.id) + 1;
    const maxPts = active.hits + remainingCount;
    let finalPrizeNote = "";
    if (!isLive && payout) {
      if (payout.firstIds.has(active.id)) {
        finalPrizeNote =
          payout.firstWinners.length > 1
            ? ` · <strong style="color:#b45309;">🏆 Empate 1er lugar: ${escapeHtml(payout.firstShareText)}</strong>`
            : ` · <strong style="color:#b45309;">🏆 Ganador 1er lugar: ${escapeHtml(payout.firstShareText)}</strong>`;
      } else if (payout.secondIds.has(active.id)) {
        finalPrizeNote =
          payout.secondWinners.length > 1
            ? ` · <strong style="color:#075985;">🥈 Empate 2do lugar: ${escapeHtml(payout.secondShareText)}</strong>`
            : ` · <strong style="color:#075985;">🥈 2do lugar: ${escapeHtml(payout.secondShareText)}</strong>`;
      } else if (!active.paid) {
        finalPrizeNote = ` · <strong style="color:#b45309;">Sin derecho a premio (no pagado)</strong>`;
      }
    }

    detailBox.classList.remove("hidden");
    detailBox.innerHTML = `
    <div class="summary-row" style="flex-wrap:wrap; border-bottom:1px solid var(--border-soft); padding-bottom:10px;">
      <div>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <span style="font-size:17px; font-weight:900;">#${active.num || ""} · ${escapeHtml(active.name)}</span>
          <button type="button" class="link-btn" style="font-size:12px; color:var(--muted);" onclick="selectLiveEntry('')">✕ Ocultar</button>
        </div>
        <div style="font-size:12px; font-weight:700; color:var(--muted);">
          ${isLive ? `Lugar provisional #${tier}` : `Lugar final #${tier}`} ·
          ${active.paid ? `<span style="color:#15803d;">🎟️ Boleto confirmado</span>` : `<span style="color:#b45309;">⏳ Por confirmar pago</span>`}${finalPrizeNote}
        </div>
      </div>
      <div style="text-align:right;">
        <span class="tag" style="background:var(--emerald); color:#fff; font-size:15px; padding:6px 12px; border-radius:12px;">
          ${active.hits} aciertos
        </span>
        <div class="help-text" style="margin-top:4px;">
          ${isLive ? `${remainingText} · Máx. ${maxPts} pts` : `Final: ${active.hits} de ${totalMatches}`}
        </div>
      </div>
    </div>
    <div class="grid-2">
      ${state.config.matches
        .map((m, idx) => {
          const p = (active.picks || [])[idx] || "-";
          const off = state.officialResults[idx];
          const text = p === "L" ? m.home : p === "E" ? "Empate" : p === "V" ? m.away : "-";
          let cls = "";
          let icon = "⏳";
          if (off) {
            if (p === off) { cls = "hit"; icon = "✅"; }
            else { cls = "miss"; icon = "❌"; }
          }
          return `<div class="detail-pick ${cls}"><span class="truncate">${idx + 1}. ${escapeHtml(m.home)} vs ${escapeHtml(m.away)}</span><span style="white-space:nowrap;">${icon} ${p} (${escapeHtml(text)})</span></div>`;
        })
        .join("")}
    </div>
  `;
  }

  // Tabla de Posiciones Top 10 (todas las quinielas registradas)
  const visible = query || state.showAllLeaderboard ? filtered : filtered.slice(0, 10);

  document.getElementById("liveCountBadge").textContent = `${ranked.length} quiniela${ranked.length === 1 ? "" : "s"}`;
  document.getElementById("leaderboardSubtitle").textContent = isLive
    ? `Posiciones provisionales · ${remainingText} — ¡todavía cualquiera puede remontar!`
    : `Resultados finales · Premios solo a boletos pagados (reparto en partes iguales en caso de empate).`;

  const lbEl = document.getElementById("leaderboardList");
  lbEl.innerHTML = visible.length
    ? visible
        .map((e) => {
          const pos = ranked.findIndex((r) => r.id === e.id) + 1;
          let medal = `#${pos}`;
          let statusTag = "";

          if (isLive) {
            const isFirst = playedCount > 0 && e.hits === firstScore;
            const isSecond = playedCount > 0 && e.hits === secondScore;
            medal = isFirst ? "🥇" : isSecond ? "🥈" : `#${pos}`;
            if (isFirst) statusTag = `<span class="tag tag-lead1">🔥 Va en 1er lugar</span>`;
            else if (isSecond) statusTag = `<span class="tag tag-lead2">⚡ Va en 2do lugar</span>`;
          } else if (payout) {
            const isPaidFirst = payout.firstIds.has(e.id);
            const isPaidSecond = payout.secondIds.has(e.id);
            medal = isPaidFirst ? "🥇" : isPaidSecond ? "🥈" : `#${pos}`;
            if (isPaidFirst) {
              statusTag =
                payout.firstWinners.length > 1
                  ? `<span class="tag tag-champ1">🏆 Empate 1er lugar (${escapeHtml(payout.firstShareText)} c/u)</span>`
                  : `<span class="tag tag-champ1">🏆 Ganador 1er lugar (${escapeHtml(payout.firstShareText)})</span>`;
            } else if (isPaidSecond) {
              statusTag =
                payout.secondWinners.length > 1
                  ? `<span class="tag tag-champ2">🥈 Empate 2do lugar (${escapeHtml(payout.secondShareText)} c/u)</span>`
                  : `<span class="tag tag-champ2">🥈 2do lugar (${escapeHtml(payout.secondShareText)})</span>`;
            } else if (!e.paid) {
              statusTag = `<span class="tag tag-unpaid-final">⚠️ Sin pago · Sin premio</span>`;
            }
          }

          const subLine = !e.paid
            ? `<div class="lb-sub" style="color:#b45309;">⏳ Boleto #${e.num || ""} · ${isLive ? "Por confirmar pago" : "Sin pago confirmado"}</div>`
            : `<div class="lb-sub">${isLive ? `Boleto #${e.num || ""} · Puede llegar hasta ${e.hits + remainingCount} pts` : `Boleto #${e.num || ""} · Boleto confirmado`}</div>`;

          const selectedCls = e.id === state.selectedLiveId ? "selected" : "";
          return `
            <button type="button" class="lb-row ${selectedCls}" onclick="selectLiveEntry('${escapeHtml(e.id)}')">
              <div class="lb-left">
                <span class="lb-medal">${medal}</span>
                <div style="min-width:0;">
                  <div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px;">
                    <span class="lb-name truncate">${escapeHtml(e.name)}</span>
                    ${statusTag}
                  </div>
                  ${subLine}
                </div>
              </div>
              <div style="text-align:right; flex-shrink:0;">
                <div class="lb-pts">${e.hits} pts</div>
                ${isLive ? `<div class="help-text" style="margin-top:3px;">Faltan ${remainingCount}</div>` : ""}
              </div>
            </button>`;
        })
        .join("")
    : `<div class="help-text">Sin coincidencias.</div>`;

  const toggleBtn = document.getElementById("toggleAllBtn");
  if (!query && filtered.length > 10) {
    toggleBtn.classList.remove("hidden");
    toggleBtn.textContent = state.showAllLeaderboard ? "Ver solo Top 10" : `Ver las ${filtered.length} quinielas completas`;
  } else {
    toggleBtn.classList.add("hidden");
  }
}

function selectLiveEntry(id) {
  state.selectedLiveId = id || null;
  renderLiveView();
}

function toggleShowAllLeaderboard() {
  state.showAllLeaderboard = !state.showAllLeaderboard;
  renderLiveView();
}

// ==================== PANEL PRIVADO DE NOLO ====================
function openAdminGate() {
  if (state.adminUnlocked) {
    switchTab("admin");
    return;
  }
  document.getElementById("pinInput").value = "";
  document.getElementById("pinError").classList.add("hidden");
  toggleModal("pinModal", true);
  setTimeout(() => document.getElementById("pinInput").focus(), 60);
}

function verifyPin() {
  const val = document.getElementById("pinInput").value.trim();
  if (val === String(state.config.adminPin || "Nolo85")) {
    state.adminUnlocked = true;
    document.getElementById("tabAdmin").classList.remove("hidden");
    toggleModal("pinModal", false);
    switchTab("admin");
  } else {
    document.getElementById("pinError").classList.remove("hidden");
  }
}

function lockAdmin() {
  state.adminUnlocked = false;
  document.getElementById("tabAdmin").classList.add("hidden");
  switchTab("client");
}

function renderAdminView() {
  updateCloudNotices();
  renderAdminReception();
  renderAdminVisits();
  renderAdminResults();
  renderAdminPayments();

  document.getElementById("admSubtitle").value = state.config.subtitle;
  document.getElementById("admPhone").value = state.config.whatsapp;
  document.getElementById("admPrize1").value = state.config.prize1;
  document.getElementById("admPrize2").value = state.config.prize2;
  document.getElementById("admCost").value = state.config.cost;
  document.getElementById("admBank").value = state.config.bankInfo;
  document.getElementById("admMatches").value = state.config.matches
    .map((m) => `${m.home} vs ${m.away} | ${m.meta || ""}`)
    .join("\n");
}

function getLocalDateKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

async function trackVisitIfNeeded() {
  if (window.location.hash === "#nolo") return;
  const apiUrl = (state.config.apiUrl || "").trim();
  if (!apiUrl) return;

  try {
    if (sessionStorage.getItem(STORAGE_KEYS.visitSession)) return;
    sessionStorage.setItem(STORAGE_KEYS.visitSession, "1");
  } catch (_) {}

  let isUnique = false;
  try {
    if (!localStorage.getItem(STORAGE_KEYS.visitorId)) {
      isUnique = true;
      localStorage.setItem(
        STORAGE_KEYS.visitorId,
        "v-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8)
      );
    }
  } catch (_) {}

  try {
    const resp = await postToCloud({ action: "visit", isUnique });
    if (resp && resp.ok && resp.visits) {
      state.visits = resp.visits;
      if (resp.todayKey) state.todayKey = String(resp.todayKey);
      if (state.adminUnlocked) renderAdminVisits();
    }
  } catch (_) {}
}

function renderAdminVisits() {
  const todayEl = document.getElementById("admVisitsToday");
  const uniqueEl = document.getElementById("admVisitsUnique");
  const totalEl = document.getElementById("admVisitsTotal");
  const metaEl = document.getElementById("admVisitsMeta");
  if (!todayEl || !uniqueEl || !totalEl || !metaEl) return;

  if (!state.visits) {
    todayEl.textContent = "—";
    uniqueEl.textContent = "—";
    totalEl.textContent = "—";
    metaEl.textContent = state.cloudMode
      ? "⏳ Pendiente: pega el nuevo google-apps-script.gs en Apps Script e implementa una nueva versión para activar el conteo."
      : "Conecta Google Sheets (apiUrl) para ver el conteo de visitas.";
    return;
  }

  const key = state.todayKey || getLocalDateKey();
  const dayStats = (state.visits.byDay && state.visits.byDay[key]) || {};
  const todayCount = Number(dayStats.total) || 0;
  const uniqueCount = Number(state.visits.unique) || 0;
  const totalCount = Number(state.visits.total) || 0;

  todayEl.textContent = todayCount.toLocaleString("es-MX");
  uniqueEl.textContent = uniqueCount.toLocaleString("es-MX");
  totalEl.textContent = totalCount.toLocaleString("es-MX");
  metaEl.textContent = state.visits.lastVisitAt
    ? `Solo visible aquí · Última visita: ${state.visits.lastVisitAt}`
    : "Solo visible aquí · Aún sin visitas registradas.";
}

async function resetVisitsCounter() {
  if (!state.cloudMode) return;
  if (!confirm("¿Reiniciar el contador interno de visitas a 0?")) return;
  const btn = document.getElementById("resetVisitsBtn");
  if (btn) {
    btn.disabled = true;
    btn.textContent = "⏳...";
  }
  try {
    const resp = await postToCloud({ action: "resetVisits", pin: state.config.adminPin });
    if (resp && resp.ok) {
      state.visits = resp.visits || { total: 0, unique: 0, byDay: {}, lastVisitAt: "" };
      renderAdminVisits();
    } else {
      alert("No se pudo reiniciar (asegúrate de actualizar Apps Script primero).");
    }
  } catch (e) {
    alert("Error al reiniciar visitas: " + e.message);
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "Reiniciar";
    }
  }
}

function renderAdminReception() {
  const closed = !!state.config.submissionsClosed;
  const card = document.getElementById("adminReceptionCard");
  const title = document.getElementById("adminReceptionTitle");
  const sub = document.getElementById("adminReceptionSub");
  const btn = document.getElementById("toggleClosedBtn");
  if (!card || !btn) return;

  if (closed) {
    card.style.borderColor = "var(--red-border)";
    card.style.background = "var(--red-soft)";
    title.textContent = "🔴 Recepción de quinielas CERRADA";
    sub.textContent = "Nadie puede enviar quinielas nuevas hasta que vuelvas a abrir la recepción.";
    btn.className = "btn btn-whatsapp";
    btn.style.width = "auto";
    btn.style.padding = "10px 14px";
    btn.style.fontSize = "13px";
    btn.textContent = "🔓 Abrir recepción";
  } else {
    card.style.borderColor = "var(--emerald-border)";
    card.style.background = "var(--emerald-soft)";
    title.textContent = "🟢 Recepción de quinielas ABIERTA";
    sub.textContent = "Los participantes pueden llenar y enviar nuevas quinielas.";
    btn.className = "btn btn-red";
    btn.style.width = "auto";
    btn.style.padding = "10px 14px";
    btn.style.fontSize = "13px";
    btn.textContent = "🔒 Cerrar recepción";
  }
}

async function toggleSubmissionsClosed() {
  const btn = document.getElementById("toggleClosedBtn");
  const nextClosed = !state.config.submissionsClosed;
  const msg = nextClosed
    ? "¿Cerrar la recepción de quinielas? Ya nadie podrá enviar quinielas nuevas hasta que la vuelvas a abrir."
    : "¿Reabrir la recepción para permitir nuevas quinielas?";
  if (!confirm(msg)) return;

  state.config.submissionsClosed = nextClosed;
  if (btn) {
    btn.disabled = true;
    btn.textContent = "⏳ Guardando...";
  }
  try {
    await syncConfigToCloud();
  } catch (e) {
    alert("Error actualizando recepción: " + e.message);
  } finally {
    if (btn) btn.disabled = false;
    renderAdminReception();
    renderClosedState();
  }
}

function renderAdminResults() {
  document.getElementById("adminResultsList").innerHTML = state.config.matches
    .map((m, idx) => {
      const r = state.officialResults[idx] || "";
      const b = (c) => `<button type="button" class="res-btn ${r === c ? "active" : ""}" onclick="setOfficialResult(${idx}, '${c}')">${c}</button>`;
      return `
        <div class="official-row">
          <span class="truncate">${idx + 1}. ${escapeHtml(m.home)} vs ${escapeHtml(m.away)}</span>
          <div style="display:flex; gap:5px; flex-shrink:0;">${b("L")}${b("E")}${b("V")}</div>
        </div>`;
    })
    .join("");
}

function setOfficialResult(idx, code) {
  state.officialResults[idx] = state.officialResults[idx] === code ? "" : code;
  renderAdminResults();
  updateLiveIndicators();
}

function clearOfficialResults() {
  state.officialResults = state.config.matches.map(() => "");
  renderAdminResults();
  updateLiveIndicators();
}

async function saveOfficialResults() {
  const btn = document.getElementById("saveResultsBtn");
  btn.textContent = "⏳ Guardando...";
  if (state.cloudMode) {
    try {
      if (!state.cloudConfigSynced) {
        await postToCloud({
          action: "updateConfig",
          pin: state.config.adminPin,
          config: stripSeedFromConfig(state.config)
        });
        state.cloudConfigSynced = true;
      }
      await postToCloud({
        action: "updateResults",
        pin: state.config.adminPin,
        officialResults: state.officialResults
      });
    } catch (e) {
      alert("Error al guardar en Google Sheets: " + e.message);
    }
  } else {
    persistLocalFallback();
  }
  btn.textContent = "✅ ¡Guardado!";
  setTimeout(() => (btn.textContent = "💾 Guardar resultados en vivo"), 1500);
}

function renderAdminPayments() {
  const q = (document.getElementById("adminSearchEntry").value || "").trim().toLowerCase();
  const paidCount = state.entries.filter((e) => e.paid).length;
  const unpaidCount = state.entries.length - paidCount;
  document.getElementById("adminPaidSummary").textContent = `${paidCount} / ${state.entries.length} confirmados`;

  const purgeBtn = document.getElementById("purgeUnpaidBtn");
  if (purgeBtn) {
    purgeBtn.classList.toggle("hidden", unpaidCount === 0);
    purgeBtn.textContent = `🧹 Eliminar todas las no pagadas (${unpaidCount})`;
  }

  const list = state.entries.filter((e) => !q || e.name.toLowerCase().includes(q) || String(e.num).includes(q));
  document.getElementById("adminPaymentsList").innerHTML = list.length
    ? list
        .map(
          (e) => `
        <div class="official-row">
          <div style="min-width:0;">
            <div style="font-weight:900;" class="truncate">#${e.num || ""} · ${escapeHtml(e.name)}</div>
            <div class="mono" style="font-size:11px; color:var(--muted);">${(e.picks || []).join(" ")}</div>
          </div>
          <div style="display:flex; align-items:center; gap:5px; flex-shrink:0;">
            <button type="button" class="res-btn ${e.paid ? "active" : ""}" onclick="togglePaidEntry('${escapeHtml(e.id)}')">
              ${e.paid ? "🎟️ Confirmado" : "⏳ Por validar"}
            </button>
            <button type="button" class="res-btn" title="Eliminar boleto" style="color:var(--red); border-color:var(--red-border); background:var(--red-soft);" onclick="deleteEntry('${escapeHtml(e.id)}')">
              🗑️
            </button>
          </div>
        </div>`
        )
        .join("")
    : `<div class="help-text">Sin quinielas registradas todavía.</div>`;
}

async function deleteEntry(id) {
  const entry = state.entries.find((e) => e.id === id);
  if (!entry) return;
  if (!confirm(`¿Eliminar la quiniela #${entry.num || ""} de ${entry.name}?`)) return;

  const del = new Set(Array.isArray(state.config.deletedIds) ? state.config.deletedIds : []);
  del.add(id);
  state.config.deletedIds = [...del];
  state.entries = state.entries.filter((e) => e.id !== id);
  if (state.selectedLiveId === id) state.selectedLiveId = null;

  renderAdminPayments();
  renderLiveView();
  try {
    await syncConfigToCloud();
  } catch (e) {
    alert("Error al eliminar en Google Sheets: " + e.message);
  }
}

async function purgeUnpaidEntries() {
  const unpaid = state.entries.filter((e) => !e.paid);
  if (unpaid.length === 0) return;
  if (!confirm(`¿Eliminar las ${unpaid.length} quiniela${unpaid.length === 1 ? "" : "s"} no pagada${unpaid.length === 1 ? "" : "s"} (Por validar)?\n\nSolo quedarán las quinielas confirmadas.`)) {
    return;
  }

  const del = new Set(Array.isArray(state.config.deletedIds) ? state.config.deletedIds : []);
  unpaid.forEach((e) => del.add(e.id));
  state.config.deletedIds = [...del];
  state.entries = state.entries.filter((e) => e.paid);
  if (state.selectedLiveId && del.has(state.selectedLiveId)) state.selectedLiveId = null;

  renderAdminPayments();
  renderLiveView();
  try {
    await syncConfigToCloud();
  } catch (e) {
    alert("Error al limpiar no pagadas en Google Sheets: " + e.message);
  }
}

async function togglePaidEntry(id) {
  const entry = state.entries.find((e) => e.id === id);
  if (!entry) return;
  entry.paid = !entry.paid;
  renderAdminPayments();
  renderLiveView();

  if (String(id).startsWith("seed-")) {
    state.config.seedPaidMap = state.config.seedPaidMap || {};
    state.config.seedPaidMap[id] = entry.paid;
    if (state.cloudMode) {
      try {
        await postToCloud({
          action: "updateConfig",
          pin: state.config.adminPin,
          config: stripSeedFromConfig(state.config)
        });
        state.cloudConfigSynced = true;
      } catch (e) {
        console.warn(e);
      }
    } else {
      persistLocalFallback();
    }
    return;
  }

  if (state.cloudMode) {
    try {
      await postToCloud({ action: "togglePaid", pin: state.config.adminPin, id, paid: entry.paid });
    } catch (e) {
      console.warn(e);
    }
  } else {
    persistLocalFallback();
  }
}

async function saveAdminConfig() {
  const lines = document.getElementById("admMatches").value.split("\n").map((l) => l.trim()).filter(Boolean);
  const parsed = [];
  lines.forEach((line) => {
    const [teamsPart, metaPart] = line.split("|");
    const parts = (teamsPart || "").split(/\s+vs\.?\s+/i);
    if (parts.length >= 2) {
      parsed.push({ home: parts[0].trim(), away: parts[1].trim(), meta: (metaPart || "Partido").trim() });
    }
  });

  state.config.subtitle = document.getElementById("admSubtitle").value.trim() || state.config.subtitle;
  state.config.whatsapp = document.getElementById("admPhone").value.trim() || state.config.whatsapp;
  state.config.prize1 = document.getElementById("admPrize1").value.trim() || state.config.prize1;
  state.config.prize2 = document.getElementById("admPrize2").value.trim() || state.config.prize2;
  state.config.cost = Math.max(1, parseInt(document.getElementById("admCost").value, 10) || 100);
  state.config.bankInfo = document.getElementById("admBank").value.trim() || state.config.bankInfo;

  if (parsed.length > 0) {
    const prevByKey = new Map(
      (state.config.matches || []).map((m) => [`${m.home}|${m.away}`, m])
    );
    state.config.matches = parsed.map((m) => {
      const prev = prevByKey.get(`${m.home}|${m.away}`);
      if (prev && (prev.gala || prev.tbdNote)) {
        return {
          ...m,
          ...(prev.gala ? { gala: prev.gala } : {}),
          ...(prev.galaBadge ? { galaBadge: prev.galaBadge } : {}),
          ...(prev.tbdNote ? { tbdNote: prev.tbdNote } : {})
        };
      }
      return m;
    });
    state.officialResults = parsed.map((_, i) => state.officialResults[i] || "");
    state.currentPicks = {};
    state.savedEntries = [];
  }

  const btn = document.getElementById("saveConfigBtn");
  btn.textContent = "⏳ Guardando...";
  if (state.cloudMode) {
    try {
      await postToCloud({
        action: "updateConfig",
        pin: state.config.adminPin,
        config: stripSeedFromConfig(state.config)
      });
      state.cloudConfigSynced = true;
    } catch (e) {
      alert("Error guardando configuración: " + e.message);
    }
  } else {
    persistLocalFallback();
  }
  renderHeader();
  renderMatches();
  renderAdminResults();
  btn.textContent = "✅ ¡Cambios guardados!";
  setTimeout(() => (btn.textContent = "✅ Guardar cambios de la jornada"), 1800);
}

function copyConfigJs() {
  const out = "window.QUINIEGOOOL_CONFIG = " + JSON.stringify(state.config, null, 2) + ";\n";
  navigator.clipboard.writeText(out).then(() => alert("✅ config.js copiado al portapapeles."));
}

function exportCsv() {
  const headers = ["Folio", "Apodo", ...state.config.matches.map((m, i) => `P${i + 1} ${m.home} vs ${m.away}`), "Clave", "Aciertos", "Confirmado"];
  const rows = state.entries.map((e) => {
    const s = scoreEntry(e);
    return [e.num || "", `"${String(e.name).replace(/"/g, '""')}"`, ...(e.picks || []), (e.picks || []).join(""), s.hits, e.paid ? "SI" : "NO"].join(",");
  });
  const blob = new Blob(["\uFEFF" + headers.join(",") + "\n" + rows.join("\n")], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "quiniegoool_registros.csv";
  a.click();
}

// ==================== INICIO ====================
(function init() {
  loadLocalFallbackData();
  renderHeader();
  renderMatches();
  updateLiveIndicators();
  updateCloudNotices();

  if (window.location.hash === "#nolo") {
    openAdminGate();
  }
  if ((state.config.apiUrl || "").trim()) {
    refreshFromCloud(false);
    trackVisitIfNeeded();
  }
})();
