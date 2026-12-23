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

  // Participantes precargados de la hoja oficial (vacío al abrir nueva jornada)
  seedEntries: []
};
