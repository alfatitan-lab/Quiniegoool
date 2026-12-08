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

const ADMIN_PIN = "2026"; // Cámbialo aquí y en config.js si deseas otro PIN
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

function doGet(e) {
  try {
    const { shEntries, shConfig } = getOrInitSheets();
    const map = readConfigMap(shConfig);
    let config = null;
    let officialResults = [];
    try { if (map.config) config = JSON.parse(map.config); } catch (_) {}
    try { if (map.officialResults) officialResults = JSON.parse(map.officialResults); } catch (_) {}

    return jsonOut({
      ok: true,
      config: config,
      officialResults: officialResults,
      entries: readAllEntries(shEntries)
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

    if (action === "submit") {
      const map = readConfigMap(shConfig);
      try {
        const cfg = map.config ? JSON.parse(map.config) : null;
        if (cfg && cfg.closed) {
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

    return jsonOut({ ok: false, error: "Acción no reconocida" });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
