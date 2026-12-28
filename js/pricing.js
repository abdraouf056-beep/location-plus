function calculateRentalQuote({ car, days, fullInsurance, delivery }) {
  const safeDays = Math.max(1, Number(days) || 1);
  let base = car.dailyPrice * safeDays;
  if (safeDays >= 7) base *= 0.9;
  const insuranceCost = fullInsurance ? safeDays * 1200 : 0;
  const deliveryCost = delivery ? 2500 : 0;
  return Math.round(base + insuranceCost + deliveryCost);
}

function formatDZD(amount) {
  return `${Number(amount || 0).toLocaleString("fr-DZ")} DZD`;
}


