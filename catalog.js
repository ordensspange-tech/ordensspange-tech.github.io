// ============================================
// Sammler Awards — единый файл данных сайта.
// Списки и счётчики на всех страницах считаются отсюда.
// Импортёр обновляет этот файл автоматически.
// ============================================

const catalog = [
  {
    id: "europe", title: "Европа", page: "europe.html",
    entries: [
      {
        type: "group", title: "Германские государства",
        entries: [
          { type: "state", title: "Ангальт", path: "europe/germany/anhalt", awards: [] },
          { type: "state", title: "Баден", path: "europe/germany/baden", awards: [] },
          { type: "state", title: "Бавария", path: "europe/germany/bavaria", awards: [
            { title: "Королевский орден «За военные заслуги»", slug: "military-merit-order" }
          ] },
          { type: "state", title: "Брауншвейг", path: "europe/germany/brunswick", awards: [] },
          { type: "state", title: "Франкфурт", path: "europe/germany/frankfurt", awards: [] },
          { type: "state", title: "Ганновер", path: "europe/germany/hanover", awards: [] }
        ]
      },
      { type: "country", title: "Австро-Венгрия", path: "europe/austria-hungary", awards: [] },
      { type: "country", title: "Франция", path: "europe/france", awards: [
        { title: "Королевский и Военный орден Святого Людовика", slug: "saint-louis" }
      ] },
      { type: "country", title: "СССР", path: "ussr", page: "ussr.html", awards: [] }
    ]
  },
  { id: "asia", title: "Азия", page: "asia.html", entries: [] },
  { id: "africa", title: "Африка", page: "africa.html", entries: [] },
  { id: "america", title: "Америка", page: "america.html", entries: [] },
  { id: "oceania", title: "Австралия и Океания", page: "oceania.html", entries: [] }
];

// --- Счётчики: считаются сами, руками не трогать ---
function countAwards(node) {
  let n = node.awards ? node.awards.length : 0;
  if (node.entries) for (const e of node.entries) n += countAwards(e);
  return n;
}

// --- Склонение: 1 награда, 2 награды, 5 наград ---
function plural(n) {
  const d10 = n % 10, d100 = n % 100;
  if (d10 === 1 && d100 !== 11) return "награда";
  if (d10 >= 2 && d10 <= 4 && (d100 < 12 || d100 > 14)) return "награды";
  return "наград";
}
