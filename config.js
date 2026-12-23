// Configuración principal de QUINIEGOOOL
// Puedes editar estos datos aquí o directamente desde el Panel de Nolo (#nolo) cuando conectes Google Sheets.

window.QUINIEGOOOL_CONFIG = {
  brand: "QUINIEGOOOL",
  subtitle: "Diciembre · Sábado 26 a Lunes 28",
  whatsapp: "524131182468", // WhatsApp de Nolo (413 118 2468)
  cost: 100,
  prize1: "Por determinar",
  prize2: "Por determinar",
  closeNote: "",
  scheduleNotice: "",
  deliveryNote: "Al finalizar la jornada del lunes 28 de diciembre",
  bankInfo: "BBVA · Tarjeta: 4152 3147 1544 5931",
  rulesNote: "Quiniela no pagada y resulte ganadora no tiene derecho a premio sin excepción alguna. En caso de empate en 1er o 2do lugar, el premio se reparte en partes iguales únicamente entre boletos pagados. Error en contra o a favor es irremediable.",

  // Identificador de jornada actual (evita mezclar datos/boletos de jornadas anteriores en Google Sheets)
  jornadaId: "2026-12-26-28-10p",
  jornadaStartedAt: 1798000000000,
  submissionsClosed: false,
  deletedIds: [],

  // Ganadores oficiales de la jornada pasada (se muestran de forma discreta en el modal Estilo A)
  previousWinners: {
    jornadaLabel: "Diciembre 18–22",
    summary: "15 partidos · 70 boletos verificados",
    totalPrizesText: "$10,000 / $1,000",
    firstPlace: {
      prize: "$10,000",
      eachPrize: "$10,000",
      hits: 11,
      totalMatches: 15,
      winners: [{ num: 13, name: "ROGERROGELIO" }]
    },
    secondPlace: {
      prize: "$1,000",
      eachPrize: "$1,000",
      hits: 10,
      totalMatches: 15,
      winners: [{ num: 8, name: "CARLOS H" }]
    }
  },

  // Pega aquí la URL de tu Google Apps Script Web App (ver README.md) para activar
  // guardado automático en Google Sheets + resultados en vivo para todos los celulares.
  // Si lo dejas vacío "", la página funciona en modo WhatsApp directo + demostración local.
  apiUrl: "https://script.google.com/macros/s/AKfycbwylvCnRFtk8vkRQ_zM6g5wXnPlYCxeOqaCh88L-ql8KlCsK7f4VKcB6byufi2vNpK2/exec",

  // PIN sencillo para abrir el Panel de Nolo (al pie de página o entrando con #nolo)
  adminPin: "2026",

  // Partidos de la jornada (10 partidos · sin dobles ni triples: solo L, E o V)
  matches: [
    { home: "Necaxa", away: "Morelia", meta: "Amistoso · Lun 28 · 10:00 AM" },
    { home: "Tijuana", away: "Puebla", meta: "Amistoso · Lun 28 · Por confirmar" },
    { home: "Aston Villa", away: "Leeds", meta: "Premier League · Sáb 6:30 AM" },
    { home: "Everton", away: "Sunderland", meta: "Premier League · Sáb 9:00 AM" },
    { home: "Fulham", away: "Brighton", meta: "Premier League · Sáb 9:00 AM" },
    { home: "Tottenham", away: "Bournemouth", meta: "Premier League · Sáb 9:00 AM" },
    { home: "Newcastle", away: "Manch. City", meta: "Premier League · Sáb 2:00 PM" },
    { home: "Coventry", away: "Chelsea", meta: "Premier League · Dom 8:00 AM" },
    { home: "Manch. United", away: "Nottingham Forest", meta: "Premier League · Dom 10:30 AM" },
    { home: "Crystal Palace", away: "Arsenal", meta: "Premier League · Sáb 1:00 PM" }
  ],

  // Marcadores oficiales por defecto (10 partidos pendientes al inicio de la jornada)
  initialOfficialResults: ["", "", "", "", "", "", "", "", "", ""],

  // Participantes precargados de la hoja oficial (vacío al abrir nueva jornada)
  seedEntries: []
};
