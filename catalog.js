// ============================================
// Sammler Awards — единый файл данных сайта.
// Все ключи в кавычках (JSON-совместимо).
// ============================================

const catalog = [
  {
    "id": "europe", "title": "Европа", "page": "europe.html",
    "entries": [
      { "type": "country", "title": "Австро-Венгрия", "path": "europe/austria-hungary", "flag": "austria-hungary", "awards": [] },
      { "type": "country", "title": "Болгария", "path": "europe/bulgaria", "flag": "bulgaria", "awards": [] },
      { "type": "country", "title": "Великобритания", "path": "europe/uk", "flag": "uk", "awards": [] },
      {
        "type": "country", "title": "Германские государства", "path": "europe/germany", "flag": "germany",
        "entries": [
          { "type": "state", "title": "Ангальт", "path": "europe/germany/anhalt", "flag": "anhalt", "awards": [
            { "title": "Военная памятная медаль Ангальта", "slug": "war-commemorative-medal" }
          ] },
          { "type": "state", "title": "Баден", "path": "europe/germany/baden", "flag": "baden", "awards": [
            { "title": "Орден Церингенского льва", "slug": "zahringer-lion" }
          ] },
          { "type": "state", "title": "Бавария", "path": "europe/germany/bavaria", "flag": "bavaria", "awards": [
            { "title": "Королевский орден «За военные заслуги»", "slug": "military-merit-order" },
            { "title": "Памятная медаль ветеранам", "slug": "veteran-commemorative-medal" }
          ] },
          { "type": "state", "title": "Брауншвейг", "path": "europe/germany/brunswick", "flag": "brunswick", "awards": [
            { "title": "Крест «За военные заслуги» 1914", "slug": "war-merit-cross-1914" }
          ] },
          { "type": "state", "title": "Ганновер", "path": "europe/germany/hanover", "flag": "hanover", "awards": [
            { "title": "Медаль Ватерлоо", "slug": "waterloo-medal-hanover" },
            { "title": "Медаль Королевского германского легиона", "slug": "kings-german-legion-war-medal" }
          ] },
          { "type": "state", "title": "Ганзейские города", "path": "europe/germany/hanseatic-cities", "flag": "hanseatic-cities", "awards": [
            { "title": "Медаль Ганзейского легиона 1813/1814", "slug": "hanseatic-legion-war-medal-1813-1814" }
          ] },
          { "type": "state", "title": "Гессен-Кассель", "path": "europe/germany/hesse-kassel", "flag": "hesse-kassel", "awards": [] },
          { "type": "state", "title": "Саксония", "path": "europe/germany/saxony", "flag": "saxony", "awards": [] },
          { "type": "state", "title": "Франкфурт", "path": "europe/germany/frankfurt", "flag": "frankfurt", "awards": [] }
        ]
      },
      { "type": "country", "title": "Франция", "path": "europe/france", "flag": "france", "awards": [
        { "title": "Королевский и Военный орден Святого Людовика", "slug": "saint-louis" },
        { "title": "Медаль Мексиканской экспедиции 1862–1863", "slug": "mexico-expedition-medal" }
      ] }
    ]
  },
  { "id": "asia", "title": "Азия", "page": "asia.html", "entries": [] },
  { "id": "africa", "title": "Африка", "page": "africa.html", "entries": [] },
  { "id": "america", "title": "Америка", "page": "america.html", "entries": [] },
  { "id": "oceania", "title": "Австралия и Океания", "page": "oceania.html", "entries": [] }
];

function countAwards(node) {
  let n = node.awards ? node.awards.length : 0;
  if (node.entries) for (const e of node.entries) n += countAwards(e);
  return n;
}

function plural(n) {
  const d10 = n % 10, d100 = n % 100;
  if (d10 === 1 && d100 !== 11) return "награда";
  if (d10 >= 2 && d10 <= 4 && (d100 < 12 || d100 > 14)) return "награды";
  return "наград";
}

function flagHTML(node) {
  if (!node.flag) return '<span class="flag-slot"></span>';
  return '<span class="flag-slot"><img src="flags/' + node.flag + '.png" alt="" onerror="this.remove()"></span>';
}
