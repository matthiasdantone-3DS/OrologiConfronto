// Catalogo orologi (dati indicativi, scritti a mano)
const WATCHES = [
  { id: 1, brand: "Casio", model: "F-91W", price: 25, caseDiameter: 34, thickness: 8.5, lugWidth: 18, movement: "Quarzo", crystal: "Resina", waterResistance: 30, weight: 21 },
  { id: 2, brand: "Casio", model: "A168WA", price: 35, caseDiameter: 36, thickness: 9, lugWidth: 18, movement: "Quarzo", crystal: "Minerale", waterResistance: 30, weight: 48 },
  { id: 3, brand: "Timex", model: "Weekender 38", price: 45, caseDiameter: 38, thickness: 9, lugWidth: 20, movement: "Quarzo", crystal: "Minerale", waterResistance: 30, weight: 40 },
  { id: 4, brand: "Seiko", model: "5 SNK809", price: 120, caseDiameter: 37, thickness: 11, lugWidth: 18, movement: "Automatico", crystal: "Hardlex", waterResistance: 30, weight: 68 },
  { id: 5, brand: "Orient", model: "Bambino v2", price: 180, caseDiameter: 40.5, thickness: 11.8, lugWidth: 20, movement: "Automatico", crystal: "Minerale", waterResistance: 30, weight: 65 },
  { id: 6, brand: "Citizen", model: "Eco-Drive BM8180", price: 130, caseDiameter: 37, thickness: 9, lugWidth: 18, movement: "Solare", crystal: "Minerale", waterResistance: 100, weight: 45 },
  { id: 7, brand: "Casio", model: "G-Shock DW-5600", price: 90, caseDiameter: 42.8, thickness: 13.4, lugWidth: 20, movement: "Quarzo", crystal: "Minerale", waterResistance: 200, weight: 53 },
  { id: 8, brand: "Invicta", model: "Pro Diver 8926", price: 80, caseDiameter: 40, thickness: 12, lugWidth: 20, movement: "Automatico", crystal: "Minerale", waterResistance: 200, weight: 100 },
  { id: 9, brand: "Lorus", model: "RH Classic", price: 60, caseDiameter: 40, thickness: 9, lugWidth: 20, movement: "Quarzo", crystal: "Minerale", waterResistance: 50, weight: 50 },
  { id: 10, brand: "Pulsar", model: "PU Sport", price: 70, caseDiameter: 42, thickness: 10, lugWidth: 20, movement: "Quarzo", crystal: "Minerale", waterResistance: 100, weight: 60 },
  { id: 11, brand: "Casio", model: "Edifice EFR", price: 120, caseDiameter: 45, thickness: 10.5, lugWidth: 20, movement: "Quarzo", crystal: "Minerale", waterResistance: 100, weight: 85 },
  { id: 12, brand: "Skagen", model: "Ancher SKW", price: 120, caseDiameter: 40, thickness: 8, lugWidth: 20, movement: "Quarzo", crystal: "Minerale", waterResistance: 30, weight: 50 },
  { id: 13, brand: "Daniel Wellington", model: "Classic 40", price: 160, caseDiameter: 40, thickness: 6, lugWidth: 20, movement: "Quarzo", crystal: "Minerale", waterResistance: 30, weight: 35 },
  { id: 14, brand: "MVMT", model: "Classic Black", price: 120, caseDiameter: 40, thickness: 7, lugWidth: 20, movement: "Quarzo", crystal: "Minerale", waterResistance: 30, weight: 40 },
  { id: 15, brand: "Fossil", model: "Grant FS", price: 140, caseDiameter: 44, thickness: 12, lugWidth: 22, movement: "Quarzo", crystal: "Minerale", waterResistance: 50, weight: 80 },
  { id: 16, brand: "Seiko", model: "Solar Chrono SSC", price: 200, caseDiameter: 42, thickness: 11, lugWidth: 20, movement: "Solare", crystal: "Hardlex", waterResistance: 100, weight: 90 },
  { id: 17, brand: "Citizen", model: "Eco-Drive Diver", price: 280, caseDiameter: 42, thickness: 11, lugWidth: 20, movement: "Solare", crystal: "Minerale", waterResistance: 200, weight: 85 },
  { id: 18, brand: "Orient", model: "Ray II", price: 220, caseDiameter: 41.5, thickness: 13, lugWidth: 22, movement: "Automatico", crystal: "Minerale", waterResistance: 200, weight: 110 },
  { id: 19, brand: "Orient", model: "Kamasu", price: 250, caseDiameter: 41.8, thickness: 12.8, lugWidth: 22, movement: "Automatico", crystal: "Zaffiro", waterResistance: 200, weight: 130 },
  { id: 20, brand: "Citizen", model: "Promaster Diver", price: 220, caseDiameter: 44, thickness: 12, lugWidth: 20, movement: "Solare", crystal: "Minerale", waterResistance: 200, weight: 90 },
  { id: 21, brand: "Seiko", model: "Prospex Turtle", price: 420, caseDiameter: 45, thickness: 13.4, lugWidth: 22, movement: "Automatico", crystal: "Hardlex", waterResistance: 200, weight: 100 },
  { id: 22, brand: "Seiko", model: "Presage Cocktail Time", price: 420, caseDiameter: 40.5, thickness: 11.8, lugWidth: 20, movement: "Automatico", crystal: "Hardlex", waterResistance: 50, weight: 68 },
  { id: 23, brand: "Tissot", model: "Le Locle", price: 480, caseDiameter: 39.3, thickness: 9.8, lugWidth: 19, movement: "Automatico", crystal: "Zaffiro", waterResistance: 30, weight: 55 },
  { id: 24, brand: "Tissot", model: "PRX 40", price: 420, caseDiameter: 40, thickness: 10.4, lugWidth: 12, movement: "Automatico", crystal: "Zaffiro", waterResistance: 100, weight: 70 },
  { id: 25, brand: "Casio", model: "Oceanus OCW", price: 450, caseDiameter: 42.5, thickness: 10.7, lugWidth: 20, movement: "Solare", crystal: "Zaffiro", waterResistance: 100, weight: 85 },
  { id: 26, brand: "Bulova", model: "Precisionist", price: 350, caseDiameter: 42, thickness: 12, lugWidth: 20, movement: "Quarzo", crystal: "Zaffiro", waterResistance: 100, weight: 95 },
  { id: 27, brand: "Seiko", model: "5 Sports SRPD", price: 250, caseDiameter: 42.5, thickness: 13.4, lugWidth: 22, movement: "Automatico", crystal: "Hardlex", waterResistance: 100, weight: 105 },
  { id: 28, brand: "Orient", model: "Mako III", price: 230, caseDiameter: 41.8, thickness: 13, lugWidth: 22, movement: "Automatico", crystal: "Zaffiro", waterResistance: 200, weight: 120 },
  { id: 29, brand: "Timex", model: "Marlin Automatic", price: 200, caseDiameter: 34, thickness: 10, lugWidth: 18, movement: "Automatico", crystal: "Acrilico", waterResistance: 30, weight: 45 },
  { id: 30, brand: "Tissot", model: "PRX Powermatic 80", price: 650, caseDiameter: 40, thickness: 11.2, lugWidth: 12, movement: "Automatico", crystal: "Zaffiro", waterResistance: 100, weight: 70 },
  { id: 31, brand: "Hamilton", model: "Khaki Field Auto", price: 550, caseDiameter: 42, thickness: 11, lugWidth: 20, movement: "Automatico", crystal: "Zaffiro", waterResistance: 100, weight: 80 },
  { id: 32, brand: "Hamilton", model: "Khaki Navy", price: 580, caseDiameter: 42, thickness: 11, lugWidth: 20, movement: "Automatico", crystal: "Zaffiro", waterResistance: 100, weight: 80 },
  { id: 33, brand: "Hamilton", model: "Jazzmaster", price: 650, caseDiameter: 40, thickness: 10.8, lugWidth: 20, movement: "Automatico", crystal: "Zaffiro", waterResistance: 50, weight: 65 },
  { id: 34, brand: "Seiko", model: "Alpinist SPB", price: 500, caseDiameter: 39.5, thickness: 13.2, lugWidth: 20, movement: "Automatico", crystal: "Zaffiro", waterResistance: 200, weight: 80 },
  { id: 35, brand: "Orient", model: "Star Classic", price: 600, caseDiameter: 38.5, thickness: 11, lugWidth: 20, movement: "Automatico", crystal: "Zaffiro", waterResistance: 100, weight: 60 },
  { id: 36, brand: "Tissot", model: "Gentleman", price: 700, caseDiameter: 40, thickness: 10.6, lugWidth: 20, movement: "Automatico", crystal: "Zaffiro", waterResistance: 100, weight: 65 },
  { id: 37, brand: "Hamilton", model: "Intra-Matic", price: 900, caseDiameter: 38, thickness: 10.2, lugWidth: 18, movement: "Automatico", crystal: "Zaffiro", waterResistance: 50, weight: 55 },
  { id: 38, brand: "Seiko", model: "Presage Sharp Edged", price: 850, caseDiameter: 39.3, thickness: 11.1, lugWidth: 20, movement: "Automatico", crystal: "Zaffiro", waterResistance: 100, weight: 70 },
  { id: 39, brand: "Citizen", model: "Series 8", price: 900, caseDiameter: 40, thickness: 11, lugWidth: 20, movement: "Automatico", crystal: "Zaffiro", waterResistance: 100, weight: 75 },
  { id: 40, brand: "Tissot", model: "Seastar 1000", price: 600, caseDiameter: 43, thickness: 12.6, lugWidth: 20, movement: "Automatico", crystal: "Zaffiro", waterResistance: 300, weight: 100 },
  { id: 41, brand: "Hamilton", model: "Khaki Aviation", price: 750, caseDiameter: 42, thickness: 11, lugWidth: 20, movement: "Automatico", crystal: "Zaffiro", waterResistance: 100, weight: 80 },
  { id: 42, brand: "Bulova", model: "Lunar Pilot", price: 600, caseDiameter: 45, thickness: 13.5, lugWidth: 20, movement: "Quarzo", crystal: "Zaffiro", waterResistance: 50, weight: 95 },
  { id: 43, brand: "Fossil", model: "Neutra", price: 130, caseDiameter: 42, thickness: 10, lugWidth: 22, movement: "Quarzo", crystal: "Minerale", waterResistance: 50, weight: 70 },
  { id: 44, brand: "Citizen", model: "Attesa", price: 1100, caseDiameter: 42, thickness: 10.5, lugWidth: 20, movement: "Solare", crystal: "Zaffiro", waterResistance: 100, weight: 90 },
  { id: 45, brand: "Seiko", model: "Astron GPS", price: 1500, caseDiameter: 42.7, thickness: 12.2, lugWidth: 20, movement: "Solare", crystal: "Zaffiro", waterResistance: 100, weight: 100 },
  { id: 46, brand: "Longines", model: "HydroConquest", price: 1200, caseDiameter: 41, thickness: 11.9, lugWidth: 20, movement: "Automatico", crystal: "Zaffiro", waterResistance: 300, weight: 90 },
  { id: 47, brand: "Citizen", model: "Satellite Wave", price: 900, caseDiameter: 43, thickness: 12, lugWidth: 20, movement: "Solare", crystal: "Zaffiro", waterResistance: 100, weight: 95 },
  { id: 48, brand: "Seiko", model: "Sumo", price: 520, caseDiameter: 45, thickness: 13.5, lugWidth: 20, movement: "Automatico", crystal: "Zaffiro", waterResistance: 200, weight: 110 }
];

const BRANDS = [...new Set(WATCHES.map(w => w.brand))].sort();

const BEST_CHOICES = [
  {
    tier: "Sotto 200 €",
    filter: (w) => w.price < 200,
    pickId: 6,
    reason: "Solare Eco-Drive con 100 m di impermeabilità a prezzo contenuto.\nBatteria che si ricarica con la luce, zero manutenzione."
  },
  {
    tier: "200 - 500 €",
    filter: (w) => w.price >= 200 && w.price <= 500,
    pickId: 19,
    reason: "Automatico con vetro zaffiro e 200 m di impermeabilità.\nOttimo rapporto qualità-prezzo per un diver sportivo."
  },
  {
    tier: "500 - 1000 €",
    filter: (w) => w.price > 500 && w.price <= 1000,
    pickId: 30,
    reason: "Design integrato con movimento automatico 80 ore di riserva.\nVetro zaffiro e finiture di livello superiore."
  },
  {
    tier: "Oltre 1000 €",
    filter: (w) => w.price > 1000,
    pickId: 46,
    reason: "Automatico svizzero con 300 m di impermeabilità.\nQualità costruttiva e affidabilità a lungo termine."
  }
];
