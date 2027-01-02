// Configuración principal de QUINIEGOOOL
// Puedes editar estos datos aquí o directamente desde el Panel de Nolo (#nolo) cuando conectes Google Sheets.

window.QUINIEGOOOL_CONFIG = {
  brand: "QUINIEGOOOL",
  subtitle: "Enero 2027 · Sábado 2 y Domingo 3",
  whatsapp: "524131182468", // WhatsApp de Nolo (413 118 2468)
  cost: 100,
  prize1: "Por determinar",
  prize2: "Por determinar",
  closeNote: "",
  scheduleNotice: "",
  deliveryNote: "Al finalizar la jornada del domingo 3 de enero",
  bankInfo: "BBVA · Tarjeta: 4152 3147 1544 5931",
  rulesNote: "Quiniela no pagada y resulte ganadora no tiene derecho a premio sin excepción alguna. En caso de empate en 1er o 2do lugar, el premio se reparte en partes iguales únicamente entre boletos pagados. Error en contra o a favor es irremediable.",

  // Identificador de jornada actual (evita mezclar datos/boletos de jornadas anteriores en Google Sheets)
  jornadaId: "2027-01-02-03-11p",
  jornadaStartedAt: 1798570000000,
  submissionsClosed: false,
  deletedIds: [],

  // Ganadores oficiales de la jornada pasada (se muestran de forma discreta en el modal Estilo A)
  previousWinners: {
    jornadaLabel: "Diciembre 26–28",
    summary: "10 partidos · 59 boletos verificados",
    totalPrizesText: "$4,000 / $600",
    firstPlace: {
      prize: "$4,000",
      eachPrize: "$4,000",
      hits: 8,
      totalMatches: 10,
      winners: [{ num: 5, name: "CARLOS H" }]
    },
    secondPlace: {
      prize: "$600",
      eachPrize: "$85.71",
      hits: 7,
      totalMatches: 10,
      winners: [
        { num: 1, name: "ALEJANDRO" },
        { num: 13, name: "PINTO" },
        { num: 32, name: "MUÑECO" },
        { num: 39, name: "LALOTE" },
        { num: 44, name: "GERARDO V" },
        { num: 55, name: "MONO" },
        { num: 56, name: "QUESOSPLASS" }
      ]
    }
  },

  // Archivo compacto de la jornada pasada (Dic 26–28) para consultar lugar, aciertos y errores (no se sube a Google Sheets)
  previousArchive: {
    officialResults: "LVLVVLVVLE",
    matches: [
      ["Necaxa","Morelia"],
      ["Tijuana","Puebla"],
      ["Aston Villa","Leeds"],
      ["Everton","Sunderland"],
      ["Fulham","Brighton"],
      ["Tottenham","Bournemouth"],
      ["Newcastle","Manch. City"],
      ["Coventry","Chelsea"],
      ["Manch. United","Nottingham Forest"],
      ["Crystal Palace","Arsenal"]
    ],
    entries: [
      [1,"ALEJANDRO","VVLLVLVVLL"],[2,"ALEJANDRO","LLLLLLLVLV"],[3,"LUISCARNICERIA","LLLLLLVVLV"],
      [4,"JUAN 1","VEVELVVLEV"],[5,"CARLOS H","LVLLVLEVLE"],[6,"PITIAS","LLLLLEVVLV"],
      [7,"ALEXANDER","ELLLLEVVLE"],[8,"NACHO GP","ELLELLVEVV"],[9,"MIGUELCALERAS","ELLLVLEVLV"],
      [10,"LALO JC","LLLEVEVVLV"],[11,"RULAS","LLVLLVVVLV"],[12,"REY PIRATAS","LLLLVEVVLV"],
      [13,"PINTO","LVLLLLVVLV"],[14,"PINTO","EELLEVEVLV"],[15,"PICHUECA","ELLLLVVEEL"],
      [16,"TADEO","LEVELLVVEV"],[17,"GIGANTITO","LLLEVEVVVV"],[18,"GIGANTITO","VLLLLLVVVV"],
      [19,"POBREPOLLO","LLLLLLVVLV"],[20,"ROGERROGELIO","ELEEVLVVLV"],[21,"ROGERROGELIO","LLLLLVEVLV"],
      [22,"ROGEROGELIO","LLLVVVVELV"],[23,"TYTY","VLLLLLEVEV"],[24,"F.PC,","LLLLVVVVLV"],
      [25,"EL TEXAS","EELEVVVVEV"],[26,"NOEMI","ELLLELEVLV"],[27,"MANELIN","LLLLLLVVLV"],
      [28,"NAVIDAD","LLLEVVVVEV"],[29,"GM","LLLEVEVEVV"],[30,"JARDZ","LELLVLVVVV"],
      [31,"JARDZ","LLLLVLVVVV"],[32,"MUÑECO","LVLLVLVVVV"],[33,"MUÑECO","LLVEVVEVLE"],
      [34,"PARTICIPANTE","LEELVLEVEE"],[35,"PANADERO","VLLVLLLVLL"],[36,"LOTTAR","LLELVLVEEV"],
      [37,"KIMJURUA","LEVLEEEVLV"],[38,"FANTASMA","LLLLVVVVLV"],[39,"LALOTE","LLLLVLLVLE"],
      [40,"AMERIYARIS","LLELLLLVLE"],[41,"CUNDIS","LLLLLLVVLV"],[42,"CANO","ELLLVLVVLV"],
      [43,"CAGUAMA","LLEVVLVVEV"],[44,"GERARDO V","LLLLVLVVLV"],[45,"PASTEL","LLLLVVVVVV"],
      [46,"GERARDOBRIONES","VLVLVLVVLV"],[47,"ERICK","LLLLVLEVLV"],[48,"C.R.E","ELLEVLVVLV"],
      [49,"C-7","LLELLLVVLV"],[50,"MATAMOROS","VLLLLLVVLL"],[51,"VICTORGARCIA","LLELVVVVVV"],
      [52,"RICARDO","VVLVVVLVVV"],[53,"FANIO","EELVVLLVEV"],[54,"CHAPARRA","LLEELLVLLL"],
      [55,"MONO","LLLEVLVVLV"],[56,"QUESOSPLASS","LLLLVLVVLV"],[57,"QUESOSPLASS","EVVELELLEL"],
      [58,"MARTINEZ","LLVVVLLVLV"],[59,"EL CHOCO","LELLVLVVVV"]
    ]
  },

  // Pega aquí la URL de tu Google Apps Script Web App (ver README.md) para activar
  // guardado automático en Google Sheets + resultados en vivo para todos los celulares.
  // Si lo dejas vacío "", la página funciona en modo WhatsApp directo + demostración local.
  apiUrl: "https://script.google.com/macros/s/AKfycbwylvCnRFtk8vkRQ_zM6g5wXnPlYCxeOqaCh88L-ql8KlCsK7f4VKcB6byufi2vNpK2/exec",

  // Contraseña para abrir el Panel de Quiniegoool (al pie de página o entrando con #nolo)
  adminPin: "Nolo85",

  // Partidos de la jornada (11 partidos · sin dobles ni triples: solo L, E o V)
  matches: [
    { home: "Tigres", away: "Correcaminos", meta: "Amistoso · Dom 3 · 9:30 AM" },
    { home: "Morelia", away: "América", meta: "Amistoso · Dom 3 · 3:00 PM" },
    { home: "Levante", away: "Valencia", meta: "Liga España · Sáb 9:15 AM" },
    { home: "Espanyol", away: "Barcelona", meta: "Liga España · Sáb 2:00 PM" },
    { home: "Villarreal", away: "Sevilla", meta: "Liga España · Dom 7:00 AM" },
    { home: "Brighton", away: "Manch. United", meta: "Premier League · Sáb 6:30 AM" },
    { home: "Bournemouth", away: "Aston Villa", meta: "Premier League · Sáb 11:30 AM" },
    { home: "Chelsea", away: "Newcastle", meta: "Premier League · Dom 8:00 AM" },
    { home: "Manch. City", away: "Tottenham", meta: "Premier League · Dom 10:00 AM" },
    { home: "Fiorentina", away: "Lazio", meta: "Serie A Italia · Sáb 8:00 AM" },
    { home: "Bolonia", away: "Juventus", meta: "Serie A Italia · Dom 1:45 PM" }
  ],

  // Marcadores oficiales por defecto (11 partidos pendientes al inicio de la jornada)
  initialOfficialResults: ["", "", "", "", "", "", "", "", "", "", ""],

  // Participantes precargados de la hoja oficial (vacío al abrir nueva jornada)
  seedEntries: []
};
