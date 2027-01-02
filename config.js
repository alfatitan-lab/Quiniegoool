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
  jornadaStartedAt: 1798864960000,
  submissionsClosed: false,
  deletedIds: ["q-1798684276126-106", "q-1798856979344-107", "q-1798864203394-108", "q-1798864722773-109", "q-1798864936178-110", "q-1798864959636-111"],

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
  seedEntries: [
    { id: "seed-1", num: 1, name: "EL PUERCO", picks: ["L", "V", "V", "V", "V", "L", "V", "L", "L", "V", "V"], paid: false },
    { id: "seed-2", num: 2, name: "JDM", picks: ["L", "V", "E", "V", "E", "L", "V", "L", "L", "E", "V"], paid: false },
    { id: "seed-3", num: 3, name: "POBREPOLLO", picks: ["L", "V", "V", "V", "V", "V", "V", "L", "L", "V", "V"], paid: false },
    { id: "seed-4", num: 4, name: "GIAGNTITO", picks: ["L", "E", "V", "V", "E", "L", "V", "L", "L", "L", "E"], paid: false },
    { id: "seed-5", num: 5, name: "GIGANTITO", picks: ["L", "V", "V", "V", "V", "L", "V", "V", "L", "L", "V"], paid: false },
    { id: "seed-6", num: 6, name: "MEXICAS", picks: ["L", "E", "L", "V", "L", "E", "V", "L", "L", "V", "E"], paid: false },
    { id: "seed-7", num: 7, name: "RULAS", picks: ["L", "V", "V", "V", "L", "V", "L", "L", "L", "V", "V"], paid: false },
    { id: "seed-8", num: 8, name: "ALEJANDRO", picks: ["L", "V", "V", "V", "L", "V", "V", "L", "L", "L", "V"], paid: false },
    { id: "seed-9", num: 9, name: "PINTO", picks: ["L", "V", "V", "V", "L", "V", "V", "L", "L", "L", "V"], paid: false },
    { id: "seed-10", num: 10, name: "PINTO", picks: ["L", "V", "V", "V", "L", "L", "V", "V", "L", "V", "V"], paid: false },
    { id: "seed-11", num: 11, name: "LALO JC", picks: ["L", "V", "V", "V", "L", "L", "L", "L", "L", "V", "E"], paid: false },
    { id: "seed-12", num: 12, name: "GERARDOBRIONES", picks: ["L", "V", "V", "V", "L", "V", "L", "L", "L", "V", "V"], paid: false },
    { id: "seed-13", num: 13, name: "GERARDOBRIONES", picks: ["L", "V", "E", "V", "V", "L", "V", "L", "L", "V", "V"], paid: false },
    { id: "seed-14", num: 14, name: "GERARDOBRIONES", picks: ["L", "V", "E", "V", "L", "E", "V", "L", "L", "E", "V"], paid: false },
    { id: "seed-15", num: 15, name: "ROGERROGELIO", picks: ["L", "V", "V", "V", "L", "E", "V", "E", "L", "E", "V"], paid: false },
    { id: "seed-16", num: 16, name: "ROGERROGELIO", picks: ["L", "V", "L", "V", "L", "L", "L", "L", "L", "L", "V"], paid: false },
    { id: "seed-17", num: 17, name: "ROGERROGELIO", picks: ["L", "V", "E", "V", "L", "L", "E", "V", "L", "V", "L"], paid: false },
    { id: "seed-18", num: 18, name: "LUISCARNICERIA", picks: ["L", "V", "V", "V", "L", "L", "V", "L", "L", "L", "V"], paid: false },
    { id: "seed-19", num: 19, name: "CHOCO", picks: ["L", "E", "V", "V", "L", "E", "E", "L", "L", "L", "V"], paid: false },
    { id: "seed-20", num: 20, name: "MIGUELCALERAS", picks: ["L", "V", "V", "V", "L", "L", "V", "V", "E", "E", "V"], paid: false },
    { id: "seed-21", num: 21, name: "CARLOS H", picks: ["L", "V", "L", "V", "E", "V", "V", "L", "V", "L", "V"], paid: false },
    { id: "seed-22", num: 22, name: "JUAN 1", picks: ["V", "L", "E", "L", "V", "L", "E", "V", "L", "V", "L"], paid: false },
    { id: "seed-23", num: 23, name: "QUESOBADON", picks: ["L", "V", "L", "V", "V", "V", "L", "L", "L", "L", "V"], paid: false },
    { id: "seed-24", num: 24, name: "FIN DE AÑO", picks: ["L", "V", "E", "V", "L", "V", "V", "L", "L", "V", "E"], paid: false },
    { id: "seed-25", num: 25, name: "C.R.E", picks: ["L", "V", "V", "V", "E", "E", "V", "L", "L", "V", "V"], paid: false },
    { id: "seed-26", num: 26, name: "G.A", picks: ["L", "V", "V", "V", "V", "V", "V", "L", "L", "V", "V"], paid: false },
    { id: "seed-27", num: 27, name: "MANELIN", picks: ["L", "V", "E", "V", "L", "L", "L", "L", "L", "L", "V"], paid: false },
    { id: "seed-28", num: 28, name: "PESCADITO", picks: ["L", "V", "L", "V", "L", "E", "V", "L", "L", "L", "E"], paid: false },
    { id: "seed-29", num: 29, name: "ALEXANDER", picks: ["L", "E", "V", "V", "E", "E", "V", "L", "L", "E", "V"], paid: false },
    { id: "seed-30", num: 30, name: "MARTINEZ", picks: ["L", "V", "V", "V", "L", "L", "V", "L", "L", "V", "V"], paid: false },
    { id: "seed-31", num: 31, name: "TYTYNO", picks: ["L", "V", "V", "V", "L", "E", "V", "V", "L", "E", "V"], paid: false },
    { id: "seed-32", num: 32, name: "F.PC.", picks: ["L", "V", "V", "V", "L", "V", "V", "L", "L", "V", "V"], paid: false },
    { id: "seed-33", num: 33, name: "EL TEXAS", picks: ["L", "V", "L", "V", "V", "V", "V", "V", "L", "V", "V"], paid: false },
    { id: "seed-34", num: 34, name: "EL TEXAS", picks: ["L", "V", "V", "V", "L", "L", "V", "E", "E", "V", "E"], paid: false },
    { id: "seed-35", num: 35, name: "EL TEXAS", picks: ["L", "V", "E", "V", "E", "E", "V", "L", "L", "V", "L"], paid: false },
    { id: "seed-36", num: 36, name: "LOTTAR", picks: ["L", "E", "L", "V", "L", "L", "L", "L", "L", "V", "L"], paid: false },
    { id: "seed-37", num: 37, name: "HIZANAGA", picks: ["L", "V", "E", "V", "E", "L", "E", "E", "L", "V", "E"], paid: false },
    { id: "seed-38", num: 38, name: "PASTEL", picks: ["L", "L", "L", "V", "L", "L", "E", "L", "L", "V", "V"], paid: false },
    { id: "seed-39", num: 39, name: "RICARDO", picks: ["L", "V", "V", "V", "E", "L", "L", "V", "V", "V", "L"], paid: false },
    { id: "seed-40", num: 40, name: "ERICK", picks: ["L", "V", "V", "V", "L", "E", "V", "L", "L", "V", "E"], paid: false },
    { id: "seed-41", num: 41, name: "C-7", picks: ["L", "V", "E", "V", "L", "V", "L", "L", "L", "E", "V"], paid: false },
    { id: "seed-42", num: 42, name: "AGUILAS", picks: ["L", "V", "L", "E", "V", "E", "E", "V", "E", "L", "L"], paid: false },
    { id: "seed-43", num: 43, name: "AMERICA", picks: ["L", "V", "E", "V", "E", "E", "E", "E", "V", "E", "L"], paid: false },
    { id: "seed-44", num: 44, name: "REY.PITATA", picks: ["L", "V", "E", "V", "L", "L", "V", "L", "L", "V", "E"], paid: false },
    { id: "seed-45", num: 45, name: "GERARDO V", picks: ["L", "V", "V", "V", "E", "V", "V", "L", "L", "V", "V"], paid: false },
    { id: "seed-46", num: 46, name: "AMERIYARIS", picks: ["L", "V", "E", "V", "E", "E", "E", "L", "L", "E", "V"], paid: false },
    { id: "seed-47", num: 47, name: "LALOTE", picks: ["L", "V", "L", "V", "L", "E", "V", "E", "L", "L", "V"], paid: false },
    { id: "seed-48", num: 48, name: "CACHAMAN", picks: ["V", "V", "V", "V", "L", "L", "L", "V", "V", "E", "E"], paid: false },
    { id: "seed-49", num: 49, name: "CAGUAMA", picks: ["L", "V", "E", "V", "E", "L", "L", "L", "L", "E", "V"], paid: false },
    { id: "seed-50", num: 50, name: "MONO", picks: ["L", "V", "E", "V", "L", "L", "V", "E", "L", "E", "V"], paid: false },
    { id: "seed-51", num: 51, name: "A-MENDOZA", picks: ["L", "V", "L", "V", "E", "V", "L", "E", "V", "E", "E"], paid: false },
    { id: "seed-52", num: 52, name: "JARDZ", picks: ["L", "V", "L", "V", "L", "L", "L", "L", "L", "V", "V"], paid: false },
    { id: "seed-53", num: 53, name: "JARDZ", picks: ["L", "V", "E", "V", "L", "L", "L", "L", "L", "V", "V"], paid: false },
    { id: "seed-54", num: 54, name: "JARDZ", picks: ["L", "V", "V", "V", "L", "L", "L", "L", "L", "V", "V"], paid: false },
    { id: "seed-55", num: 55, name: "MUÑECO", picks: ["L", "V", "V", "V", "L", "E", "E", "L", "L", "E", "L"], paid: false },
    { id: "seed-56", num: 56, name: "MUÑECO", picks: ["L", "V", "E", "V", "E", "L", "V", "E", "L", "L", "E"], paid: false },
    { id: "seed-57", num: 57, name: "PARTICIPANTE", picks: ["L", "V", "L", "V", "L", "V", "E", "L", "L", "E", "E"], paid: false },
    { id: "seed-58", num: 58, name: "PARTICIPANTE", picks: ["L", "V", "V", "V", "E", "E", "V", "L", "L", "L", "L"], paid: false }
  ]
};
