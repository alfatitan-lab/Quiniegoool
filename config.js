// Configuración principal de QUINIEGOOOL
// Puedes editar estos datos aquí o directamente desde el Panel de Nolo (#nolo) cuando conectes Google Sheets.

window.QUINIEGOOOL_CONFIG = {
  brand: "QUINIEGOOOL",
  subtitle: "Diciembre · Juegos Jueves 10 a Domingo 13",
  whatsapp: "524131182468", // WhatsApp de Nolo (413 118 2468)
  cost: 100,
  prize1: "$5,000",
  prize2: "$800",
  deliveryNote: "Al finalizar la jornada del domingo 13 de diciembre",
  bankInfo: "BBVA · Tarjeta: 4152 3147 1544 5931",
  rulesNote: "Quiniela no pagada y resulte ganadora no tiene derecho a premio sin excepción alguna. Error en contra o a favor es irremediable.",

  // Identificador de jornada actual (evita mezclar datos/boletos de jornadas anteriores en Google Sheets)
  jornadaId: "2026-12-final-10-13",
  jornadaStartedAt: 1796915100000,

  // Pega aquí la URL de tu Google Apps Script Web App (ver README.md) para activar
  // guardado automático en Google Sheets + resultados en vivo para todos los celulares.
  // Si lo dejas vacío "", la página funciona en modo WhatsApp directo + demostración local.
  apiUrl: "https://script.google.com/macros/s/AKfycbwylvCnRFtk8vkRQ_zM6g5wXnPlYCxeOqaCh88L-ql8KlCsK7f4VKcB6byufi2vNpK2/exec",

  // PIN sencillo para abrir el Panel de Nolo (al pie de página o entrando con #nolo)
  adminPin: "2026",

  // Partidos de la jornada (sin dobles ni triples: solo L, E o V)
  matches: [
    { home: "Cruz Azul", away: "Guadalajara", meta: "Final Liga MX · Jue 8:00 PM" },
    { home: "Manch. City", away: "Chelsea", meta: "Premier · Sáb 11:30 AM" },
    { home: "Liverpool", away: "Leeds", meta: "Premier · Sáb 9:00 AM" },
    { home: "Villarreal", away: "Rayo Vallecano", meta: "Liga España · Sáb 9:15 AM" },
    { home: "Pumas (F)", away: "América (F)", meta: "Liga MX Femenil · Vie 7:00 PM" },
    { home: "Monterrey (F)", away: "Chivas (F)", meta: "Liga MX Femenil · Sáb 7:00 PM" },
    { home: "Arsenal", away: "Bournemouth", meta: "Premier · Dom 8:00 AM" },
    { home: "Crystal Palace", away: "Manch. United", meta: "Premier · Dom 1:00 PM" },
    { home: "Lazio", away: "Roma", meta: "Serie A Italia · Dom 5:30 AM" },
    { home: "Napoli", away: "AC Milan", meta: "Serie A Italia · Dom 1:45 PM" },
    { home: "Guadalajara", away: "Cruz Azul", meta: "Final Liga MX · Dom 8:00 PM" }
  ],

  // Marcadores oficiales por defecto (todos pendientes al inicio de la jornada)
  initialOfficialResults: ["", "", "", "", "", "", "", "", "", "", ""],

  // Participantes precargados de la jornada (vacío al iniciar recepción de quinielas)
  seedEntries: []
};
