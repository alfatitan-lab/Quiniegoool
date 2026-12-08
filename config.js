// Configuración principal de QUINIEGOOOL
// Puedes editar estos datos aquí o directamente desde el Panel de Nolo (#nolo) cuando conectes Google Sheets.

window.QUINIEGOOOL_CONFIG = {
  brand: "QUINIEGOOOL",
  subtitle: "Diciembre · Juegos Miércoles 2 a Jueves 3",
  whatsapp: "524131182468", // WhatsApp de Nolo (413 118 2468)
  cost: 100,
  prize1: "$5,000",
  prize2: "$900",
  deliveryNote: "Este viernes a las 2:00 PM",
  bankInfo: "BBVA · Tarjeta: 4152 3147 1544 5931",
  rulesNote: "Quiniela no pagada no tiene derecho a premio sin excepción. Error en contra o a favor es irremediable.",

  // Pega aquí la URL de tu Google Apps Script Web App (ver README.md) para activar
  // guardado automático en Google Sheets + resultados en vivo para todos los celulares.
  // Si lo dejas vacío "", la página funciona en modo WhatsApp directo + demostración local.
  apiUrl: "https://script.google.com/macros/s/AKfycbwylvCnRFtk8vkRQ_zM6g5wXnPlYCxeOqaCh88L-ql8KlCsK7f4VKcB6byufi2vNpK2/exec",

  // PIN sencillo para abrir el Panel de Nolo (al pie de página o entrando con #nolo)
  adminPin: "2026",

  // Partidos de la jornada (sin dobles ni triples: solo L, E o V)
  matches: [
    { home: "Toluca", away: "Cruz Azul", meta: "Semifinal Liga MX · 2:00 PM" },
    { home: "Monterrey", away: "Guadalajara", meta: "Semifinal Liga MX · 2:00 PM" },
    { home: "Real Sociedad", away: "Real Madrid", meta: "Liga España · Mié 12:00 PM" },
    { home: "Barcelona", away: "Atlético Madrid", meta: "Liga España · Mié 2:30 PM" },
    { home: "Chelsea", away: "Crystal Palace", meta: "Premier · Mié 1:30 PM" },
    { home: "Liverpool", away: "Sunderland", meta: "Premier · Mié 1:30 PM" },
    { home: "Manch. City", away: "Leeds", meta: "Premier · Mié 1:30 PM" },
    { home: "Bournemouth", away: "Brighton", meta: "Premier · Mié 2:15 PM" },
    { home: "Aston Villa", away: "Everton", meta: "Premier · Mié 2:15 PM" },
    { home: "Brentford", away: "Arsenal", meta: "Premier · Mié 2:15 PM" },
    { home: "Newcastle", away: "Manch. United", meta: "Premier · Mié 2:15 PM" }
  ],

  // Marcadores oficiales por defecto (solo usados si aún no conectas apiUrl)
  initialOfficialResults: ["L", "E", "V", "L", "L", "L", "L", "", "", "", ""]
};
