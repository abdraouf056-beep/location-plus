const carSelect = document.getElementById("carSelect");
const startDate = document.getElementById("startDate");
const endDate = document.getElementById("endDate");
const fullInsurance = document.getElementById("fullInsurance");
const delivery = document.getElementById("delivery");
const daysCount = document.getElementById("daysCount");
const depositAmount = document.getElementById("depositAmount");
const totalAmount = document.getElementById("totalAmount");
const bookingForm = document.getElementById("bookingForm");
const feedbackMsg = document.getElementById("feedbackMsg");

function rangesOverlap(startA, endA, startB, endB) {
  const a0 = new Date(startA).getTime();
  const a1 = new Date(endA).getTime();
  const b0 = new Date(startB).getTime();
  const b1 = new Date(endB).getTime();
  if ([a0, a1, b0, b1].some(Number.isNaN)) return false;
  return a0 <= b1 && b0 <= a1;
}

function findConflictingBooking(carId, start, end) {
  return getBookings().find(
    (b) =>
      b.carId === carId &&
      b.status !== "Clôturée" &&
      b.status !== "Annulée" &&
      rangesOverlap(start, end, b.startDate, b.endDate)
  );
}

function computeDays() {
  if (!startDate.value || !endDate.value) return 1;
  const diff = (new Date(endDate.value) - new Date(startDate.value)) / 86400000;
  return Math.max(1, Math.ceil(diff) || 1);
}

function initDates() {
  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  startDate.value = today;
  endDate.value = tomorrow;
}

function populateCarsSelect() {
  const cars = getCars();
  const params = new URLSearchParams(window.location.search);
  const preselectedId = params.get("carId");

  carSelect.innerHTML = cars
    .map((c) => `<option value="${c.id}">${c.name} — ${c.wilaya} (${c.status})</option>`)
    .join("");

  if (preselectedId && cars.some((c) => c.id === preselectedId)) {
    carSelect.value = preselectedId;
  }
}

function updateSummary() {
  const cars = getCars();
  const car = cars.find((c) => c.id === carSelect.value);
  const submitBtn = bookingForm.querySelector('button[type="submit"]');
  if (!car) return;

  if (endDate.value < startDate.value) {
    feedbackMsg.style.color = "#fca5a5";
    feedbackMsg.textContent = "La date de retour doit être égale ou postérieure à la date de départ.";
    submitBtn.disabled = true;
    return;
  }

  const conflict = findConflictingBooking(car.id, startDate.value, endDate.value);
  if (conflict) {
    feedbackMsg.style.color = "#fca5a5";
    feedbackMsg.textContent = `Conflit de dates avec la réservation ${conflict.id} (${conflict.startDate} → ${conflict.endDate}).`;
    submitBtn.disabled = true;
  } else {
    feedbackMsg.textContent = "";
    submitBtn.disabled = false;
  }

  const days = computeDays();
  const total = calculateRentalQuote({
    car,
    days,
    fullInsurance: fullInsurance.checked,
    delivery: delivery.checked
  });

  daysCount.textContent = `${days} jour${days > 1 ? "s" : ""}`;
  depositAmount.textContent = formatDZD(car.deposit);
  totalAmount.textContent = formatDZD(total);
}

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const cars = getCars();
  const carIndex = cars.findIndex((c) => c.id === carSelect.value);
  if (carIndex === -1) return;

  const car = cars[carIndex];
  if (endDate.value < startDate.value) return;
  if (findConflictingBooking(car.id, startDate.value, endDate.value)) return;

  const days = computeDays();
  const total = calculateRentalQuote({
    car,
    days,
    fullInsurance: fullInsurance.checked,
    delivery: delivery.checked
  });

  const booking = {
    id: "LP-" + Date.now().toString().slice(-6),
    carId: car.id,
    carName: car.name,
    clientName: document.getElementById("clientName").value.trim(),
    clientPhone: document.getElementById("clientPhone").value.trim(),
    licenseNumber: document.getElementById("licenseNumber").value.trim(),
    pickupWilaya: document.getElementById("pickupWilaya").value,
    startDate: startDate.value,
    endDate: endDate.value,
    days,
    fullInsurance: fullInsurance.checked,
    delivery: delivery.checked,
    deposit: car.deposit,
    total,
    status: "Confirmée",
    createdAt: new Date().toISOString()
  };

  const bookings = getBookings();
  bookings.unshift(booking);
  setBookings(bookings);

  cars[carIndex].status = "Louée";
  setCars(cars);

  feedbackMsg.style.color = "#6ee7b7";
  feedbackMsg.textContent = `Réservation enregistrée (${booking.id}). Véhicule marqué comme Louée.`;

  bookingForm.reset();
  initDates();
  populateCarsSelect();
  updateSummary();
});

[carSelect, startDate, endDate, fullInsurance, delivery].forEach((el) =>
  el.addEventListener("input", updateSummary)
);

initDates();
populateCarsSelect();
updateSummary();
