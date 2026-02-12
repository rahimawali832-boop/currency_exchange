// ----------------- CLOCK & DATE -----------------
function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2,'0');
  const minutes = String(now.getMinutes()).padStart(2,'0');
  const seconds = String(now.getSeconds()).padStart(2,'0');
  document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;

  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('date').textContent = now.toLocaleDateString('en-US', options);
}
setInterval(updateClock, 1000);
updateClock();

// ----------------- CURRENCY LIST -----------------
const currencies = [
  { code: "AFN", name: "Afghan Afghani" },
  { code: "USD", name: "US Dollar" },
  { code: "EUR", name: "Euro" },
  { code: "GBP", name: "British Pound" },
  { code: "JPY", name: "Japanese Yen" },
  { code: "CAD", name: "Canadian Dollar" },
  { code: "AUD", name: "Australian Dollar" },
  { code: "CHF", name: "Swiss Franc" },
  { code: "CNY", name: "Chinese Yuan" },
  { code: "INR", name: "Indian Rupee" },
  { code: "PKR", name: "Pakistani Rupee" },
  { code: "SAR", name: "Saudi Riyal" },
  { code: "AED", name: "UAE Dirham" },
  { code: "KWD", name: "Kuwaiti Dinar" },
  { code: "TRY", name: "Turkish Lira" },
  { code: "RUB", name: "Russian Ruble" },
  { code: "BRL", name: "Brazilian Real" },
  { code: "ZAR", name: "South African Rand" },
  { code: "SGD", name: "Singapore Dollar" },
  { code: "MXN", name: "Mexican Peso" },
];

// ----------------- POPULATE SELECT -----------------
const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
currencies.forEach(cur => {
  const option1 = document.createElement('option');
  option1.value = cur.code;
  option1.textContent = `${cur.code} - ${cur.name}`;
  fromCurrency.appendChild(option1);

  const option2 = document.createElement('option');
  option2.value = cur.code;
  option2.textContent = `${cur.code} - ${cur.name}`;
  toCurrency.appendChild(option2);
});

// ----------------- GENERATE CURRENCY CARDS -----------------
const cardsGrid = document.getElementById('cardsGrid');
currencies.forEach(cur => {
  const card = document.createElement('div');
  card.className = 'currency-card';
  card.innerHTML = `<h3>${cur.code}</h3><p>${cur.name}</p><p class="rate">Rate: Loading...</p>`;
  cardsGrid.appendChild(card);
});

// ----------------- LIVE EXCHANGE RATES -----------------
let liveRates = {}; // store live rates
const API_URL = 'https://cdn.moneyconvert.net/api/latest.json'; // free API with live rates

async function fetchLiveRates() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    liveRates = data.rates;

    // update all currency cards
    const cards = document.querySelectorAll('.currency-card');
    cards.forEach(card => {
      const code = card.querySelector('h3').textContent;
      if (liveRates[code]) {
        card.querySelector('.rate').textContent = `1 USD ≈ ${liveRates[code].toFixed(4)} ${code}`;
      } else {
        card.querySelector('.rate').textContent = 'Rate unavailable';
      }
    });
  } catch (err) {
    console.error("Failed to fetch live rates:", err);
    const cards = document.querySelectorAll('.currency-card');
    cards.forEach(card => card.querySelector('.rate').textContent = 'Error fetching rate');
  }
}

// Fetch live rates on page load
fetchLiveRates();

// ----------------- EXCHANGE FUNCTIONALITY -----------------
document.getElementById('exchangeForm').addEventListener('submit', e => {
  e.preventDefault();
  const amount = parseFloat(document.getElementById('amount').value);
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (!liveRates[from] || !liveRates[to]) {
    alert("Live rates are still loading. Please wait a moment.");
    return;
  }

  // Convert via USD as base
  const amountInUSD = amount / liveRates[from];
  const converted = amountInUSD * liveRates[to];

  document.getElementById('exchangeResult').textContent = 
    `${amount.toFixed(2)} ${from} = ${converted.toFixed(4)} ${to}`;
});
