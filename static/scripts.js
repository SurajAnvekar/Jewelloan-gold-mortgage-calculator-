let entryCount = 1;

function addEntry() {
  entryCount++;
  const entryDiv = document.createElement("div");
  entryDiv.classList.add("entry");
  entryDiv.innerHTML = `
    <div class="entry-header">
      <span class="gold-icon">💎</span>
      <span>Gold Item #${entryCount}</span>
    </div>
    <label>📅 Mortgage Date (dd/mm/yyyy)</label>
    <input type="text" name="start_date" required placeholder="e.g. 15/02/2024" />
    <label>💰 Mortgage Amount (₹)</label>
    <input type="number" name="amount" step="0.01" required placeholder="e.g. 75000" />
  `;

  entryDiv.style.opacity = '0';
  entryDiv.style.transform = 'translateY(20px)';
  document.getElementById("entries").appendChild(entryDiv);

  setTimeout(() => {
    entryDiv.style.transition = 'all 0.5s ease';
    entryDiv.style.opacity = '1';
    entryDiv.style.transform = 'translateY(0)';
  }, 100);
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

document.getElementById("calcForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const rate = parseFloat(formData.get("rate"));
  const startDates = formData.getAll("start_date");
  const amounts = formData.getAll("amount");

  const entries = startDates.map((date, i) => ({
    start_date: date,
    amount: parseFloat(amounts[i])
  }));

  const payload = { rate, entries };

  const response = await fetch("/multi", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const results = await response.json();

  const resultBody = document.getElementById("resultBody");
  resultBody.innerHTML = "";

  let totalPrincipal = 0;
  let totalInterest = 0;
  let grandTotal = 0;

  results.forEach((row, idx) => {
    totalPrincipal += row.amount;
    totalInterest += row.b;
    grandTotal += row.total;

    const card = document.createElement("div");
    card.classList.add("result-card");
    card.innerHTML = `
      <div class="entry-header">
        <span class="gold-icon">💎</span>
        <span>Gold Item #${idx + 1}</span>
      </div>
      <div class="result-item">
        <span class="result-label">📅 Mortgage Date</span>
        <span class="result-value">${row.start_date}</span>
      </div>
      <div class="result-item">
        <span class="result-label">💰 Principal Amount</span>
        <span class="result-value">${formatCurrency(row.amount)}</span>
      </div>
      <div class="result-item">
        <span class="result-label">⏳ Duration</span>
        <span class="result-value">${row.months} months</span>
      </div>
      <div class="result-item">
        <span class="result-label">📈 Interest Earned</span>
        <span class="result-value">${formatCurrency(row.b)}</span>
      </div>
      <div class="result-item">
        <span class="result-label">💎 Total Amount</span>
        <span class="result-value total-value">${formatCurrency(row.total)}</span>
      </div>
    `;
    resultBody.appendChild(card);
  });

  document.getElementById("totalPrincipal").textContent = formatCurrency(totalPrincipal);
  document.getElementById("totalInterest").textContent = formatCurrency(totalInterest);
  document.getElementById("grandTotal").textContent = formatCurrency(grandTotal);

  document.getElementById("result").classList.remove("hidden");
  document.getElementById("result").scrollIntoView({ behavior: 'smooth' });
});
