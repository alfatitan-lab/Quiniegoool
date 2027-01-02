/**
 * QUINIEGOOOL — Backend 100% gratuito en Google Sheets (Google Apps Script)
 *
 * Cómo instalarlo (2 minutos):
 * 1. Crea una hoja nueva en https://sheets.new llamada "Quiniegoool".
 * 2. Menú Extensiones → Apps Script.
 * 3. Borra el código de ejemplo y pega TODO este archivo. Guarda (Ctrl+S).
 * 4. Botón azul "Implementar" → "Nueva implementación" → Tipo: "Aplicación web".
 *    - Ejecutar como: "Yo"
 *    - Quién tiene acceso: "Cualquier persona"
 * 5. Copia la URL que termina en /exec y pégala en config.js dentro de apiUrl.
 */

const ADMIN_PIN = "Nolo85"; // Cámbialo aquí y en config.js si deseas otro PIN
const SHEET_ENTRIES = "Quinielas";
const SHEET_CONFIG = "Config";

function getOrInitSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let shEntries = ss.getSheetByName(SHEET_ENTRIES);
  if (!shEntries) {
    shEntries = ss.insertSheet(SHEET_ENTRIES);
    shEntries.appendRow([
      "ID", "Folio", "Fecha", "Apodo", "Clave", "Confirmado", "PronosticosJSON"
    ]);
    shEntries.setFrozenRows(1);
  }

  let shConfig = ss.getSheetByName(SHEET_CONFIG);
  if (!shConfig) {
    shConfig = ss.insertSheet(SHEET_CONFIG);
    shConfig.appendRow(["Clave", "ValorJSON"]);
    shConfig.setFrozenRows(1);
    shConfig.appendRow(["config", ""]);
    shConfig.appendRow(["officialResults", "[]"]);
    shConfig.appendRow(["visits", "{}"]);
  }

  return { shEntries, shConfig };
}

function readConfigMap(shConfig) {
  const rows = shConfig.getDataRange().getValues();
  const map = {};
  for (let i = 1; i < rows.length; i++) {
    const key = String(rows[i][0] || "").trim();
    const raw = String(rows[i][1] || "").trim();
    if (key) map[key] = raw;
  }
  return map;
}

function writeConfigKey(shConfig, key, valueObj) {
  const rows = shConfig.getDataRange().getValues();
  const str = JSON.stringify(valueObj);
  for (let i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === key) {
      shConfig.getRange(i + 1, 2).setValue(str);
      return;
    }
  }
  shConfig.appendRow([key, str]);
}

function readAllEntries(shEntries) {
  const rows = shEntries.getDataRange().getValues();
  const list = [];
  for (let i = 1; i < rows.length; i++) {
    const id = String(rows[i][0] || "").trim();
    if (!id) continue;
    let picks = [];
    try { picks = JSON.parse(rows[i][6] || "[]"); } catch (_) { picks = String(rows[i][4] || "").split(""); }
    list.push({
      id: id,
      num: Number(rows[i][1]) || i,
      createdAt: String(rows[i][2] || ""),
      name: String(rows[i][3] || ""),
      picks: picks,
      paid: String(rows[i][5] || "").toUpperCase() === "SI"
    });
  }
  return list;
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function normalizeVisits(rawObj) {
  const v = rawObj && typeof rawObj === "object" ? rawObj : {};
  const byDay = v.byDay && typeof v.byDay === "object" ? v.byDay : {};
  return {
    total: Number(v.total) || 0,
    unique: Number(v.unique) || 0,
    byDay: byDay,
    lastVisitAt: String(v.lastVisitAt || "")
  };
}

function doGet(e) {
  try {
    const { shEntries, shConfig } = getOrInitSheets();
    const map = readConfigMap(shConfig);
    let config = null;
    let officialResults = [];
    let visits = null;
    try { if (map.config) config = JSON.parse(map.config); } catch (_) {}
    try { if (map.officialResults) officialResults = JSON.parse(map.officialResults); } catch (_) {}
    try { if (map.visits) visits = normalizeVisits(JSON.parse(map.visits)); } catch (_) {}
    if (!visits) visits = normalizeVisits({});

    const todayKey = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd");

    return jsonOut({
      ok: true,
      config: config,
      officialResults: officialResults,
      entries: readAllEntries(shEntries),
      visits: visits,
      todayKey: todayKey
    });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const action = body.action || "";
    const { shEntries, shConfig } = getOrInitSheets();

    if (action === "visit") {
      const map = readConfigMap(shConfig);
      let visits = normalizeVisits({});
      try { if (map.visits) visits = normalizeVisits(JSON.parse(map.visits)); } catch (_) {}

      const now = new Date();
      const tz = Session.getScriptTimeZone();
      const dayKey = Utilities.formatDate(now, tz, "yyyy-MM-dd");
      const nowStr = Utilities.formatDate(now, tz, "yyyy-MM-dd HH:mm:ss");
      const isUnique = Boolean(body.isUnique);

      visits.total += 1;
      if (isUnique) visits.unique += 1;
      if (!visits.byDay[dayKey] || typeof visits.byDay[dayKey] !== "object") {
        visits.byDay[dayKey] = { total: 0, unique: 0 };
      }
      visits.byDay[dayKey].total = (Number(visits.byDay[dayKey].total) || 0) + 1;
      if (isUnique) {
        visits.byDay[dayKey].unique = (Number(visits.byDay[dayKey].unique) || 0) + 1;
      }
      visits.lastVisitAt = nowStr;

      // Mantener solo los últimos 30 días en byDay para mantener la celda ligera
      const days = Object.keys(visits.byDay).sort();
      while (days.length > 30) {
        delete visits.byDay[days.shift()];
      }

      writeConfigKey(shConfig, "visits", visits);
      return jsonOut({ ok: true, visits: visits, todayKey: dayKey });
    }

    if (action === "submit") {
      const map = readConfigMap(shConfig);
      try {
        const cfg = map.config ? JSON.parse(map.config) : null;
        if (cfg && (cfg.submissionsClosed || cfg.closed)) {
          return jsonOut({ ok: false, error: "La quiniela ya está cerrada." });
        }
      } catch (_) {}

      const incoming = Array.isArray(body.entries) ? body.entries : [];
      if (incoming.length === 0) return jsonOut({ ok: false, error: "Sin quinielas" });

      const existing = readAllEntries(shEntries);
      let nextFolio = existing.reduce((m, x) => Math.max(m, Number(x.num) || 0), 0);
      let lastId = "";

      const nowStr = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm:ss");
      incoming.forEach(function (item) {
        nextFolio++;
        const id = "q-" + Date.now() + "-" + nextFolio;
        const picks = Array.isArray(item.picks) ? item.picks : [];
        const name = String(item.name || "SIN NOMBRE").trim().toUpperCase();
        shEntries.appendRow([
          id,
          nextFolio,
          nowStr,
          name,
          picks.join(""),
          "NO",
          JSON.stringify(picks)
        ]);
        lastId = id;
      });

      return jsonOut({ ok: true, lastId: lastId, entries: readAllEntries(shEntries) });
    }

    // Acciones de administrador protegidas por PIN
    if (String(body.pin || "") !== ADMIN_PIN) {
      return jsonOut({ ok: false, error: "PIN incorrecto" });
    }

    if (action === "updateResults") {
      const results = Array.isArray(body.officialResults) ? body.officialResults : [];
      writeConfigKey(shConfig, "officialResults", results);
      return jsonOut({ ok: true });
    }

    if (action === "togglePaid") {
      const targetId = String(body.id || "");
      const paidVal = body.paid ? "SI" : "NO";
      const rows = shEntries.getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]) === targetId) {
          shEntries.getRange(i + 1, 6).setValue(paidVal);
          break;
        }
      }
      return jsonOut({ ok: true });
    }

    if (action === "updateConfig") {
      const cfg = body.config || {};
      delete cfg.apiUrl;
      delete cfg.adminPin;
      writeConfigKey(shConfig, "config", cfg);
      return jsonOut({ ok: true });
    }

    if (action === "resetVisits") {
      const empty = normalizeVisits({});
      writeConfigKey(shConfig, "visits", empty);
      return jsonOut({ ok: true, visits: empty });
    }

    return jsonOut({ ok: false, error: "Acción no reconocida" });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
