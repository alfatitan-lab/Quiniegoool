// Configuración principal de QUINIEGOOOL
// Puedes editar estos datos aquí o directamente desde el Panel de Nolo (#nolo) cuando conectes Google Sheets.

window.QUINIEGOOOL_CONFIG = {
  brand: "QUINIEGOOOL",
  subtitle: "Diciembre · Juegos Jueves 10 a Domingo 13",
  whatsapp: "524131182468", // WhatsApp de Nolo (413 118 2468)
  cost: 100,
  prize1: "$5,000",
  prize2: "$1,000",
  deliveryNote: "Al finalizar la jornada del domingo 13 de diciembre",
  bankInfo: "BBVA · Tarjeta: 4152 3147 1544 5931",
  rulesNote: "Quiniela no pagada y resulte ganadora no tiene derecho a premio sin excepción alguna. Error en contra o a favor es irremediable.",

  // Identificador de jornada actual (evita mezclar datos/boletos de jornadas anteriores en Google Sheets)
  jornadaId: "2026-12-final-10-13",
  jornadaStartedAt: 1796957400000,
  submissionsClosed: true,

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

  // Participantes precargados de la hoja oficial de la jornada (78 quinielas)
  seedEntries: [
    { id: "seed-fn-1", num: 1, name: "RULAS", picks: ["L","L","L","E","V","V","L","V","V","L","V"], paid: true },
    { id: "seed-fn-2", num: 2, name: "MARIA-ROGE", picks: ["L","L","V","L","V","L","L","V","V","V","L"], paid: true },
    { id: "seed-fn-3", num: 3, name: "GERARDOYAÑEZ", picks: ["L","V","L","L","V","V","L","V","V","V","V"], paid: true },
    { id: "seed-fn-4", num: 4, name: "YAÑEZ", picks: ["L","L","L","V","L","L","V","V","L","V","E"], paid: true },
    { id: "seed-fn-5", num: 5, name: "PINTO", picks: ["L","L","L","L","V","L","L","V","V","L","V"], paid: true },
    { id: "seed-fn-6", num: 6, name: "PINTO", picks: ["L","E","L","E","E","E","L","L","E","E","V"], paid: true },
    { id: "seed-fn-7", num: 7, name: "ALEJANDRO", picks: ["L","V","L","L","V","L","L","L","V","V","V"], paid: true },
    { id: "seed-fn-8", num: 8, name: "CARLOS H", picks: ["V","L","L","E","V","L","L","V","L","V","E"], paid: true },
    { id: "seed-fn-9", num: 9, name: "JUAN 1", picks: ["E","V","E","L","E","V","V","L","V","L","V"], paid: true },
    { id: "seed-fn-10", num: 10, name: "12-dic-26", picks: ["L","L","V","L","V","L","L","E","L","E","E"], paid: true },
    { id: "seed-fn-11", num: 11, name: "SNAKE", picks: ["L","L","E","L","V","L","L","E","E","V","L"], paid: true },
    { id: "seed-fn-12", num: 12, name: "LALO JC", picks: ["E","L","L","L","E","E","E","V","E","E","E"], paid: true },
    { id: "seed-fn-13", num: 13, name: "A-MENDOZA", picks: ["E","E","E","V","V","L","L","V","E","V","E"], paid: true },
    { id: "seed-fn-14", num: 14, name: "AMERICA", picks: ["E","L","L","E","V","L","E","V","V","E","E"], paid: true },
    { id: "seed-fn-15", num: 15, name: "LUIS CARNICERO", picks: ["L","L","L","L","V","L","L","L","L","E","E"], paid: true },
    { id: "seed-fn-16", num: 16, name: "MIGUEL CALERAS", picks: ["L","L","L","L","V","L","L","L","V","L","E"], paid: true },
    { id: "seed-fn-17", num: 17, name: "DAVID -P", picks: ["E","V","L","L","V","V","V","V","V","L","L"], paid: true },
    { id: "seed-fn-18", num: 18, name: "TYTYNO", picks: ["L","L","L","L","V","L","L","L","V","L","V"], paid: true },
    { id: "seed-fn-19", num: 19, name: "MONKEYD", picks: ["L","L","L","L","V","L","L","E","L","L","L"], paid: true },
    { id: "seed-fn-20", num: 20, name: "EL TAL", picks: ["L","L","L","E","V","L","L","L","E","V","L"], paid: true },
    { id: "seed-fn-21", num: 21, name: "PEREZ RAMIREZ", picks: ["V","L","L","E","V","V","L","E","V","L","L"], paid: true },
    { id: "seed-fn-22", num: 22, name: "G.G.CH", picks: ["L","L","L","L","V","L","L","L","L","E","V"], paid: true },
    { id: "seed-fn-23", num: 23, name: "JARDZ", picks: ["L","L","L","L","V","L","L","L","L","E","L"], paid: true },
    { id: "seed-fn-24", num: 24, name: "JARDZ", picks: ["L","L","L","L","E","L","L","V","E","V","E"], paid: true },
    { id: "seed-fn-25", num: 25, name: "JARDZ", picks: ["E","L","L","L","V","L","L","E","L","L","L"], paid: true },
    { id: "seed-fn-26", num: 26, name: "MUÑECO", picks: ["L","E","L","L","E","L","E","E","L","L","V"], paid: true },
    { id: "seed-fn-27", num: 27, name: "MUÑECO", picks: ["E","L","L","E","V","L","L","V","E","V","L"], paid: true },
    { id: "seed-fn-28", num: 28, name: "PARTICIPANTE", picks: ["L","L","L","L","E","L","L","L","L","E","E"], paid: true },
    { id: "seed-fn-29", num: 29, name: "PARTICIPANTE", picks: ["L","L","E","L","V","L","L","E","E","V","E"], paid: true },
    { id: "seed-fn-30", num: 30, name: "ARTURO G", picks: ["L","L","E","L","V","V","L","E","V","E","L"], paid: true },
    { id: "seed-fn-31", num: 31, name: "MX", picks: ["E","L","L","V","V","E","L","E","V","E","V"], paid: true },
    { id: "seed-fn-32", num: 32, name: "MANDUJANO", picks: ["L","V","V","L","V","L","L","V","V","V","V"], paid: true },
    { id: "seed-fn-33", num: 33, name: "VALETACOS", picks: ["L","L","L","E","V","L","E","L","L","L","E"], paid: true },
    { id: "seed-fn-34", num: 34, name: "C-7", picks: ["L","L","L","E","V","L","L","V","E","E","L"], paid: true },
    { id: "seed-fn-35", num: 35, name: "#1", picks: ["L","L","L","L","V","L","L","V","V","L","V"], paid: true },
    { id: "seed-fn-36", num: 36, name: "MARTINEZ", picks: ["L","L","L","L","V","L","L","V","L","V","E"], paid: true },
    { id: "seed-fn-37", num: 37, name: "AUTO GOL", picks: ["L","L","L","L","V","L","E","L","E","V","L"], paid: true },
    { id: "seed-fn-38", num: 38, name: "AUTO GOL", picks: ["E","L","L","L","V","L","L","E","V","E","E"], paid: true },
    { id: "seed-fn-39", num: 39, name: "LOTTAR", picks: ["L","L","E","L","E","L","L","E","E","V","L"], paid: true },
    { id: "seed-fn-40", num: 40, name: "KIMURA", picks: ["E","E","L","L","L","L","L","V","L","E","L"], paid: true },
    { id: "seed-fn-41", num: 41, name: "POBREPOLLO", picks: ["E","L","L","L","V","L","L","V","L","L","L"], paid: true },
    { id: "seed-fn-42", num: 42, name: "ROGERRGELIO", picks: ["L","E","L","E","V","V","L","V","E","L","L"], paid: true },
    { id: "seed-fn-43", num: 43, name: "ROGEEROGELIO", picks: ["E","L","L","L","V","L","L","L","L","L","E"], paid: true },
    { id: "seed-fn-44", num: 44, name: "ROGERROGELIO", picks: ["V","V","L","L","L","E","L","L","V","V","E"], paid: true },
    { id: "seed-fn-45", num: 45, name: "GIGANTITO", picks: ["L","V","L","L","V","L","L","L","E","L","L"], paid: true },
    { id: "seed-fn-46", num: 46, name: "GIGANTITO", picks: ["L","L","L","E","V","E","L","V","V","V","E"], paid: true },
    { id: "seed-fn-47", num: 47, name: "ESTRELLAS", picks: ["L","L","L","L","V","L","L","V","V","L","L"], paid: true },
    { id: "seed-fn-48", num: 48, name: "PASTEL", picks: ["V","L","L","L","V","L","L","V","L","V","L"], paid: true },
    { id: "seed-fn-49", num: 49, name: "SOY FELIZ", picks: ["V","E","L","V","E","L","E","V","V","V","L"], paid: true },
    { id: "seed-fn-50", num: 50, name: "EL FEO", picks: ["E","L","L","E","E","V","L","V","V","V","L"], paid: true },
    { id: "seed-fn-51", num: 51, name: "PICOLIN", picks: ["L","E","L","L","V","L","L","L","V","E","L"], paid: true },
    { id: "seed-fn-52", num: 52, name: "BOLA", picks: ["L","L","L","E","L","V","L","V","V","L","V"], paid: true },
    { id: "seed-fn-53", num: 53, name: "MANELIN", picks: ["L","L","L","L","L","L","L","L","L","L","L"], paid: true },
    { id: "seed-fn-54", num: 54, name: "NACHO G.P", picks: ["L","L","V","L","V","L","L","L","L","L","L"], paid: true },
    { id: "seed-fn-55", num: 55, name: "ERICK", picks: ["E","E","L","L","V","L","L","V","L","V","V"], paid: true },
    { id: "seed-fn-56", num: 56, name: "POTRILLO", picks: ["L","L","L","L","E","L","L","E","L","V","V"], paid: true },
    { id: "seed-fn-57", num: 57, name: "F.PC.", picks: ["L","L","L","L","V","L","L","L","V","V","V"], paid: true },
    { id: "seed-fn-58", num: 58, name: "CHOCO-MART", picks: ["L","L","L","L","L","L","L","L","L","L","V"], paid: true },
    { id: "seed-fn-59", num: 59, name: "LZH", picks: ["L","L","E","L","E","L","L","E","E","V","L"], paid: true },
    { id: "seed-fn-60", num: 60, name: "C.R.E.", picks: ["E","L","L","L","V","L","L","V","L","E","E"], paid: true },
    { id: "seed-fn-61", num: 61, name: "FANIO", picks: ["E","L","L","L","L","V","L","L","V","L","E"], paid: true },
    { id: "seed-fn-62", num: 62, name: "CHAPARRA", picks: ["L","E","V","L","V","V","L","V","V","L","E"], paid: true },
    { id: "seed-fn-63", num: 63, name: "GERARDO V", picks: ["V","L","L","L","V","V","L","V","L","V","L"], paid: true },
    { id: "seed-fn-64", num: 64, name: "CAGUAMA", picks: ["L","L","E","L","V","L","L","L","E","V","E"], paid: true },
    { id: "seed-fn-65", num: 65, name: "ALEJANDRO V", picks: ["L","L","L","L","V","L","L","V","L","V","V"], paid: true },
    { id: "seed-fn-66", num: 66, name: "CANO", picks: ["E","V","L","V","V","L","V","V","E","L","V"], paid: true },
    { id: "seed-fn-67", num: 67, name: "CHICHO", picks: ["L","L","L","L","V","L","L","V","V","V","L"], paid: true },
    { id: "seed-fn-68", num: 68, name: "CUNDIS", picks: ["V","L","L","L","V","V","L","V","L","L","L"], paid: true },
    { id: "seed-fn-69", num: 69, name: "CACHAMAN", picks: ["L","V","L","V","V","L","V","L","E","E","L"], paid: true },
    { id: "seed-fn-70", num: 70, name: "AMERIYARIS", picks: ["L","L","L","L","V","L","E","L","E","L","L"], paid: true },
    { id: "seed-fn-71", num: 71, name: "FANTASMA", picks: ["L","L","L","L","V","V","L","L","V","L","V"], paid: true },
    { id: "seed-fn-72", num: 72, name: "LALOTE", picks: ["L","L","L","L","V","L","L","V","E","L","E"], paid: true },
    { id: "seed-fn-73", num: 73, name: "JUANPOLLOS", picks: ["L","V","L","E","V","L","L","V","V","L","E"], paid: true },
    { id: "seed-fn-74", num: 74, name: "PANADERO", picks: ["L","L","L","L","V","V","L","L","V","V","L"], paid: true },
    { id: "seed-fn-75", num: 75, name: "IAN ALEX", picks: ["L","E","L","L","E","L","L","E","V","E","V"], paid: true },
    { id: "seed-fn-76", num: 76, name: "CHOCO", picks: ["L","L","L","L","E","L","L","V","L","L","E"], paid: true },
    { id: "seed-fn-77", num: 77, name: "MONO", picks: ["L","L","L","L","V","L","L","V","E","L","E"], paid: true },
    { id: "seed-fn-78", num: 78, name: "CHUCHENA", picks: ["L","E","L","E","E","L","L","V","E","L","E"], paid: true }
  ]
};