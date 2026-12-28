const carsGrid = document.getElementById("carsGrid");
const wilayaFilter = document.getElementById("wilayaFilter");
const categoryFilter = document.getElementById("categoryFilter");
const resetFilters = document.getElementById("resetFilters");

const quoteCar = document.getElementById("quoteCar");
const quoteDays = document.getElementById("quoteDays");
const quoteInsurance = document.getElementById("quoteInsurance");
const quoteDelivery = document.getElementById("quoteDelivery");
const quoteTotal = document.getElementById("quoteTotal");

function renderCars() {
  const cars = getCars();
  const w = wilayaFilter.value;
  const c = categoryFilter.value;

  const filtered = cars.filter(
    (car) => (!w || car.wilaya === w) && (!c || car.category === c)
  );

  carsGrid.innerHTML =
    filtered
      .map((car) => {
        const ok = car.status === "Disponible";
        const safeName = car.name.replace(/'/g, "");
        return `
      <article class="card">
        <img class="card-img" src="${resolveCarImage(car, false)}" alt="${car.name}" onerror="this.onerror=null;this.src=fallbackCarSvg('${safeName}');" />
        <div class="card-body">
          <div class="card-head">
            <h3>${car.name}</h3>
            <span class="badge ${ok ? "ok" : "busy"}">${car.status}</span>
          </div>
          <p>${car.category} • ${car.gearbox} • ${car.fuel}</p>
          <p>Wilaya : ${car.wilaya}</p>
          <p class="price">${formatDZD(car.dailyPrice)} / jour</p>
          <small>Caution : ${formatDZD(car.deposit)}</small>
          <div style="margin-top:auto;padding-top:10px;">
            ${
              ok
                ? `<a class="btn-secondary" style="display:inline-block;text-decoration:none;" href="pages/booking.html?carId=${encodeURIComponent(car.id)}">Réserver</a>`
                : `<button class="btn-secondary" disabled>Indisponible</button>`
            }
          </div>
        </div>
      </article>
    `;
      })
      .join("") || "<p>Aucun véhicule ne correspond aux filtres sélectionnés.</p>";
}

function populateQuoteSelect() {
  const cars = getCars();
  quoteCar.innerHTML = cars
    .map((car) => `<option value="${car.id}">${car.name} (${formatDZD(car.dailyPrice)}/j)</option>`)
    .join("");
}

function updateQuote() {
  const cars = getCars();
  const car = cars.find((item) => item.id === quoteCar.value) || cars[0];
  if (!car) return;
  const total = calculateRentalQuote({
    car,
    days: quoteDays.value,
    fullInsurance: quoteInsurance.checked,
    delivery: quoteDelivery.checked
  });
  quoteTotal.textContent = formatDZD(total);
}

function initAgencyContact() {
  if (typeof AGENCY_CONTACT === "undefined") return;
  const addressEl = document.getElementById("agencyAddress");
  const phoneEl = document.getElementById("agencyPhone");
  const waEl = document.getElementById("agencyWhatsapp");
  const mapsEl = document.getElementById("agencyMaps");

  if (addressEl) addressEl.textContent = AGENCY_CONTACT.addressLabel;
  if (phoneEl) {
    phoneEl.href = AGENCY_CONTACT.phoneHref;
    phoneEl.textContent = `Appeler : ${AGENCY_CONTACT.phoneDisplay}`;
  }
  if (waEl) waEl.href = AGENCY_CONTACT.whatsappHref;
  if (mapsEl) mapsEl.href = AGENCY_CONTACT.mapsHref;
}

[wilayaFilter, categoryFilter].forEach((el) => el.addEventListener("change", renderCars));
resetFilters.addEventListener("click", () => {
  wilayaFilter.value = "";
  categoryFilter.value = "";
  renderCars();
});
[quoteCar, quoteDays, quoteInsurance, quoteDelivery].forEach((el) =>
  el.addEventListener("input", updateQuote)
);

populateQuoteSelect();
renderCars();
updateQuote();
initAgencyContact();

             
  

                
  

