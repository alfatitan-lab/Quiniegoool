// Configuración principal de QUINIEGOOOL
// Puedes editar estos datos aquí o directamente desde el Panel de Nolo (#nolo) cuando conectes Google Sheets.

window.QUINIEGOOOL_CONFIG = {
  brand: "QUINIEGOOOL",
  subtitle: "Diciembre · Viernes 18 a Martes 22",
  whatsapp: "524131182468", // WhatsApp de Nolo (413 118 2468)
  cost: 200,
  prize1: "Por determinar",
  prize2: "Por determinar",
  closeNote: "Viernes 18 · 5:00 PM",
  scheduleNotice: "",
  deliveryNote: "Al finalizar la jornada del martes 22 de diciembre",
  bankInfo: "BBVA · Tarjeta: 4152 3147 1544 5931",
  rulesNote: "Quiniela no pagada y resulte ganadora no tiene derecho a premio sin excepción alguna. En caso de empate en 1er o 2do lugar, el premio se reparte en partes iguales únicamente entre boletos pagados. Error en contra o a favor es irremediable.",

  // Identificador de jornada actual (evita mezclar datos/boletos de jornadas anteriores en Google Sheets)
  jornadaId: "2026-12-18-22-15p",
  jornadaStartedAt: 1797500000000,
  submissionsClosed: false,
  deletedIds: ["q-1797352125203-88", "q-1797356566952-89", "q-1797465959865-90"],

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
      meta: "Final Ida Liga MX Femenil · Vie 18 · 8:00 PM",
      gala: "FINAL IDA · LIGA MX FEMENIL",
      galaBadge: "✦ IDA ✦"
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
      meta: "Final Vuelta Liga MX Femenil · Mar 22 · 8:00 PM",
      gala: "FINAL VUELTA · LIGA MX FEMENIL",
      galaBadge: "✦ VUELTA ✦"
    }
  ],

  // Marcadores oficiales por defecto (15 partidos pendientes al inicio de la jornada)
  initialOfficialResults: ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],

  // Participantes precargados de la hoja oficial (20 quinielas · ILON MUSK y MARROQUÍN verificados sin duplicar)
  seedEntries: [
    { id: "seed-j15-1", num: 1, name: "ALEJANDRO", picks: ["E","L","L","V","V","V","L","L","L","V","L","E","V","L","L"], paid: true },
    { id: "seed-j15-2", num: 2, name: "ILON MUSK", picks: ["L","L","L","V","V","L","L","E","E","V","L","L","L","E","L"], paid: true },
    { id: "seed-j15-3", num: 3, name: "RULAS", picks: ["L","L","L","V","V","L","L","L","L","L","L","E","L","L","L"], paid: true },
    { id: "seed-j15-4", num: 4, name: "RULAS", picks: ["E","L","E","V","V","E","E","L","E","L","L","L","L","E","L"], paid: true },
    { id: "seed-j15-5", num: 5, name: "RULAS", picks: ["V","L","V","L","E","V","V","E","L","E","L","E","L","V","L"], paid: true },
    { id: "seed-j15-6", num: 6, name: "PINTO", picks: ["L","L","L","V","V","V","V","L","V","V","L","L","L","L","L"], paid: true },
    { id: "seed-j15-7", num: 7, name: "JUAN 1", picks: ["L","E","V","L","E","V","E","L","V","L","V","L","V","E","L"], paid: true },
    { id: "seed-j15-8", num: 8, name: "CARLOS H", picks: ["V","L","L","V","V","E","L","V","L","V","L","V","L","V","E"], paid: true },
    { id: "seed-j15-9", num: 9, name: "EL MIKIS", picks: ["L","L","E","V","E","V","V","L","L","L","E","L","L","V","L"], paid: true },
    { id: "seed-j15-10", num: 10, name: "LZH", picks: ["E","L","L","V","V","E","L","E","E","L","L","E","L","V","L"], paid: true },
    { id: "seed-j15-11", num: 11, name: "FLACA ISELA", picks: ["V","L","L","E","V","E","V","L","L","L","V","L","V","L","L"], paid: true },
    { id: "seed-j15-12", num: 12, name: "ROGERROGELIO", picks: ["V","L","L","L","V","E","E","L","L","L","L","L","L","L","L"], paid: true },
    { id: "seed-j15-13", num: 13, name: "ROGERROGELIO", picks: ["V","L","V","V","V","L","L","V","E","L","L","E","L","V","L"], paid: true },
    { id: "seed-j15-14", num: 14, name: "ROGERROGELIO", picks: ["E","E","E","E","V","E","E","V","E","L","L","V","L","E","L"], paid: true },
    { id: "seed-j15-15", num: 15, name: "MIGUELCALERAS", picks: ["L","L","L","V","L","L","L","L","L","L","E","L","L","L","L"], paid: true },
    { id: "seed-j15-16", num: 16, name: "PICOLIN", picks: ["L","L","L","E","E","L","L","V","E","V","L","V","E","L","L"], paid: true },
    { id: "seed-j15-17", num: 17, name: "MARROQUÍN", picks: ["L","L","L","V","V","V","E","L","V","V","L","L","L","L","L"], paid: true },
    { id: "seed-j15-18", num: 18, name: "LALO JC", picks: ["E","L","E","V","V","E","E","L","L","L","E","L","L","L","L"], paid: true },
    { id: "seed-j15-19", num: 19, name: "NACHO GP", picks: ["E","L","E","V","V","E","L","V","L","L","L","V","L","L","L"], paid: true },
    { id: "seed-j15-20", num: 20, name: "IAN ALEX", picks: ["E","L","L","V","V","V","L","E","E","V","L","V","L","L","V"], paid: true }
  ]
};