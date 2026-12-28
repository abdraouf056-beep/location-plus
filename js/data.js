const STORAGE_CARS_KEY = "lp_cars_v4";
const STORAGE_BOOKINGS_KEY = "lp_bookings_v1";

const WILAYAS = [
  "Alger",
  "Oran",
  "Constantine",
  "Batna",
  "Sétif",
  "Annaba",
  "Tlemcen",
  "Béjaïa"
];

const AGENCY_CONTACT = {
  phoneDisplay: "+213 550 00 00 00",
  phoneHref: "tel:+213550000000",
  whatsappHref: "https://wa.me/213550000000?text=Bonjour%20Location%20Plus%2C%20je%20souhaite%20louer%20un%20v%C3%A9hicule.",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Batna%2C+Algeria",
  addressLabel: "Agence Location Plus — Batna, Algérie"
};

// إذا أضفت امتداد .png للملف الطويل في Explorer فغيّره إلى "cc8758cf-e361-431e-8c8b-812358b1d8ef.png"
const LOGO_FILE = "cc8758cf-e361-431e-8c8b-812358b1d8ef";

const CARS = [
  {
    id: "lp-01",
    name: "SEAT Ibiza FR",
    category: "Citadine",
    wilaya: "Batna",
    gearbox: "Automatique",
    fuel: "Essence",
    dailyPrice: 6800,
    deposit: 80000,
    status: "Disponible",
    image: "images.jfif"
  },
  {
    id: "lp-02",
    name: "Renault Clio 5",
    category: "Citadine",
    wilaya: "Alger",
    gearbox: "Manuelle",
    fuel: "Essence",
    dailyPrice: 4800,
    deposit: 50000,
    status: "Disponible",
    image: "images (1).jfif"
  },
  {
    id: "lp-03",
    name: "Volkswagen Passat",
    category: "Berline",
    wilaya: "Constantine",
    gearbox: "Automatique",
    fuel: "Diesel",
    dailyPrice: 8200,
    deposit: 90000,
    status: "Louée",
    image: "images (2).jfif"
  },
  {
    id: "lp-04",
    name: "Dacia Duster",
    category: "SUV",
    wilaya: "Batna",
    gearbox: "Manuelle",
    fuel: "Diesel",
    dailyPrice: 6200,
    deposit: 70000,
    status: "Disponible",
    image: "images (3).jfif"
  },
  {
    id: "lp-05",
    name: "Hyundai Tucson",
    category: "SUV",
    wilaya: "Oran",
    gearbox: "Automatique",
    fuel: "Diesel",
    dailyPrice: 9500,
    deposit: 100000,
    status: "Disponible",
    image: "images (4).jfif"
  }
];

function resolveLogoUrl(isSubpage = false) {
  const prefix = isSubpage ? "../assets/images/" : "assets/images/";
  return `${prefix}${encodeURIComponent(LOGO_FILE)}`;
}

function resolveCarImage(car, isSubpage = false) {
  const file = car.image || "images.jfif";
  const prefix = isSubpage ? "../assets/images/" : "assets/images/";
  return `${prefix}${encodeURIComponent(file)}`;
}

function fallbackCarSvg(label = "Location Plus") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
    <rect width="800" height="450" fill="#f1f5f9"/>
    <text x="400" y="225" text-anchor="middle" fill="#047857" font-family="system-ui, sans-serif" font-size="34" font-weight="700">${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function getCars() {
  const raw = localStorage.getItem(STORAGE_CARS_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    } catch {}
  }
  localStorage.setItem(STORAGE_CARS_KEY, JSON.stringify(CARS));
  return CARS.map((c) => ({ ...c }));
}

function setCars(cars) {
  localStorage.setItem(STORAGE_CARS_KEY, JSON.stringify(cars));
}

function getBookings() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_BOOKINGS_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function setBookings(bookings) {
  localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(bookings));
}

 