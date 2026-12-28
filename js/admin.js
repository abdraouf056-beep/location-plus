const statTotalCars = document.getElementById("statTotalCars");
const statAvailable = document.getElementById("statAvailable");
const statRented = document.getElementById("statRented");
const statRevenue = document.getElementById("statRevenue");
const bookingsBody = document.getElementById("bookingsBody");
const fleetBody = document.getElementById("fleetBody");
const contractSheet = document.getElementById("contractSheet");
const resetDemoBtn = document.getElementById("resetDemoBtn");
const closeContractBtn = document.getElementById("closeContractBtn");
const exportJsonBtn = document.getElementById("exportJsonBtn");
const importJsonInput = document.getElementById("importJsonInput");

function renderStats(cars, bookings) {
  statTotalCars.textContent = cars.length;
  statAvailable.textContent = cars.filter((c) => c.status === "Disponible").length;
  statRented.textContent = cars.filter((c) => c.status === "Louée").length;
  const revenue = bookings
    .filter((b) => b.status !== "Annulée")
    .reduce((sum, b) => sum + (Number(b.total) || 0), 0);
  statRevenue.textContent = formatDZD(revenue);
}

function renderBookings(bookings) {
  if (!bookings.length) {
    bookingsBody.innerHTML =
      '<tr><td colspan="8">Aucune réservation enregistrée pour le moment.</td></tr>';
    return;
  }

  bookingsBody.innerHTML = bookings
    .map(
      (b) => `
    <tr>
      <td><strong>${b.id}</strong></td>
      <td>${b.clientName}<br><small class="muted">${b.clientPhone} • Permis: ${b.licenseNumber}</small></td>
      <td>${b.carName} (${b.pickupWilaya})</td>
      <td>${b.startDate} → ${b.endDate} (${b.days}j)</td>
      <td><strong>${formatDZD(b.total)}</strong></td>
      <td>${formatDZD(b.deposit)}</td>
      <td><span class="badge ${b.status === "Clôturée" ? "ok" : "busy"}">${b.status}</span></td>
      <td>
        <div class="actions">
          <button type="button" class="btn-sm primary" data-action="contract" data-id="${b.id}">Contrat</button>
          ${
            b.status !== "Clôturée"
              ? `<button type="button" class="btn-sm" data-action="close" data-id="${b.id}">Clôturer</button>`
              : ""
          }
        </div>
      </td>
    </tr>
  `
    )
    .join("");
}

function renderFleet(cars) {
  fleetBody.innerHTML = cars
    .map(
      (car) => `
    <tr>
      <td><strong>${car.name}</strong></td>
      <td>${car.category}</td>
      <td>${car.wilaya}</td>
      <td>${formatDZD(car.dailyPrice)}</td>
      <td><span class="badge ${car.status === "Disponible" ? "ok" : "busy"}">${car.status}</span></td>
      <td>
        <button type="button" class="btn-sm" data-car-toggle="${car.id}">
          ${car.status === "Disponible" ? "Marquer Louée" : "Marquer Disponible"}
        </button>
      </td>
    </tr>
  `
    )
    .join("");
}

function openContract(bookingId) {
  const booking = getBookings().find((b) => b.id === bookingId);
  if (!booking) return;

  document.getElementById("cRef").textContent = booking.id;
  document.getElementById("cDate").textContent = new Date().toLocaleDateString("fr-DZ");
  document.getElementById("cClient").textContent =
    `${booking.clientName} — Tél: ${booking.clientPhone} — Permis: ${booking.licenseNumber}`;
  document.getElementById("cCar").textContent =
    `${booking.carName} — Agence/Wilaya: ${booking.pickupWilaya}`;
  document.getElementById("cDates").textContent =
    `Du ${booking.startDate} au ${booking.endDate} (${booking.days} jour(s))`;
  document.getElementById("cPricing").textContent =
    `Total: ${formatDZD(booking.total)} | Caution: ${formatDZD(booking.deposit)} | ` +
    `Assurance: ${booking.fullInsurance ? "Tous risques" : "Standard"} | ` +
    `Livraison: ${booking.delivery ? "Oui" : "Non"}`;

  contractSheet.classList.add("active");
  contractSheet.scrollIntoView({ behavior: "smooth" });
}

function closeBooking(bookingId) {
  const bookings = getBookings();
  const target = bookings.find((b) => b.id === bookingId);
  if (!target) return;

  target.status = "Clôturée";
  setBookings(bookings);

  const cars = getCars();
  const car = cars.find((c) => c.id === target.carId);
  if (car) {
    car.status = "Disponible";
    setCars(cars);
  }
  refresh();
}

function exportBackupJson() {
  const payload = {
    app: "Location Plus",
    version: 1,
    exportedAt: new Date().toISOString(),
    cars: getCars(),
    bookings: getBookings()
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `location-plus-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function importBackupJson(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result || "{}"));
      if (!Array.isArray(data.cars) || !Array.isArray(data.bookings)) {
        alert("Fichier JSON invalide : clés 'cars' et 'bookings' requises.");
        return;
      }
      setCars(data.cars);
      setBookings(data.bookings);
      contractSheet.classList.remove("active");
      refresh();
      alert("Sauvegarde importée avec succès.");
    } catch {
      alert("Impossible de lire le fichier JSON.");
    }
  };
  reader.readAsText(file);
}

bookingsBody?.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const { action, id } = btn.dataset;
  if (action === "contract") openContract(id);
  if (action === "close") closeBooking(id);
});

fleetBody?.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-car-toggle]");
  if (!btn) return;
  const cars = getCars();
  const car = cars.find((c) => c.id === btn.dataset.carToggle);
  if (!car) return;
  car.status = car.status === "Disponible" ? "Louée" : "Disponible";
  setCars(cars);
  refresh();
});

closeContractBtn?.addEventListener("click", () => contractSheet.classList.remove("active"));
exportJsonBtn?.addEventListener("click", exportBackupJson);
importJsonInput?.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (file) {
    importBackupJson(file);
    e.target.value = "";
  }
});
resetDemoBtn?.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_CARS_KEY);
  localStorage.removeItem(STORAGE_BOOKINGS_KEY);
  contractSheet.classList.remove("active");
  refresh();
});

function refresh() {
  const cars = getCars();
  const bookings = getBookings();
  renderStats(cars, bookings);
  renderBookings(bookings);
  renderFleet(cars);
}

refresh();
