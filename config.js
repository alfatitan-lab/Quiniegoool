// Configuración principal de QUINIEGOOOL
// Puedes editar estos datos aquí o directamente desde el Panel de Nolo (#nolo) cuando conectes Google Sheets.

window.QUINIEGOOOL_CONFIG = {
  brand: "QUINIEGOOOL",
  subtitle: "Diciembre · Viernes 18 a Martes 22",
  whatsapp: "524131182468", // WhatsApp de Nolo (413 118 2468)
  cost: 200,
  prize1: "Por definir",
  prize2: "Por definir",
  closeNote: "Viernes 18 · 5:00 PM",
  scheduleNotice: "Los partidos #1 (Final Ida) y #15 (Final Vuelta) de Liga MX Femenil tienen horario por confirmar por ajuste de calendario en el Estadio Banorte.",
  deliveryNote: "Al finalizar la jornada del martes 22 de diciembre",
  bankInfo: "BBVA · Tarjeta: 4152 3147 1544 5931",
  rulesNote: "Quiniela no pagada y resulte ganadora no tiene derecho a premio sin excepción alguna. En caso de empate en 1er o 2do lugar, el premio se reparte en partes iguales únicamente entre boletos pagados. Error en contra o a favor es irremediable.",

  // Identificador de jornada actual (evita mezclar datos/boletos de jornadas anteriores en Google Sheets)
  jornadaId: "2026-12-18-22-15p",
  jornadaStartedAt: 1797350000000,
  submissionsClosed: false,

  // Pega aquí la URL de tu Google Apps Script Web App (ver README.md) para activar
  // guardado automático en Google Sheets + resultados en vivo para todos los celulares.
  // Si lo dejas vacío "", la página funciona en modo WhatsApp directo + demostración local.
  apiUrl: "https://script.google.com/macros/s/AKfycbwylvCnRFtk8vkRQ_zM6g5wXnPlYCxeOqaCh88L-ql8KlCsK7f4VKcB6byufi2vNpK2/exec",

  // PIN sencillo para abrir el Panel de Nolo (al pie de página o entrando con #nolo)
  adminPin: "2026",

  // Partidos de la jornada (15 partidos · sin dobles ni triples: solo L, E o V)
  matches: [
    {
      home: "Monterrey (F)",
      away: "América (F)",
      meta: "Final Ida Liga MX Femenil · Vie 18 (Hora por confirmar)",
      gala: "FINAL IDA · LIGA MX FEMENIL",
      galaBadge: "✦ IDA ✦",
      tbdNote: "Horario por confirmar por ajuste de calendario en el Estadio Banorte"
    },
    { home: "Barcelona", away: "Real Sociedad", meta: "Liga España · Sáb 2:00 PM" },
    { home: "Valencia", away: "Espanyol", meta: "Liga España · Sáb 9:15 AM" },
    { home: "Osasuna", away: "Villarreal", meta: "Liga España · Sáb 11:30 AM" },
    { home: "Celta de Vigo", away: "Atlético Madrid", meta: "Liga España · Dom 9:15 AM" },
    { home: "Athletic Club", away: "Real Betis", meta: "Liga España · Lun 2:00 PM" },
    { home: "AC Milan", away: "Como", meta: "Serie A Italia · Sáb 11:00 AM" },
    { home: "Roma", away: "Juventus", meta: "Serie A Italia · Sáb 1:45 PM" },
    { home: "Atalanta", away: "Napoli", meta: "Serie A Italia · Dom 1:45 PM" },
    { home: "Brentford", away: "Newcastle", meta: "Premier · Sáb 6:30 AM" },
    { home: "Liverpool", away: "Tottenham", meta: "Premier · Sáb 11:30 AM" },
    { home: "Nottingham Forest", away: "Everton", meta: "Premier · Dom 8:00 AM" },
    { home: "Arsenal", away: "Manch. United", meta: "Premier · Dom 10:30 AM" },
    { home: "Chelsea", away: "Aston Villa", meta: "Premier · Lun 2:00 PM" },
    {
      home: "América (F)",
      away: "Monterrey (F)",
      meta: "Final Vuelta Liga MX Femenil · Mar 22 (Por confirmar)",
      gala: "FINAL VUELTA · LIGA MX FEMENIL",
      galaBadge: "✦ VUELTA ✦",
      tbdNote: "Horario por confirmar por ajuste de calendario en el Estadio Banorte"
    }
  ],

  // Marcadores oficiales por defecto (15 partidos pendientes al inicio de la jornada)
  initialOfficialResults: ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],

  // Participantes precargados (vacío al abrir nueva jornada)
  seedEntries: []
};