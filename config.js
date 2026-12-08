// Configuración principal de QUINIEGOOOL
// Puedes editar estos datos aquí o directamente desde el Panel de Nolo (#nolo) cuando conectes Google Sheets.

window.QUINIEGOOOL_CONFIG = {
  brand: "QUINIEGOOOL",
  subtitle: "Media Semana · Diciembre",
  whatsapp: "524131182468", // WhatsApp de Nolo (413 118 2468)
  cost: 100,
  prize1: "$5,000",
  prize2: "$800",
  deliveryNote: "Este jueves 10 de diciembre a las 4:00 PM",
  bankInfo: "BBVA · Tarjeta: 4152 3147 1544 5931",
  rulesNote: "Quiniela no pagada y resulte ganadora no tiene derecho a premio sin excepción alguna. Error en contra o a favor es irremediable.",

  // Identificador de jornada actual (evita mezclar datos/boletos de jornadas anteriores en Google Sheets)
  jornadaId: "2026-12-mediasemana",
  jornadaStartedAt: 1796751900000,

  // Cierre de quiniela (true = inhabilita selección y envío; Nolo puede abrir/cerrar desde #nolo)
  closed: true,
  // Día y hora límite de cierre (formato YYYY-MM-DDTHH:mm, editable desde #nolo)
  closeAt: "",

  // Pega aquí la URL de tu Google Apps Script Web App (ver README.md) para activar
  // guardado automático en Google Sheets + resultados en vivo para todos los celulares.
  // Si lo dejas vacío "", la página funciona en modo WhatsApp directo + demostración local.
  apiUrl: "https://script.google.com/macros/s/AKfycbwylvCnRFtk8vkRQ_zM6g5wXnPlYCxeOqaCh88L-ql8KlCsK7f4VKcB6byufi2vNpK2/exec",

  // PIN sencillo para abrir el Panel de Nolo (al pie de página o entrando con #nolo)
  adminPin: "2026",

  // Partidos de la jornada (sin dobles ni triples: solo L, E o V)
  matches: [
    { home: "Palmeiras", away: "Toluca", meta: "Media Semana · Partido 1" },
    { home: "Barcelona", away: "Manch. City", meta: "Media Semana · Partido 2" },
    { home: "Aston Villa", away: "PSG", meta: "Media Semana · Partido 3" },
    { home: "Napoli", away: "Club Brujas", meta: "Media Semana · Partido 4" },
    { home: "Manch. United", away: "RB Leipzig", meta: "Media Semana · Partido 5" },
    { home: "Real Betis", away: "Como", meta: "Media Semana · Partido 6" },
    { home: "Arsenal", away: "Real Madrid", meta: "Media Semana · Partido 7" },
    { home: "Borussia Dortmund", away: "Inter Milán", meta: "Media Semana · Partido 8" },
    { home: "Liverpool", away: "FC Porto", meta: "Media Semana · Partido 9" },
    { home: "PSV", away: "Atlético Madrid", meta: "Media Semana · Partido 10" },
    { home: "Chivas (F)", away: "Monterrey", meta: "Media Semana · Partido 11" }
  ],

  // Marcadores oficiales por defecto (todos pendientes al inicio de la jornada)
  initialOfficialResults: ["", "", "", "", "", "", "", "", "", "", ""],

  // Participantes precargados de la hoja oficial de la jornada (67 quinielas)
  seedEntries: [
    { id: "seed-ms-1", num: 1, name: "JUAN 1", picks: ["V","E","L","V","E","L","L","V","E","L","V"], paid: true },
    { id: "seed-ms-2", num: 2, name: "CARLOS H", picks: ["L","L","V","L","L","E","V","L","L","V","L"], paid: true },
    { id: "seed-ms-3", num: 3, name: "PANADERO", picks: ["L","L","V","L","L","L","V","V","L","V","L"], paid: true },
    { id: "seed-ms-4", num: 4, name: "RULAS", picks: ["V","L","V","L","L","V","V","L","L","V","L"], paid: true },
    { id: "seed-ms-5", num: 5, name: "LUISCARNICERIA", picks: ["E","L","V","V","L","L","V","V","L","V","E"], paid: true },
    { id: "seed-ms-6", num: 6, name: "CHOCO", picks: ["V","L","V","L","L","L","E","L","L","V","L"], paid: true },
    { id: "seed-ms-7", num: 7, name: "LALO JC", picks: ["V","V","E","L","L","L","E","L","E","V","L"], paid: true },
    { id: "seed-ms-8", num: 8, name: "GM", picks: ["L","L","E","V","L","L","E","L","E","E","V"], paid: true },
    { id: "seed-ms-9", num: 9, name: "ALEJANDRO", picks: ["L","L","V","L","L","L","V","V","L","V","L"], paid: true },
    { id: "seed-ms-10", num: 10, name: "PINTO", picks: ["L","L","V","L","L","L","V","L","L","L","L"], paid: true },
    { id: "seed-ms-11", num: 11, name: "PINTO", picks: ["E","V","V","L","L","V","L","V","L","V","L"], paid: true },
    { id: "seed-ms-12", num: 12, name: "ALEXANDER", picks: ["E","E","V","L","V","L","V","E","L","V","E"], paid: true },
    { id: "seed-ms-13", num: 13, name: "IANALEXANDE", picks: ["L","E","V","L","L","V","E","L","E","L","L"], paid: true },
    { id: "seed-ms-14", num: 14, name: "CHAPARRA", picks: ["E","L","L","L","V","E","E","L","V","V","L"], paid: true },
    { id: "seed-ms-15", num: 15, name: "FANIO", picks: ["V","V","L","L","V","L","E","L","L","V","L"], paid: true },
    { id: "seed-ms-16", num: 16, name: "MANDUJANO", picks: ["L","L","V","L","L","L","V","V","L","L","L"], paid: true },
    { id: "seed-ms-17", num: 17, name: "TYTYNO", picks: ["L","L","E","V","L","L","E","L","L","L","V"], paid: true },
    { id: "seed-ms-18", num: 18, name: "C-7", picks: ["E","L","V","L","L","L","V","E","L","V","V"], paid: true },
    { id: "seed-ms-19", num: 19, name: "PPEPAN", picks: ["V","L","L","L","L","L","L","E","L","E","V"], paid: true },
    { id: "seed-ms-20", num: 20, name: "C-7", picks: ["L","L","E","V","E","L","V","E","L","E","V"], paid: true },
    { id: "seed-ms-21", num: 21, name: "GALLETITA", picks: ["L","L","V","E","V","L","E","V","L","L","L"], paid: true },
    { id: "seed-ms-22", num: 22, name: "MANELIN", picks: ["L","L","V","L","L","L","L","L","L","L","L"], paid: true },
    { id: "seed-ms-23", num: 23, name: "NACHO G.P", picks: ["V","L","V","L","E","L","V","L","L","E","L"], paid: true },
    { id: "seed-ms-24", num: 24, name: "MARROQUIN", picks: ["V","L","E","L","E","L","L","E","L","V","L"], paid: true },
    { id: "seed-ms-25", num: 25, name: "A-MENDOZA", picks: ["E","E","E","E","E","E","E","E","E","E","E"], paid: true },
    { id: "seed-ms-26", num: 26, name: "YAÑEZ", picks: ["L","L","V","L","L","L","V","V","L","V","V"], paid: true },
    { id: "seed-ms-27", num: 27, name: "VALETACOS", picks: ["V","L","V","L","E","L","V","L","L","L","L"], paid: true },
    { id: "seed-ms-28", num: 28, name: "MATAMOROS", picks: ["L","L","V","L","L","L","V","L","L","V","L"], paid: true },
    { id: "seed-ms-29", num: 29, name: "EL TEXAS", picks: ["L","L","V","V","L","E","L","E","E","V","L"], paid: true },
    { id: "seed-ms-30", num: 30, name: "GERARDOYAÑEZ", picks: ["V","L","V","L","V","V","L","L","L","V","L"], paid: true },
    { id: "seed-ms-31", num: 31, name: "LOTTAR", picks: ["L","L","V","L","E","L","L","L","E","L","L"], paid: true },
    { id: "seed-ms-32", num: 32, name: "HIZANAGA", picks: ["E","E","E","E","V","E","E","E","L","L","E"], paid: true },
    { id: "seed-ms-33", num: 33, name: "F.PC.", picks: ["L","V","L","L","V","V","L","L","L","L","V"], paid: true },
    { id: "seed-ms-34", num: 34, name: "MIGUELCALERAS", picks: ["L","L","V","V","L","L","L","L","L","L","V"], paid: true },
    { id: "seed-ms-35", num: 35, name: "DAVID P", picks: ["V","L","V","L","L","L","V","V","L","L","L"], paid: true },
    { id: "seed-ms-36", num: 36, name: "MIGUELCALERAS", picks: ["V","E","V","V","L","L","L","L","L","L","V"], paid: true },
    { id: "seed-ms-37", num: 37, name: "ALEJANDRO V", picks: ["L","L","V","L","L","L","V","V","L","L","V"], paid: true },
    { id: "seed-ms-38", num: 38, name: "CANO", picks: ["E","V","V","E","L","L","V","V","E","E","V"], paid: true },
    { id: "seed-ms-39", num: 39, name: "CAGUAMA", picks: ["L","E","V","V","V","V","E","L","L","V","E"], paid: true },
    { id: "seed-ms-40", num: 40, name: "PALETERO", picks: ["E","V","L","V","E","L","V","E","E","E","E"], paid: true },
    { id: "seed-ms-41", num: 41, name: "JDM", picks: ["L","L","V","L","L","E","V","V","L","L","L"], paid: true },
    { id: "seed-ms-42", num: 42, name: "POBREPOLLO", picks: ["V","E","L","E","E","E","V","L","E","E","V"], paid: true },
    { id: "seed-ms-43", num: 43, name: "SAN TA CLAUS", picks: ["L","L","V","E","L","L","E","E","L","L","L"], paid: true },
    { id: "seed-ms-44", num: 44, name: "ROGERROGELIO", picks: ["L","V","V","E","L","V","V","V","L","L","L"], paid: true },
    { id: "seed-ms-45", num: 45, name: "ROGEEROGELIO", picks: ["L","E","V","L","L","V","L","L","L","V","L"], paid: true },
    { id: "seed-ms-46", num: 46, name: "JUAN VASQUE", picks: ["V","L","V","L","L","E","V","V","L","L","E"], paid: true },
    { id: "seed-ms-47", num: 47, name: "GIGANTITO", picks: ["V","E","V","V","E","V","V","L","L","L","L"], paid: true },
    { id: "seed-ms-48", num: 48, name: "GIGANTITO", picks: ["V","E","V","L","L","L","V","E","L","V","L"], paid: true },
    { id: "seed-ms-49", num: 49, name: "GIGANTITO", picks: ["L","E","V","V","E","L","E","L","L","V","E"], paid: true },
    { id: "seed-ms-50", num: 50, name: "EXOTICA", picks: ["V","V","V","V","V","E","E","V","L","V","V"], paid: true },
    { id: "seed-ms-51", num: 51, name: "C-R-E", picks: ["E","L","V","L","L","E","E","V","L","V","E"], paid: true },
    { id: "seed-ms-52", num: 52, name: "JARDZ", picks: ["L","E","V","V","V","V","L","V","L","V","V"], paid: true },
    { id: "seed-ms-53", num: 53, name: "JARDZ", picks: ["E","L","V","V","E","E","L","E","L","L","V"], paid: true },
    { id: "seed-ms-54", num: 54, name: "MUÑECO", picks: ["L","L","V","E","L","L","E","L","L","V","V"], paid: true },
    { id: "seed-ms-55", num: 55, name: "MUÑECO", picks: ["L","L","V","E","E","L","E","L","L","V","E"], paid: true },
    { id: "seed-ms-56", num: 56, name: "PARTICIPANTE", picks: ["E","L","E","V","L","L","V","V","L","V","V"], paid: true },
    { id: "seed-ms-57", num: 57, name: "PARTICIPANTES", picks: ["E","E","V","V","L","E","V","E","L","E","L"], paid: true },
    { id: "seed-ms-58", num: 58, name: "PARTICIPANTES", picks: ["L","L","V","L","L","L","L","L","L","V","V"], paid: true },
    { id: "seed-ms-59", num: 59, name: "AMERIYARIS", picks: ["E","L","V","V","L","L","V","V","L","L","V"], paid: true },
    { id: "seed-ms-60", num: 60, name: "CACHAMAN", picks: ["L","L","L","V","L","E","V","L","V","V","V"], paid: true },
    { id: "seed-ms-61", num: 61, name: "FANTASMA", picks: ["L","L","V","V","L","L","V","V","V","V","L"], paid: true },
    { id: "seed-ms-62", num: 62, name: "LALOTE", picks: ["V","L","L","V","L","L","V","L","L","V","E"], paid: true },
    { id: "seed-ms-63", num: 63, name: "CUNDIS", picks: ["V","L","V","V","L","E","L","L","L","V","L"], paid: true },
    { id: "seed-ms-64", num: 64, name: "PASTEL", picks: ["L","L","L","V","V","L","E","V","L","V","L"], paid: true },
    { id: "seed-ms-65", num: 65, name: "MARTINEZ", picks: ["L","L","V","L","L","L","V","V","L","L","V"], paid: true },
    { id: "seed-ms-66", num: 66, name: "BOLA", picks: ["V","L","V","L","L","L","V","L","L","V","L"], paid: true },
    { id: "seed-ms-67", num: 67, name: "MONO", picks: ["L","L","V","L","E","L","L","E","L","V","L"], paid: true }
  ]
};
