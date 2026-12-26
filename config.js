// Configuración principal de QUINIEGOOOL
// Puedes editar estos datos aquí o directamente desde el Panel de Nolo (#nolo) cuando conectes Google Sheets.

window.QUINIEGOOOL_CONFIG = {
  brand: "QUINIEGOOOL",
  subtitle: "Diciembre · Sábado 26 a Lunes 28",
  whatsapp: "524131182468", // WhatsApp de Nolo (413 118 2468)
  cost: 100,
  prize1: "$4,000",
  prize2: "$800",
  closeNote: "",
  scheduleNotice: "",
  deliveryNote: "Al finalizar la jornada del lunes 28 de diciembre",
  bankInfo: "BBVA · Tarjeta: 4152 3147 1544 5931",
  rulesNote: "Quiniela no pagada y resulte ganadora no tiene derecho a premio sin excepción alguna. En caso de empate en 1er o 2do lugar, el premio se reparte en partes iguales únicamente entre boletos pagados. Error en contra o a favor es irremediable.",

  // Identificador de jornada actual (evita mezclar datos/boletos de jornadas anteriores en Google Sheets)
  jornadaId: "2026-12-26-28-10p",
  jornadaStartedAt: 1798258000000,
  submissionsClosed: true,
  deletedIds: [
    "q-1798127517420-94",
    "q-1798142685370-95",
    "q-1798169999772-96",
    "q-1798215633708-97",
    "q-1798223470687-98",
    "q-1798253487970-99",
    "q-1798255216453-100",
    "q-1798255216615-101",
    "q-1798256710444-102",
    "q-1798256710624-103",
    "q-1798257058905-104",
    "q-1798257059063-105"
  ],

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

  // Archivo compacto de la jornada pasada (Dic 18–22) para consultar lugar, aciertos y errores (no se sube a Google Sheets)
  previousArchive: {
    officialResults: "VLVVVLEVEVLLLVE",
    matches: [
      ["Monterrey (F)", "América (F)"],
      ["Barcelona", "Real Sociedad"],
      ["Valencia", "Espanyol"],
      ["Osasuna", "Villarreal"],
      ["Celta de Vigo", "Atlético Madrid"],
      ["Athletic Club", "Real Betis"],
      ["AC Milan", "Como"],
      ["Roma", "Juventus"],
      ["Atalanta", "Napoli"],
      ["Brentford", "Newcastle"],
      ["Liverpool", "Tottenham"],
      ["Nottingham Forest", "Everton"],
      ["Arsenal", "Manch. United"],
      ["Chelsea", "Aston Villa"],
      ["América (F)", "Monterrey (F)"]
    ],
    entries: [
      [1,"ALEJANDRO","ELLVVVLLLVLEVLL"],[2,"ILON MUSK","LLLVVLLEEVLLLEL"],[3,"RULAS","LLLVVLLLLLLELLL"],
      [4,"RULAS","ELEVVEELELLLLEL"],[5,"RULAS","VLVLEVVELELELVL"],[6,"PINTO","LLLVVVVLVVLLLLL"],
      [7,"JUAN 1","LEVLEVELVLVLVEL"],[8,"CARLOS H","VLLVVELVLVLVLVE"],[9,"EL MIKIS","LLEVEVVLLLELLVL"],
      [10,"LZH","ELLVVELEELLELVL"],[11,"FLACA ISELA","VLLEVEVLLLVLVLL"],[12,"ROGERROGELIO","VLLLVEELLLLLLLL"],
      [13,"ROGERROGELIO","VLVVVLLVELLELVL"],[14,"ROGERROGELIO","EEEEVEEVELLVLEL"],[15,"MIGUELCALERAS","LLLVLLLLLLELLLL"],
      [16,"PICOLIN","LLLEELLVEVLVELL"],[17,"MARROQUÍN","LLLVVVELVVLLLLL"],[18,"LALO JC","ELEVVEELLLELLLL"],
      [19,"NACHO GP","ELEVVELVLLLVLLL"],[20,"IAN ALEX","ELLVVVLEEVLVLLV"],[21,"MANELIN","LLLVVLLLLLLLLLL"],
      [22,"ANDRES","ELLVEELELVLLLLL"],[23,"A- MENDOZA","EVLLVEEEVVVVVEL"],[24,"MALARAZA","LLLVVELVLELLLLL"],
      [25,"EL TAL","LLLVEVLVVVLVLLL"],[26,"FELIZ VIDAD","ELLVELLEEVLVLLL"],[27,"JUAN POLLOS","ELEEVELEVVVLLLL"],
      [28,"GIGANTITO","ELVVVELLEVVVLLL"],[29,"GIGANTITO","VLVVVVVLVVLELVL"],[30,"NESTOR N.P","ELVVVVLLEVLEELL"],
      [31,"PICHUECA","LLVEEEELLLEELLE"],[32,"PASTEL","LLVVVELLELLVLLV"],[33,"VIEJOSNARF","VLEVVVLLELLELEL"],
      [34,"LOS FEOS","VLLEVVLLVVLEVLL"],[35,"MATAMOROS","VLEVVELLVELLLLL"],[36,"CHAPARRA","ELEVVLLLVVLVLVE"],
      [37,"FANIO","LLLEVVVLLVLLLLE"],[38,"RICARDO","ELLVVVVLVELLLVL"],[39,"LOTTAR","LLVLEVELLELELEL"],
      [40,"KIMURA","ELEEVELEELELLVL"],[41,"EL TEXAS","ELEVVVLELLLVLEL"],[42,"VALE TACOS","LLLEVLLELLLLELL"],
      [43,"GM","VLEVVVLLELLELVL"],[44,"C.R.E","ELLEVELLEELLLEL"],[45,"MUS","ELLVVELLEVLELLL"],
      [46,"POTRILLO","LLLEVVVELLLELLL"],[47,"#1","LLLEVLLLVELLLLL"],[48,"MARTINEZ","LLLVVLLLLLLVLLE"],
      [49,"PARTICIPANTE","ELEVVVLLLELLLLL"],[50,"PARTICIPANTE","ELLEVVEEEELLLLE"],[51,"MUÑECO","LLLVVVLLLELLLLL"],
      [52,"MUÑECO","LLEEVVLLELLLLLL"],[53,"JARDZ","ELLVVVLELELLLLL"],[54,"JARDZ","ELLEVEEEELLELLL"],
      [55,"JARDZ","LLLVVELLLLLLLEL"],[56,"PPP","ELLVVVEEELLLLEL"],[57,"CHOLON","LLLLLLLLLVEVLLL"],
      [58,"AMERIYARIS","ELEEVEVEVVELLLL"],[59,"LALOTE","LLLLVLEEVVLELLL"],[60,"CACHAMAN","VLLVVLLVLVVVLLV"],
      [61,"TAVO","ELEEVVLEVVLELLL"],[62,"GERARDO V","LLLVVELVLVLVLLV"],[63,"CAGUAMA","VLEVVVVELVLLLEL"],
      [64,"LUISCARNICERIA","LLLEVLLLLVLLLLL"],[65,"AGUILAS","EELLVEVLVLELVEL"],[66,"MONO","LLLEVVLELELLLEL"],
      [67,"PANADERO","VLLVVLLLLLVVLLL"],[68,"C-7","VLLEVLLELVLELLL"],[69,"POBREPOLLO","LLLVVLVVVVLLELL"],
      [70,"SANFRANCISCO","ELVVVEVVVVVVLLL"]
    ]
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

  // Participantes precargados de la hoja oficial (59 quinielas verificadas sin duplicados)
  seedEntries: [
    { id: "seed-j10-1", num: 1, name: "ALEJANDRO", picks: ["V","V","L","L","V","L","V","V","L","L"], paid: true },
    { id: "seed-j10-2", num: 2, name: "ALEJANDRO", picks: ["L","L","L","L","L","L","L","V","L","V"], paid: true },
    { id: "seed-j10-3", num: 3, name: "LUISCARNICERIA", picks: ["L","L","L","L","L","L","V","V","L","V"], paid: true },
    { id: "seed-j10-4", num: 4, name: "JUAN 1", picks: ["V","E","V","E","L","V","V","L","E","V"], paid: true },
    { id: "seed-j10-5", num: 5, name: "CARLOS H", picks: ["L","V","L","L","V","L","E","V","L","E"], paid: true },
    { id: "seed-j10-6", num: 6, name: "PITIAS", picks: ["L","L","L","L","L","E","V","V","L","V"], paid: true },
    { id: "seed-j10-7", num: 7, name: "ALEXANDER", picks: ["E","L","L","L","L","E","V","V","L","E"], paid: true },
    { id: "seed-j10-8", num: 8, name: "NACHO GP", picks: ["E","L","L","E","L","L","V","E","V","V"], paid: true },
    { id: "seed-j10-9", num: 9, name: "MIGUELCALERAS", picks: ["E","L","L","L","V","L","E","V","L","V"], paid: true },
    { id: "seed-j10-10", num: 10, name: "LALO JC", picks: ["L","L","L","E","V","E","V","V","L","V"], paid: true },
    { id: "seed-j10-11", num: 11, name: "RULAS", picks: ["L","L","V","L","L","V","V","V","L","V"], paid: true },
    { id: "seed-j10-12", num: 12, name: "REY PIRATAS", picks: ["L","L","L","L","V","E","V","V","L","V"], paid: true },
    { id: "seed-j10-13", num: 13, name: "PINTO", picks: ["L","V","L","L","L","L","V","V","L","V"], paid: true },
    { id: "seed-j10-14", num: 14, name: "PINTO", picks: ["E","E","L","L","E","V","E","V","L","V"], paid: true },
    { id: "seed-j10-15", num: 15, name: "PICHUECA", picks: ["E","L","L","L","L","V","V","E","E","L"], paid: true },
    { id: "seed-j10-16", num: 16, name: "TADEO", picks: ["L","E","V","E","L","L","V","V","E","V"], paid: true },
    { id: "seed-j10-17", num: 17, name: "GIGANTITO", picks: ["L","L","L","E","V","E","V","V","V","V"], paid: true },
    { id: "seed-j10-18", num: 18, name: "GIGANTITO", picks: ["V","L","L","L","L","L","V","V","V","V"], paid: true },
    { id: "seed-j10-19", num: 19, name: "POBREPOLLO", picks: ["L","L","L","L","L","L","V","V","L","V"], paid: true },
    { id: "seed-j10-20", num: 20, name: "ROGERROGELIO", picks: ["E","L","E","E","V","L","V","V","L","V"], paid: true },
    { id: "seed-j10-21", num: 21, name: "ROGERROGELIO", picks: ["L","L","L","L","L","V","E","V","L","V"], paid: true },
    { id: "seed-j10-22", num: 22, name: "ROGEROGELIO", picks: ["L","L","L","V","V","V","V","E","L","V"], paid: true },
    { id: "seed-j10-23", num: 23, name: "TYTY", picks: ["V","L","L","L","L","L","E","V","E","V"], paid: true },
    { id: "seed-j10-24", num: 24, name: "F.PC,", picks: ["L","L","L","L","V","V","V","V","L","V"], paid: true },
    { id: "seed-j10-25", num: 25, name: "EL TEXAS", picks: ["E","E","L","E","V","V","V","V","E","V"], paid: true },
    { id: "seed-j10-26", num: 26, name: "NOEMI", picks: ["E","L","L","L","E","L","E","V","L","V"], paid: true },
    { id: "seed-j10-27", num: 27, name: "MANELIN", picks: ["L","L","L","L","L","L","V","V","L","V"], paid: true },
    { id: "seed-j10-28", num: 28, name: "NAVIDAD", picks: ["L","L","L","E","V","V","V","V","E","V"], paid: true },
    { id: "seed-j10-29", num: 29, name: "GM", picks: ["L","L","L","E","V","E","V","E","V","V"], paid: true },
    { id: "seed-j10-30", num: 30, name: "JARDZ", picks: ["L","E","L","L","V","L","V","V","V","V"], paid: true },
    { id: "seed-j10-31", num: 31, name: "JARDZ", picks: ["L","L","L","L","V","L","V","V","V","V"], paid: true },
    { id: "seed-j10-32", num: 32, name: "MUÑECO", picks: ["L","V","L","L","V","L","V","V","V","V"], paid: true },
    { id: "seed-j10-33", num: 33, name: "MUÑECO", picks: ["L","L","V","E","V","V","E","V","L","E"], paid: true },
    { id: "seed-j10-34", num: 34, name: "PARTICIPANTE", picks: ["L","E","E","L","V","L","E","V","E","E"], paid: true },
    { id: "seed-j10-35", num: 35, name: "PANADERO", picks: ["V","L","L","V","L","L","L","V","L","L"], paid: true },
    { id: "seed-j10-36", num: 36, name: "LOTTAR", picks: ["L","L","E","L","V","L","V","E","E","V"], paid: true },
    { id: "seed-j10-37", num: 37, name: "KIMJURUA", picks: ["L","E","V","L","E","E","E","V","L","V"], paid: true },
    { id: "seed-j10-38", num: 38, name: "FANTASMA", picks: ["L","L","L","L","V","V","V","V","L","V"], paid: true },
    { id: "seed-j10-39", num: 39, name: "LALOTE", picks: ["L","L","L","L","V","L","L","V","L","E"], paid: true },
    { id: "seed-j10-40", num: 40, name: "AMERIYARIS", picks: ["L","L","E","L","L","L","L","V","L","E"], paid: true },
    { id: "seed-j10-41", num: 41, name: "CUNDIS", picks: ["L","L","L","L","L","L","V","V","L","V"], paid: true },
    { id: "seed-j10-42", num: 42, name: "CANO", picks: ["E","L","L","L","V","L","V","V","L","V"], paid: true },
    { id: "seed-j10-43", num: 43, name: "CAGUAMA", picks: ["L","L","E","V","V","L","V","V","E","V"], paid: true },
    { id: "seed-j10-44", num: 44, name: "GERARDO V", picks: ["L","L","L","L","V","L","V","V","L","V"], paid: true },
    { id: "seed-j10-45", num: 45, name: "PASTEL", picks: ["L","L","L","L","V","V","V","V","V","V"], paid: true },
    { id: "seed-j10-46", num: 46, name: "GERARDOBRIONES", picks: ["V","L","V","L","V","L","V","V","L","V"], paid: true },
    { id: "seed-j10-47", num: 47, name: "ERICK", picks: ["L","L","L","L","V","L","E","V","L","V"], paid: true },
    { id: "seed-j10-48", num: 48, name: "C.R.E", picks: ["E","L","L","E","V","L","V","V","L","V"], paid: true },
    { id: "seed-j10-49", num: 49, name: "C-7", picks: ["L","L","E","L","L","L","V","V","L","V"], paid: true },
    { id: "seed-j10-50", num: 50, name: "MATAMOROS", picks: ["V","L","L","L","L","L","V","V","L","L"], paid: true },
    { id: "seed-j10-51", num: 51, name: "VICTORGARCIA", picks: ["L","L","E","L","V","V","V","V","V","V"], paid: true },
    { id: "seed-j10-52", num: 52, name: "RICARDO", picks: ["V","V","L","V","V","V","L","V","V","V"], paid: true },
    { id: "seed-j10-53", num: 53, name: "FANIO", picks: ["E","E","L","V","V","L","L","V","E","V"], paid: true },
    { id: "seed-j10-54", num: 54, name: "CHAPARRA", picks: ["L","L","E","E","L","L","V","L","L","L"], paid: true },
    { id: "seed-j10-55", num: 55, name: "MONO", picks: ["L","L","L","E","V","L","V","V","L","V"], paid: true },
    { id: "seed-j10-56", num: 56, name: "QUESOSPLASS", picks: ["L","L","L","L","V","L","V","V","L","V"], paid: true },
    { id: "seed-j10-57", num: 57, name: "QUESOSPLASS", picks: ["E","V","V","E","L","E","L","L","E","L"], paid: true },
    { id: "seed-j10-58", num: 58, name: "MARTINEZ", picks: ["L","L","V","V","V","L","L","V","L","V"], paid: true },
    { id: "seed-j10-59", num: 59, name: "EL CHOCO", picks: ["L","E","L","L","V","L","V","V","V","V"], paid: true }
  ]
};
