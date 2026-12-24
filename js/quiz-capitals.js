// ═══════════════════════════════════════════════════════════════
// World Capitals — 題庫：[國家, 首都, 三個同國的其他城市]
// ═══════════════════════════════════════════════════════════════

(function (global) {
  "use strict";

  var CAPITALS = [
    ["France", "Paris", "Lyon", "Marseille", "Nice"],
    ["Japan", "Tokyo", "Osaka", "Kyoto", "Nagoya"],
    ["Australia", "Canberra", "Sydney", "Melbourne", "Perth"],
    ["Canada", "Ottawa", "Toronto", "Vancouver", "Montreal"],
    ["Italy", "Rome", "Milan", "Naples", "Turin"],
    ["Spain", "Madrid", "Barcelona", "Seville", "Valencia"],
    ["Brazil", "Brasília", "Rio de Janeiro", "São Paulo", "Salvador"],
    ["Egypt", "Cairo", "Alexandria", "Giza", "Luxor"],
    ["Germany", "Berlin", "Munich", "Hamburg", "Frankfurt"],
    ["India", "New Delhi", "Mumbai", "Kolkata", "Chennai"],
    ["Portugal", "Lisbon", "Porto", "Braga", "Faro"],
    ["Poland", "Warsaw", "Kraków", "Gdańsk", "Wrocław"],
    ["Austria", "Vienna", "Salzburg", "Graz", "Innsbruck"],
    ["Belgium", "Brussels", "Antwerp", "Ghent", "Bruges"],
    ["Greece", "Athens", "Thessaloniki", "Patras", "Heraklion"],
    ["Sweden", "Stockholm", "Gothenburg", "Malmö", "Uppsala"],
    ["Norway", "Oslo", "Bergen", "Trondheim", "Stavanger"],
    ["Finland", "Helsinki", "Tampere", "Turku", "Oulu"],
    ["Denmark", "Copenhagen", "Aarhus", "Odense", "Aalborg"],
    ["Ireland", "Dublin", "Cork", "Galway", "Limerick"],
    ["Hungary", "Budapest", "Debrecen", "Szeged", "Pécs"],
    ["Czechia", "Prague", "Brno", "Ostrava", "Plzeň"],
    ["Romania", "Bucharest", "Cluj-Napoca", "Timișoara", "Iași"],
    ["Ukraine", "Kyiv", "Lviv", "Odesa", "Kharkiv"],
    ["Croatia", "Zagreb", "Split", "Dubrovnik", "Rijeka"],
    ["China", "Beijing", "Shanghai", "Guangzhou", "Shenzhen"],
    ["South Korea", "Seoul", "Busan", "Incheon", "Daegu"],
    ["Thailand", "Bangkok", "Chiang Mai", "Phuket", "Pattaya"],
    ["Pakistan", "Islamabad", "Karachi", "Lahore", "Peshawar"],
    ["Saudi Arabia", "Riyadh", "Jeddah", "Mecca", "Medina"],
    ["Kenya", "Nairobi", "Mombasa", "Kisumu", "Nakuru"],
    ["Ethiopia", "Addis Ababa", "Dire Dawa", "Gondar", "Mekelle"],
    ["Ghana", "Accra", "Kumasi", "Tamale", "Cape Coast"],
    ["Mexico", "Mexico City", "Guadalajara", "Monterrey", "Cancún"],
    ["Argentina", "Buenos Aires", "Córdoba", "Rosario", "Mendoza"],
    ["Chile", "Santiago", "Valparaíso", "Concepción", "Antofagasta"],
    ["Peru", "Lima", "Cusco", "Arequipa", "Trujillo"],
    ["Colombia", "Bogotá", "Medellín", "Cali", "Cartagena"],
    ["Ecuador", "Quito", "Guayaquil", "Cuenca", "Manta"],
    ["Cuba", "Havana", "Santiago de Cuba", "Trinidad", "Camagüey"]
  ];

  var bank = CAPITALS.map(function (c) {
    return { q: "What is the capital of " + c[0] + "?", options: c.slice(1), answer: 0 };
  });

  if (typeof module !== "undefined" && module.exports) module.exports = bank;
  global.QUIZ_BANK = bank;
})(typeof window !== "undefined" ? window : globalThis);
