"use strict";
const API_URL = "https://dummyjson.com/products?limit=0";

const SHOP_CATEGORIES = [
  "vehicle",
  "motorcycle",
  "furniture",
  "home-decoration",
  "kitchen-accessories",
  "laptops",
  "tablets",
  "smartphones",
  "mobile-accessories",
];

const CART_KEY = "corridor-supply-cart";
const ORDERS_KEY = "corridor-supply-orders";
const INSIGHTS_KEY = "corridor-supply-insights";
const TOP_RATING = 4.5;
const LOANS = [
  {
    key: "loanAuto",
    categories: ["vehicle", "motorcycle"],
    rate: 0.069,
    years: 6,
    lifetime: 10,
  },
  {
    key: "loanHome",
    categories: ["furniture", "home-decoration", "kitchen-accessories"],
    rate: 0.045,
    years: 30,
    lifetime: 10,
  },
  {
    key: "loanStudy",
    categories: ["laptops", "tablets", "smartphones", "mobile-accessories"],
    rate: 0.038,
    years: 12,
    lifetime: 4,
  },
];

const BUSINESS_LOAN = { key: "loanBusiness", rate: 0.072, years: 10 };
const LOAN_MIN_AMOUNT = 1000;
const DEFAULT_OWN_RATE = 4;
const IMPACT_MONTHS = 3;
const CURRENCY_RATES = { USD: 1, EUR: 0.92, SEK: 10.5 };
const GROWTH_RATES = [0.03, 0.05, 0.08];
const GROWTH_YEARS = 5;
const DEFAULT_COST_SHARE = 75;
const DEFAULT_SOLD = 5;
const SAFE_RATE = 0.03;
const HIGH_SHARE = 0.5;
const RISK_RATES = { low: 0.06, medium: 0.12, high: 0.2 };
const DEFAULT_LAB = { units: 20, months: 12, limit: 12, risk: "medium" };
const INSIGHTS_EXAMPLE = [
  { id: 100, costShare: DEFAULT_COST_SHARE, sold: 20 },
  { id: 14, costShare: DEFAULT_COST_SHARE, sold: 5 },
  { id: 13, costShare: DEFAULT_COST_SHARE, sold: 8 },
];

const TEXT = {
  en: {
    navProducts: "Products",
    navCart: "Cart",
    navInsights: "Insights",
    compareLabel: "Compare in Insights",
    compareSelected: "Currently selected for comparison",
    compareNotSelected: "Not selected for comparison",
    insightsIntro: "Your products earn, per month",
    insightsTitle: "What does each product earn?",
    insightsHelp:
      "Gold shows what a product earns each month. Green shows the money tied up in its stock.",
    insightsEmpty:
      'Tick "Compare in Insights" on a product, or start with an example.',
    insightsExample: "Show an example",
    insightsNote:
      "Price and stock come from the shop. Cost and sales are your own assumptions.",
    capitalRateLabel: "What the tied-up money costs per year, in %",
    capitalTotal: "Money tied up in stock",
    capitalCost: "It costs per month",
    costShareLabel: "Cost, % of the price",
    soldLabel: "Sold per month",
    earns: "earned per month",
    tiedUp: "tied up",
    perHundred: "earned per month for every 100 tied up",
    noStock: "Nothing in stock, so nothing can be sold.",
    bestUse: "Uses its money best",
    cashTitle: "When does the money move?",
    cashHelp:
      "Customers pay by their payment terms. The shop pays its suppliers in the month of the order.",
    cashEmpty:
      "No orders yet. Place an order in the shop to see its cash flow.",
    cashMonth: "Month",
    cashIn: "Money in",
    cashOut: "Money out",
    cashBalance: "Balance",
    cashNeverShort: "The balance never goes below zero.",
    cashShort: "The orders are profitable, but the shop is short of cash until",
    cashLoss: "The orders bring in less than they cost.",
    ordersTitle: "Orders",
    labTitle: "Investment Lab: is it worth buying more?",
    labEmpty: 'Press "Test an investment" on one of your products above.',
    labOpen: "Test an investment",
    labUnits: "Extra units to buy",
    labSold: "Extra units sold per month",
    labMonths: "Months you can sell them",
    labLimit: "Longest time to get the money back, in months",
    labRisk: "Risk, which sets the required return per year",
    riskLow: "Low, 6 %",
    riskMedium: "Medium, 12 %",
    riskHigh: "High, 20 %",
    labNote: "Example rates. An estimate, not advice.",
    labInvalid: "Fill in all fields with whole numbers from 1.",
    labYes: "Yes, worth it",
    labSlow: "Yes, but slower than your limit",
    labNo: "No, not this time",
    labReasonYes:
      "The investment earns more than your money could have earned at the same risk.",
    labReasonLate:
      "You get your money back, but too slowly. It could have earned more elsewhere.",
    labReasonLoss: "You do not get all your money back.",
    labInvest: "You invest",
    labBack: "You get back",
    labUnsold: "Units left unsold",
    labPayback: "Money back after, in months",
    labPaybackToday: "Money back in today's money, after months",
    labNever: "never",
    labNpv: "Result in today's money (NPV)",
    labNpvAt: "The same result with risk",
    labHalfSales: "The same result if you sell half as many per month",
    labRequired: "Required return per year",
    labSafe: "for waiting",
    labPremium: "for the risk",
    spreadShare: "of the tied-up money is in one category",
    spreadHigh:
      "If that category sells badly, most of your money is affected. More categories spread the risk.",
    spreadLow: "Your money is spread over several categories.",
    labWorthMore: "The business becomes worth more by",
    labWorthLess: "The business becomes worth less by",
    ordersClear: "Delete all saved orders",
    ordersConfirm: "Delete all saved orders? This cannot be undone.",
    payments: "payments",
    worstUse: "Uses its money least well",
    langButton: "Svenska",
    productsTitle: "Products",
    categoryLabel: "Category",
    allProducts: "All products",
    sortLabel: "Sort by",
    priceAsc: "Price: low to high",
    priceDesc: "Price: high to low",
    titleAsc: "Name: A to Z",
    titleDesc: "Name: Z to A",
    cartTitle: "Your cart",
    addToCart: "Add",
    cartEmpty: "Your cart is empty.",
    totalLabel: "Total",
    orderButton: "Place order",
    footerText: "School project. No real payments are made.",
    loading: "Loading products...",
    loadError: "Could not load the products. Please try again.",
    increase: "Increase quantity",
    decrease: "Decrease quantity",
    removeItem: "Remove",
    orderEmpty: "Your cart is empty. Add a product before you order.",
    orderConfirmed: "Thank you! Your order has been placed.",
    retry: "Try again",
    topRated: "Top rated",
    buyerLabel: "I am buying as",
    buyerPrivate: "Private person",
    buyerCompany: "Company",
    loanAuto: "Auto Loan",
    loanHome: "Added to your mortgage",
    loanStudy: "Education Loan",
    loanBusiness: "Business Loan",
    perMonth: "per month",
    years: "years",
    totalInterest: "Total interest",
    termsLabel: "How do you want to pay?",
    termsNow: "Pay now",
    terms3: "3 monthly payments",
    terms6: "6 monthly payments",
    termsFirst: "First payment, in one month",
    termsToday: "All payments in today's money",
    discountSaved: "Saved by discounts",
    currencyLabel: "Currency",
    currencyNote: "Example exchange rates: 1 USD = 0.92 EUR = 10.50 SEK.",
    savingLabel: "Expected monthly saving, USD (optional)",
    savingPayback: "Months until the saving has paid for the order",
    growth: "If you invest the total instead: value in 5 years at",
    impact: "Cash impact",
    impactLow: "low",
    impactMedium: "medium",
    impactHigh: "high",
    impactOver: "per month over 3 months",
    loanTitle: "Loan calculator",
    loanOpen: "Adjust the loan",
    loanYears: "Term in years",
    loanDown: "Down payment, USD",
    loanOwnRate: "What could your own money earn per year, in %?",
    loanNote:
      "Estimates with example rates, not a loan offer. A higher expected return also means higher risk.",
    loanInvalid:
      "Enter a term of 1 to 30 years and a down payment below the price.",
    loanMonthly: "Monthly payment",
    loanTotalCost: "Total cost with the loan",
    loanRateLower: "Per month if the rate is 1 percentage point lower",
    loanRateHigher: "Per month if the rate is 1 percentage point higher",
    loanToday: "The loan payments in today's money",
    loanCashWins: "Paying cash costs less, in today's money, by",
    loanLoanWins: "The loan costs less, in today's money, by",
    loanEqual: "Cash and loan cost the same in today's money.",
    loanTooLong:
      "The loan runs longer than the product is expected to last. Years expected",
  },
  sv: {
    navProducts: "Produkter",
    navCart: "Varukorg",
    navInsights: "Insikter",
    compareLabel: "Jämför i Insikter",
    compareSelected: "Vald för jämförelse just nu",
    compareNotSelected: "Inte vald för jämförelse",
    insightsIntro: "Dina produkter tjänar, per månad",
    insightsTitle: "Vad tjänar varje produkt?",
    insightsHelp:
      "Guld visar vad en produkt tjänar varje månad. Grönt visar pengarna som är bundna i lagret.",
    insightsEmpty:
      'Kryssa i "Jämför i Insikter" på en produkt, eller börja med ett exempel.',
    insightsExample: "Visa ett exempel",
    insightsNote:
      "Pris och lager kommer från butiken. Kostnad och försäljning är dina egna antaganden.",
    capitalRateLabel: "Vad de bundna pengarna kostar per år, i %",
    capitalTotal: "Pengar bundna i lagret",
    capitalCost: "Det kostar per månad",
    costShareLabel: "Kostnad, % av priset",
    soldLabel: "Sålda per månad",
    earns: "tjänas per månad",
    tiedUp: "bundet",
    perHundred: "tjänas per månad för varje 100 som är bundna",
    noStock: "Inget i lager, så inget kan säljas.",
    bestUse: "Använder sina pengar bäst",
    cashTitle: "När rör sig pengarna?",
    cashHelp:
      "Kunderna betalar enligt sina betalningsvillkor. Butiken betalar sina leverantörer samma månad som beställningen.",
    cashEmpty:
      "Inga beställningar än. Lägg en beställning i butiken för att se kassaflödet.",
    cashMonth: "Månad",
    cashIn: "Pengar in",
    cashOut: "Pengar ut",
    cashBalance: "Saldo",
    cashNeverShort: "Saldot går aldrig under noll.",
    cashShort:
      "Beställningarna är lönsamma, men butiken har ont om pengar till",
    cashLoss: "Beställningarna ger mindre än de kostar.",
    ordersTitle: "Beställningar",
    labTitle: "Investeringslabbet: är det värt att köpa mer?",
    labEmpty: 'Tryck på "Testa en investering" på en av dina produkter ovan.',
    labOpen: "Testa en investering",
    labUnits: "Extra enheter att köpa",
    labSold: "Extra enheter sålda per månad",
    labMonths: "Månader du kan sälja dem",
    labLimit: "Längsta tid att få tillbaka pengarna, i månader",
    labRisk: "Risk, som bestämmer avkastningskravet per år",
    riskLow: "Låg, 6 %",
    riskMedium: "Medel, 12 %",
    riskHigh: "Hög, 20 %",
    labNote: "Exempelräntor. En uppskattning, inte råd.",
    labInvalid: "Fyll i alla fält med heltal från 1.",
    labYes: "Ja, det är värt det",
    labSlow: "Ja, men långsammare än din gräns",
    labNo: "Nej, inte den här gången",
    labReasonYes:
      "Investeringen ger mer än vad pengarna kunde ha gett till samma risk.",
    labReasonLate:
      "Du får tillbaka pengarna, men för långsamt. De kunde ha gett mer någon annanstans.",
    labReasonLoss: "Du får inte tillbaka alla pengar.",
    labInvest: "Du investerar",
    labBack: "Du får tillbaka",
    labUnsold: "Enheter som inte säljs",
    labPayback: "Pengarna tillbaka efter, i månader",
    labPaybackToday: "Pengarna tillbaka i dagens penningvärde, efter månader",
    labNever: "aldrig",
    labNpv: "Resultat i dagens penningvärde (nettonuvärde)",
    labNpvAt: "Samma resultat med risk",
    labHalfSales: "Samma resultat om du säljer hälften så många per månad",
    labRequired: "Avkastningskrav per år",
    labSafe: "för att vänta",
    labPremium: "för risken",
    spreadShare: "av de bundna pengarna ligger i en kategori",
    spreadHigh:
      "Om den kategorin säljer dåligt påverkas de flesta av dina pengar. Fler kategorier sprider risken.",
    spreadLow: "Dina pengar är spridda över flera kategorier.",
    labWorthMore: "Företaget blir värt mer med",
    labWorthLess: "Företaget blir värt mindre med",
    ordersClear: "Radera alla sparade beställningar",
    ordersConfirm: "Radera alla sparade beställningar? Det går inte att ångra.",
    payments: "betalningar",
    worstUse: "Använder sina pengar sämst",
    langButton: "English",
    productsTitle: "Produkter",
    categoryLabel: "Kategori",
    allProducts: "Alla produkter",
    sortLabel: "Sortera efter",
    priceAsc: "Pris: lägst först",
    priceDesc: "Pris: högst först",
    titleAsc: "Namn: A till Ö",
    titleDesc: "Namn: Ö till A",
    cartTitle: "Din varukorg",
    addToCart: "Lägg till",
    cartEmpty: "Din varukorg är tom.",
    totalLabel: "Totalt",
    orderButton: "Beställ",
    footerText: "Skolprojekt. Inga riktiga betalningar görs.",
    loading: "Hämtar produkter...",
    loadError: "Kunde inte hämta produkterna. Försök igen.",
    increase: "Öka antal",
    decrease: "Minska antal",
    removeItem: "Ta bort",
    orderEmpty: "Din varukorg är tom. Lägg till en produkt innan du beställer.",
    orderConfirmed: "Tack! Köpet har gått igenom.",
    retry: "Försök igen",
    topRated: "Högt betyg",
    buyerLabel: "Jag handlar som",
    buyerPrivate: "Privatperson",
    buyerCompany: "Företag",
    loanAuto: "Billån",
    loanHome: "Som en del av bolånet",
    loanStudy: "Studielån",
    loanBusiness: "Företagslån",
    perMonth: "per månad",
    years: "år",
    totalInterest: "Total ränta",
    termsLabel: "Hur vill du betala?",
    termsNow: "Betala nu",
    terms3: "3 månadsbetalningar",
    terms6: "6 månadsbetalningar",
    termsFirst: "Första betalningen, om en månad",
    termsToday: "Alla betalningar i dagens penningvärde",
    discountSaved: "Sparat genom rabatter",
    currencyLabel: "Valuta",
    currencyNote: "Exempelkurser: 1 USD = 0,92 EUR = 10,50 SEK.",
    savingLabel: "Förväntad besparing per månad, USD (valfritt)",
    savingPayback: "Månader tills besparingen har betalat beställningen",
    growth: "Om du investerar summan i stället: värde om 5 år vid",
    impact: "Kassapåverkan",
    impactLow: "låg",
    impactMedium: "medel",
    impactHigh: "hög",
    impactOver: "per månad i 3 månader",
    loanTitle: "Lånekalkylator",
    loanOpen: "Anpassa lånet",
    loanYears: "Löptid i år",
    loanDown: "Kontantinsats, USD",
    loanOwnRate: "Vad kan dina egna pengar ge per år, i %?",
    loanNote:
      "Uppskattningar med exempelräntor, inte ett låneerbjudande. Högre förväntad avkastning betyder också högre risk.",
    loanInvalid:
      "Ange en löptid på 1 till 30 år och en kontantinsats som är lägre än priset.",
    loanMonthly: "Månadsbetalning",
    loanTotalCost: "Total kostnad med lånet",
    loanRateLower: "Per månad om räntan är 1 procentenhet lägre",
    loanRateHigher: "Per månad om räntan är 1 procentenhet högre",
    loanToday: "Lånets betalningar i dagens penningvärde",
    loanCashWins:
      "Att betala kontant kostar mindre, i dagens penningvärde, med",
    loanLoanWins: "Lånet kostar mindre, i dagens penningvärde, med",
    loanEqual: "Kontant och lån kostar lika mycket i dagens penningvärde.",
    loanTooLong: "Lånet är längre än vad produkten väntas hålla. Förväntade år",
  },
};

const state = {
  language: "en",
  products: [],
  cart: [],
  buyer: "private",
  loan: null,
  terms: 0,
  currency: "USD",
  monthlySaving: 0,
  insights: [],
  lab: null,
  capitalRate: 12,
  selectedCategory: "all",
  sortBy: "price-asc",
  statusKey: "",
};

function applyLanguage() {
  const texts = TEXT[state.language];
  const elements = document.querySelectorAll("[data-i18n]");

  for (let i = 0; i < elements.length; i += 1) {
    const key = elements[i].getAttribute("data-i18n");
    elements[i].textContent = texts[key];
  }

  document.documentElement.lang = state.language;
  document.getElementById("lang-button").textContent = texts.langButton;

  renderProducts();
  renderCart();
  renderLoanPanel();
  renderInsights();
  renderStatus();
}

function toggleLanguage() {
  if (state.language === "en") {
    state.language = "sv";
  } else {
    state.language = "en";
  }

  applyLanguage();
}

document
  .getElementById("lang-button")
  .addEventListener("click", toggleLanguage);

function renderStatus() {
  const message = document.getElementById("status-message");
  const retryButton = document.getElementById("retry-button");
  const isError = state.statusKey === "loadError";

  if (state.statusKey === "") {
    message.textContent = "";
  } else {
    message.textContent = TEXT[state.language][state.statusKey];
  }

  message.hidden = state.statusKey === "";
  message.className = isError ? "banner banner--error" : "banner";
  retryButton.hidden = !isError;
}

function setStatus(key) {
  state.statusKey = key;
  renderStatus();
}

async function fetchProducts() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`HTTP error ${response.status}`);
  }

  const data = await response.json();

  return data.products.filter(function (product) {
    return SHOP_CATEGORIES.includes(product.category);
  });
}

function renderCategories() {
  const select = document.getElementById("category-filter");

  const allCategories = state.products.map(function (product) {
    return product.category;
  });

  const uniqueCategories = allCategories.filter(function (category, index) {
    return allCategories.indexOf(category) === index;
  });

  uniqueCategories.forEach(function (category) {
    const option = document.createElement("option");
    option.setAttribute("value", category);
    option.textContent = category;
    select.appendChild(option);
  });
}

async function loadProducts() {
  setStatus("loading");

  try {
    state.products = await fetchProducts();
    setStatus("");
    renderCategories();
    loadInsights();
    renderProducts();
    loadCart();
    renderCart();
    renderInsights();
  } catch (error) {
    console.error(error);
    setStatus("loadError");
  }
}

// All amounts are counted in USD and converted only when they are shown.
function formatPrice(amount) {
  const converted = amount * CURRENCY_RATES[state.currency];

  return `${converted.toFixed(2)} ${state.currency}`;
}

function findCategoryLoan(category) {
  return LOANS.find(function (loan) {
    return loan.categories.includes(category);
  });
}

function findLoan(category) {
  if (state.buyer === "company") {
    return BUSINESS_LOAN;
  }

  return findCategoryLoan(category);
}

function getMonthlyPayment(amount, rate, years) {
  const monthlyRate = rate / 12;
  const months = years * 12;

  return (amount * monthlyRate) / (1 - (1 + monthlyRate) ** -months);
}

function getTotalInterest(amount, rate, years) {
  return getMonthlyPayment(amount, rate, years) * years * 12 - amount;
}

function getFutureValue(amount, yearlyRate, years) {
  return amount * (1 + yearlyRate) ** years;
}

// What a row of equal monthly payments is worth today.
function getPresentValue(payment, yearlyRate, months) {
  const monthlyRate = yearlyRate / 12;

  if (monthlyRate === 0) {
    return payment * months;
  }

  return (payment * (1 - (1 + monthlyRate) ** -months)) / monthlyRate;
}

function getImpactKey(price) {
  if (price < 50) {
    return "impactLow";
  }
  if (price <= 500) {
    return "impactMedium";
  }
  return "impactHigh";
}

function createCashImpact(price) {
  const texts = TEXT[state.language];
  const key = getImpactKey(price);
  const impact = document.createElement("p");

  impact.className =
    key === "impactHigh" ? "cash-impact cash-impact--high" : "cash-impact";
  impact.textContent =
    `${texts.impact}: ${texts[key]}, ` +
    `${formatPrice(price / IMPACT_MONTHS)} ${texts.impactOver}`;

  return impact;
}

function createLoanEstimate(title, category, amount) {
  const texts = TEXT[state.language];
  const loan = findLoan(category);
  const monthly = getMonthlyPayment(amount, loan.rate, loan.years);
  const interest = getTotalInterest(amount, loan.rate, loan.years);

  const estimate = document.createElement("div");
  estimate.className = "loan-estimate";

  const info = document.createElement("p");
  info.textContent =
    `${texts[loan.key]}, ${loan.years} ${texts.years}: ` +
    `${formatPrice(monthly)} ${texts.perMonth}. ` +
    `${texts.totalInterest}: ${formatPrice(interest)}`;

  const button = document.createElement("button");
  button.setAttribute("type", "button");
  button.setAttribute("data-loan-title", title);
  button.setAttribute("data-loan-category", category);
  button.setAttribute("data-loan-amount", amount);
  button.textContent = texts.loanOpen;

  estimate.appendChild(info);
  estimate.appendChild(button);

  return estimate;
}

function createLoanResults(loan) {
  const texts = TEXT[state.language];
  const { category, amount, years, downPayment, ownRate } = state.loan;
  const borrowed = amount - downPayment;
  const months = years * 12;
  const monthly = getMonthlyPayment(borrowed, loan.rate, years);
  const interest = getTotalInterest(borrowed, loan.rate, years);
  const lower = getMonthlyPayment(borrowed, loan.rate - 0.01, years);
  const higher = getMonthlyPayment(borrowed, loan.rate + 0.01, years);
  const today = getPresentValue(monthly, ownRate / 100, months);
  const difference = today - borrowed;
  const { lifetime } = findCategoryLoan(category);

  const rows = [
    `${texts.loanMonthly}: ${formatPrice(monthly)}`,
    `${texts.totalInterest}: ${formatPrice(interest)}`,
    `${texts.loanTotalCost}: ${formatPrice(amount + interest)}`,
    `${texts.loanRateLower}: ${formatPrice(lower)}`,
    `${texts.loanRateHigher}: ${formatPrice(higher)}`,
    `${texts.loanToday}: ${formatPrice(today)}`,
  ];

  if (Math.abs(difference) < 1) {
    rows.push(texts.loanEqual);
  } else if (difference > 0) {
    rows.push(`${texts.loanCashWins}: ${formatPrice(difference)}`);
  } else {
    rows.push(`${texts.loanLoanWins}: ${formatPrice(-difference)}`);
  }

  if (years > lifetime) {
    rows.push(`${texts.loanTooLong}: ${lifetime}`);
  }

  return rows;
}

function renderLoanPanel() {
  const panel = document.getElementById("loan-panel");
  panel.hidden = state.loan === null;

  if (state.loan === null) {
    return;
  }

  const texts = TEXT[state.language];
  const { title, category, amount, years, downPayment } = state.loan;
  const loan = findLoan(category);
  const list = document.getElementById("loan-results");
  const isValid =
    years >= 1 && years <= 30 && downPayment >= 0 && downPayment < amount;

  document.getElementById("loan-subject").textContent =
    `${title}, ${formatPrice(amount)}. ` +
    `${texts[loan.key]}, ${(loan.rate * 100).toFixed(1)} %`;
  list.innerHTML = "";

  const rows = isValid ? createLoanResults(loan) : [texts.loanInvalid];

  rows.forEach(function (text) {
    const row = document.createElement("li");
    row.textContent = text;
    list.appendChild(row);
  });
}

function findInsight(productId) {
  return state.insights.find(function (entry) {
    return entry.id === productId;
  });
}

function createCompareBox(productId) {
  const texts = TEXT[state.language];
  const label = document.createElement("label");
  const box = document.createElement("input");
  const isSelected = findInsight(productId) !== undefined;

  box.setAttribute("type", "checkbox");
  box.setAttribute("data-compare-id", productId);
  box.setAttribute(
    "title",
    isSelected ? texts.compareSelected : texts.compareNotSelected,
  );
  box.checked = isSelected;

  label.appendChild(box);
  label.appendChild(document.createTextNode(` ${texts.compareLabel}`));

  return label;
}

function createProductCard(product) {
  const item = document.createElement("li");
  const card = document.createElement("article");
  card.className = "product-card";

  const image = document.createElement("img");
  image.setAttribute("src", product.thumbnail);
  image.setAttribute("alt", product.title);

  const title = document.createElement("h3");
  title.appendChild(document.createTextNode(product.title));

  const category = document.createElement("p");
  category.textContent = product.category;

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = formatPrice(product.price);

  const button = document.createElement("button");
  button.setAttribute("type", "button");
  button.setAttribute("data-id", product.id);
  button.textContent = TEXT[state.language].addToCart;

  card.appendChild(image);
  card.appendChild(title);

  if (product.rating >= TOP_RATING) {
    const badge = document.createElement("p");
    badge.className = "badge";
    badge.textContent = `${TEXT[state.language].topRated}: ${product.rating} / 5`;
    card.insertBefore(badge, title);
  }

  card.appendChild(category);
  card.appendChild(price);
  card.appendChild(createCashImpact(product.price));

  if (product.price >= LOAN_MIN_AMOUNT) {
    card.appendChild(
      createLoanEstimate(product.title, product.category, product.price),
    );
  }

  card.appendChild(button);
  card.appendChild(createCompareBox(product.id));
  item.appendChild(card);

  return item;
}

function sortProducts(products) {
  const sorted = [...products];

  sorted.sort(function (a, b) {
    if (state.sortBy === "price-desc") {
      return b.price - a.price;
    }
    if (state.sortBy === "title-asc") {
      return a.title.localeCompare(b.title);
    }
    if (state.sortBy === "title-desc") {
      return b.title.localeCompare(a.title);
    }
    return a.price - b.price;
  });

  return sorted;
}

function getVisibleProducts() {
  let products = state.products;

  if (state.selectedCategory !== "all") {
    products = products.filter(function (product) {
      return product.category === state.selectedCategory;
    });
  }

  return sortProducts(products);
}

function renderProducts() {
  const list = document.getElementById("product-list");
  list.innerHTML = "";

  getVisibleProducts().forEach(function (product) {
    list.appendChild(createProductCard(product));
  });
}

function addToCart(productId) {
  const item = state.cart.find(function (cartItem) {
    return cartItem.id === productId;
  });

  if (item) {
    item.quantity += 1;
  } else {
    state.cart.push({ id: productId, quantity: 1 });
  }
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(function (item) {
    return item.id !== productId;
  });
}

function decreaseQuantity(productId) {
  const item = state.cart.find(function (cartItem) {
    return cartItem.id === productId;
  });

  if (item.quantity > 1) {
    item.quantity -= 1;
  } else {
    removeFromCart(productId);
  }
}

function findProduct(productId) {
  return state.products.find(function (product) {
    return product.id === productId;
  });
}

function getCartTotal() {
  return state.cart.reduce(function (total, item) {
    return total + findProduct(item.id).price * item.quantity;
  }, 0);
}

// The price is what the customer pays. The saving is counted from the
// price before the discount.
function getDiscountSaving() {
  return state.cart.reduce(function (total, item) {
    const product = findProduct(item.id);
    const fullPrice = product.price / (1 - product.discountPercentage / 100);

    return total + (fullPrice - product.price) * item.quantity;
  }, 0);
}

// Splits the total into cash flows. t is the time in years: 1 / 12 is a month.
// It counts in cents, so the payments always add up to the total.
function createCashflows(total, months) {
  if (months === 0) {
    return [{ t: 0, amount: total }];
  }

  const cents = Math.round(total * 100);
  const share = Math.floor(cents / months);
  const extraCents = cents % months;
  const cashflows = [];

  for (let month = 1; month <= months; month += 1) {
    const extra = month <= extraCents ? 1 : 0;
    cashflows.push({ t: month / 12, amount: (share + extra) / 100 });
  }

  return cashflows;
}

function getCashflowsToday(cashflows, yearlyRate) {
  return cashflows.reduce(function (total, cashflow) {
    return total + cashflow.amount / (1 + yearlyRate) ** cashflow.t;
  }, 0);
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
}

function loadCart() {
  const saved = localStorage.getItem(CART_KEY);

  if (saved === null) {
    return;
  }

  try {
    state.cart = JSON.parse(saved).filter(function (item) {
      return findProduct(item.id) !== undefined;
    });
  } catch (error) {
    console.error(error);
    state.cart = [];
  }
}

function createCartButton(action, text, label, productId) {
  const button = document.createElement("button");
  button.setAttribute("type", "button");
  button.setAttribute("data-action", action);
  button.setAttribute("data-id", productId);
  button.setAttribute("aria-label", label);
  button.textContent = text;

  return button;
}

function createCartItem(item) {
  const texts = TEXT[state.language];
  const product = findProduct(item.id);
  const row = document.createElement("li");
  const info = document.createElement("p");
  const amount = product.price * item.quantity;

  info.textContent = `${product.title} × ${item.quantity}: ${formatPrice(amount)}`;

  row.appendChild(info);
  row.appendChild(createCartButton("decrease", "−", texts.decrease, item.id));
  row.appendChild(createCartButton("increase", "+", texts.increase, item.id));
  row.appendChild(
    createCartButton("remove", texts.removeItem, texts.removeItem, item.id),
  );

  if (amount >= LOAN_MIN_AMOUNT) {
    const title = `${product.title} × ${item.quantity}`;
    row.appendChild(createLoanEstimate(title, product.category, amount));
  }

  return row;
}

function renderCartInsights() {
  const texts = TEXT[state.language];
  const list = document.getElementById("cart-insights");
  list.innerHTML = "";

  if (state.cart.length === 0) {
    return;
  }

  const rows = [`${texts.discountSaved}: ${formatPrice(getDiscountSaving())}`];

  if (state.terms > 0) {
    const cashflows = createCashflows(getCartTotal(), state.terms);
    const today = getCashflowsToday(cashflows, DEFAULT_OWN_RATE / 100);

    rows.push(`${texts.termsFirst}: ${formatPrice(cashflows[0].amount)}`);
    rows.push(
      `${texts.termsToday} (${DEFAULT_OWN_RATE} %): ${formatPrice(today)}`,
    );
  }

  if (state.monthlySaving > 0) {
    const months = Math.ceil(getCartTotal() / state.monthlySaving);
    rows.push(`${texts.savingPayback}: ${months}`);
  }

  GROWTH_RATES.forEach(function (rate) {
    const value = getFutureValue(getCartTotal(), rate, GROWTH_YEARS);
    rows.push(`${texts.growth} ${rate * 100} %: ${formatPrice(value)}`);
  });

  rows.forEach(function (text) {
    const row = document.createElement("li");
    row.textContent = text;
    list.appendChild(row);
  });
}

function renderCart() {
  const list = document.getElementById("cart-list");
  list.innerHTML = "";

  state.cart.forEach(function (item) {
    list.appendChild(createCartItem(item));
  });

  document.getElementById("cart-empty").hidden = state.cart.length > 0;
  document.getElementById("cart-total").textContent =
    formatPrice(getCartTotal());

  if (state.cart.length > 0) {
    document.getElementById("cart-message").hidden = true;
  }

  renderCartInsights();
}

function handleProductClick(event) {
  const id = event.target.getAttribute("data-id");

  if (id === null) {
    return;
  }

  addToCart(Number(id));
  saveCart();
  renderCart();
}

function createOrderSummary() {
  const texts = TEXT[state.language];
  let rows = "";

  for (let i = 0; i < state.cart.length; i += 1) {
    const item = state.cart[i];
    const product = findProduct(item.id);
    rows += `${product.title} × ${item.quantity}\n`;
  }

  const total = formatPrice(getCartTotal());

  const termsKey = state.terms === 0 ? "termsNow" : `terms${state.terms}`;

  return (
    `${texts.orderConfirmed}\n\n${rows}\n` +
    `${texts.totalLabel}: ${total}\n${texts[termsKey]}`
  );
}

function loadOrders() {
  const saved = localStorage.getItem(ORDERS_KEY);

  if (saved === null) {
    return [];
  }

  try {
    return JSON.parse(saved);
  } catch (error) {
    console.error(error);
    return [];
  }
}

function saveOrder() {
  const orders = loadOrders();
  const total = Number(getCartTotal().toFixed(2));

  orders.push({
    id: orders.length + 1,
    date: new Date().toLocaleDateString("sv-SE"),
    currency: "USD",
    items: state.cart,
    cashflows: createCashflows(total, state.terms),
  });

  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function handleOrder() {
  if (state.cart.length === 0) {
    document.getElementById("cart-message").hidden = false;
    return;
  }

  saveOrder();
  alert(createOrderSummary());
  state.cart = [];
  saveCart();
  renderCart();
  renderCashflow();
}

function handleCartClick(event) {
  const action = event.target.getAttribute("data-action");
  const id = Number(event.target.getAttribute("data-id"));

  if (action === null) {
    return;
  }

  if (action === "increase") {
    addToCart(id);
  } else if (action === "decrease") {
    decreaseQuantity(id);
  } else {
    removeFromCart(id);
  }

  saveCart();
  renderCart();
}

function fillLoanInputs() {
  document.getElementById("loan-years").value = state.loan.years;
  document.getElementById("loan-down").value = state.loan.downPayment;
  document.getElementById("loan-own-rate").value = state.loan.ownRate;
}

function handleLoanClick(event) {
  const category = event.target.getAttribute("data-loan-category");

  if (category === null) {
    return;
  }

  state.loan = {
    title: event.target.getAttribute("data-loan-title"),
    category: category,
    amount: Number(event.target.getAttribute("data-loan-amount")),
    years: findLoan(category).years,
    downPayment: 0,
    ownRate: DEFAULT_OWN_RATE,
  };

  fillLoanInputs();
  renderLoanPanel();
  document.getElementById("loan-panel").scrollIntoView();
}

function handleLoanInput() {
  state.loan.years = Number(document.getElementById("loan-years").value);
  state.loan.downPayment = Number(document.getElementById("loan-down").value);
  state.loan.ownRate = Number(document.getElementById("loan-own-rate").value);
  renderLoanPanel();
}

function handleTermsChange(event) {
  state.terms = Number(event.target.value);
  renderCart();
}

document
  .getElementById("payment-terms")
  .addEventListener("change", handleTermsChange);

function handleSavingInput(event) {
  state.monthlySaving = Number(event.target.value);
  renderCartInsights();
}

document
  .getElementById("monthly-saving")
  .addEventListener("input", handleSavingInput);

function handleCurrencyChange(event) {
  state.currency = event.target.value;
  renderProducts();
  renderCart();
  renderLoanPanel();
  renderInsights();
}

document
  .getElementById("currency-select")
  .addEventListener("change", handleCurrencyChange);

function handleBuyerChange(event) {
  state.buyer = event.target.value;

  if (state.loan !== null) {
    state.loan.years = findLoan(state.loan.category).years;
    fillLoanInputs();
  }

  renderProducts();
  renderCart();
  renderLoanPanel();
}

document
  .getElementById("product-list")
  .addEventListener("click", handleLoanClick);

document.getElementById("cart-list").addEventListener("click", handleLoanClick);

document
  .getElementById("loan-panel")
  .addEventListener("input", handleLoanInput);

document
  .getElementById("buyer-type")
  .addEventListener("change", handleBuyerChange);

// Insights: the owner view

function saveInsights() {
  localStorage.setItem(INSIGHTS_KEY, JSON.stringify(state.insights));
}

function loadInsights() {
  const saved = localStorage.getItem(INSIGHTS_KEY);

  if (saved === null) {
    return;
  }

  try {
    state.insights = JSON.parse(saved).filter(function (entry) {
      return findProduct(entry.id) !== undefined;
    });
  } catch (error) {
    console.error(error);
    state.insights = [];
  }
}

// What one product earns, and how much money its stock ties up.
function getProductEconomics(entry) {
  const product = findProduct(entry.id);
  const unitCost = product.price * (entry.costShare / 100);
  const sold = product.stock > 0 ? entry.sold : 0;
  const contribution = (product.price - unitCost) * sold;
  const capital = product.stock * unitCost;
  const efficiency = capital > 0 ? contribution / capital : null;

  return {
    title: product.title,
    category: product.category,
    contribution,
    capital,
    efficiency,
  };
}

function createInsightBar(type, amount, largest, text) {
  const fragment = document.createElement("div");
  const bar = document.createElement("div");
  const caption = document.createElement("span");
  const width = largest > 0 ? (Math.max(amount, 0) / largest) * 100 : 0;

  bar.className = `insight-bar insight-bar--${type}`;
  bar.style.width = `${width}%`;
  caption.textContent = `${formatPrice(amount)} ${text}`;

  fragment.appendChild(bar);
  fragment.appendChild(caption);

  return fragment;
}

function createInsightOutput(economics, largest) {
  const texts = TEXT[state.language];
  const { contribution, capital, efficiency } = economics;
  const output = document.createElement("div");
  const summary = document.createElement("p");

  output.className = "insight-output";
  summary.textContent =
    efficiency === null
      ? texts.noStock
      : `${(efficiency * 100).toFixed(1)} ${texts.perHundred}`;

  output.appendChild(
    createInsightBar("earned", contribution, largest, texts.earns),
  );
  output.appendChild(createInsightBar("tied", capital, largest, texts.tiedUp));
  output.appendChild(summary);

  return output;
}

function createInsightInput(field, labelText, value, max) {
  const label = document.createElement("label");
  const input = document.createElement("input");

  input.setAttribute("type", "number");
  input.setAttribute("min", "0");
  input.setAttribute("max", max);
  input.setAttribute("data-field", field);
  input.value = value;

  label.appendChild(document.createTextNode(labelText));
  label.appendChild(input);

  return label;
}

function createInsightRow(entry) {
  const texts = TEXT[state.language];
  const row = document.createElement("li");
  const title = document.createElement("h3");
  const fields = document.createElement("div");
  const output = document.createElement("div");
  const buttons = document.createElement("div");
  const labButton = document.createElement("button");
  const button = document.createElement("button");

  row.className = "insight-row";
  row.setAttribute("data-insight-id", entry.id);
  title.textContent = findProduct(entry.id).title;
  output.className = "insight-output";

  labButton.setAttribute("type", "button");
  labButton.setAttribute("data-lab-id", entry.id);
  labButton.textContent = texts.labOpen;
  button.setAttribute("type", "button");
  button.setAttribute("data-remove-insight", entry.id);
  button.textContent = texts.removeItem;

  buttons.className = "insight-buttons";
  buttons.appendChild(labButton);
  buttons.appendChild(button);

  fields.appendChild(
    createInsightInput("costShare", texts.costShareLabel, entry.costShare, 100),
  );
  fields.appendChild(
    createInsightInput("sold", texts.soldLabel, entry.sold, 10000),
  );

  row.appendChild(title);
  row.appendChild(fields);
  row.appendChild(output);
  row.appendChild(buttons);

  return row;
}

function renderInsightVerdict(economics) {
  const texts = TEXT[state.language];
  const verdict = document.getElementById("insights-verdict");

  const ranked = economics
    .filter(function (item) {
      return item.efficiency !== null;
    })
    .sort(function (a, b) {
      return b.efficiency - a.efficiency;
    });

  if (ranked.length < 2) {
    verdict.textContent = "";
    return;
  }

  const best = ranked[0];
  const worst = ranked[ranked.length - 1];

  verdict.textContent =
    `${texts.bestUse}: ${best.title}. ` + `${texts.worstUse}: ${worst.title}.`;
}

// Shows how much of the tied-up money depends on one single category.
function renderInsightSpread(economics, totalCapital) {
  const texts = TEXT[state.language];
  const spread = document.getElementById("insights-spread");

  if (economics.length < 2 || totalCapital === 0) {
    spread.textContent = "";
    return;
  }

  const capitalByCategory = {};
  economics.forEach(function (item) {
    const earlier = capitalByCategory[item.category] ?? 0;
    capitalByCategory[item.category] = earlier + item.capital;
  });

  const [category, capital] = Object.entries(capitalByCategory).sort(
    function (a, b) {
      return b[1] - a[1];
    },
  )[0];
  const share = capital / totalCapital;

  spread.textContent =
    `${Math.round(share * 100)} % ${texts.spreadShare}: ${category}. ` +
    `${share > HIGH_SHARE ? texts.spreadHigh : texts.spreadLow}`;
}

// Updates the results only, so the input field keeps its focus.
function updateInsightResults() {
  const texts = TEXT[state.language];
  const economics = state.insights.map(getProductEconomics);
  const rows = document.querySelectorAll(".insight-row");

  const largest = Math.max(
    0,
    ...economics.map(function (item) {
      return Math.max(item.contribution, item.capital);
    }),
  );

  for (let i = 0; i < rows.length; i += 1) {
    const oldOutput = rows[i].getElementsByClassName("insight-output")[0];
    rows[i].replaceChild(createInsightOutput(economics[i], largest), oldOutput);
  }

  const earned = economics.reduce(function (total, item) {
    return total + item.contribution;
  }, 0);
  const capital = economics.reduce(function (total, item) {
    return total + item.capital;
  }, 0);
  const capitalCost = (capital * (state.capitalRate / 100)) / 12;

  document.getElementById("insights-total").textContent = formatPrice(earned);
  document.getElementById("insights-capital").textContent =
    `${texts.capitalTotal}: ${formatPrice(capital)}. ` +
    `${texts.capitalCost}: ${formatPrice(capitalCost)}.`;

  renderInsightVerdict(economics);
  renderInsightSpread(economics, capital);
  renderCashflow();
  renderLab();
}

// What the shop pays its suppliers for the products in an order.
function getOrderCost(order) {
  return order.items.reduce(function (total, item) {
    const product = findProduct(item.id);

    if (product === undefined) {
      return total;
    }

    const entry = findInsight(item.id);
    const costShare = entry ? entry.costShare : DEFAULT_COST_SHARE;

    return total + product.price * (costShare / 100) * item.quantity;
  }, 0);
}

// Counts months from year 0, so that two dates are easy to compare.
function getMonthNumber(date) {
  const [year, month] = date.split("-").map(Number);

  return year * 12 + month - 1;
}

function formatMonth(monthNumber) {
  const date = new Date(Math.floor(monthNumber / 12), monthNumber % 12, 1);
  const locale = state.language === "sv" ? "sv-SE" : "en-GB";

  return date.toLocaleDateString(locale, { month: "long", year: "numeric" });
}

// Adds up all orders, month by month, and keeps a running balance.
function getMonthlyBalances(orders) {
  const moves = [];

  orders.forEach(function (order) {
    const start = getMonthNumber(order.date);
    moves.push({ month: start, amount: -getOrderCost(order) });

    order.cashflows.forEach(function (cashflow) {
      moves.push({
        month: start + Math.round(cashflow.t * 12),
        amount: cashflow.amount,
      });
    });
  });

  const monthNumbers = moves.map(function (move) {
    return move.month;
  });
  const first = Math.min(...monthNumbers);
  const last = Math.max(...monthNumbers);
  const months = [];
  let balance = 0;

  for (let month = first; month <= last; month += 1) {
    let moneyIn = 0;
    let moneyOut = 0;

    moves.forEach(function (move) {
      if (move.month === month && move.amount > 0) {
        moneyIn += move.amount;
      } else if (move.month === month) {
        moneyOut -= move.amount;
      }
    });

    balance += moneyIn - moneyOut;
    months.push({ month, moneyIn, moneyOut, balance });
  }

  return months;
}

function getCashVerdict(months) {
  const texts = TEXT[state.language];
  const last = months[months.length - 1];
  let firstSafe = months[0].month;

  months.forEach(function (item) {
    if (item.balance < 0) {
      firstSafe = item.month + 1;
    }
  });

  if (last.balance < 0) {
    return texts.cashLoss;
  }
  if (firstSafe === months[0].month) {
    return texts.cashNeverShort;
  }
  return `${texts.cashShort} ${formatMonth(firstSafe)}.`;
}

function createCashRow(item, largest) {
  const row = document.createElement("tr");
  const name = document.createElement("th");
  const bar = document.createElement("div");
  const width = largest > 0 ? (Math.abs(item.balance) / largest) * 100 : 0;

  name.setAttribute("scope", "row");
  name.textContent = formatMonth(item.month);
  row.appendChild(name);

  [item.moneyIn, item.moneyOut, item.balance].forEach(function (amount) {
    const cell = document.createElement("td");
    cell.textContent = formatPrice(amount);
    row.appendChild(cell);
  });

  bar.className =
    item.balance < 0 ? "balance-bar balance-bar--negative" : "balance-bar";
  bar.style.width = `${width}%`;
  row.lastChild.appendChild(bar);

  return row;
}

function createOrderRow(order) {
  const texts = TEXT[state.language];
  const row = document.createElement("li");

  const total = order.cashflows.reduce(function (sum, cashflow) {
    return sum + cashflow.amount;
  }, 0);

  const names = order.items.map(function (item) {
    const product = findProduct(item.id);
    return `${product ? product.title : item.id} × ${item.quantity}`;
  });

  const terms =
    order.cashflows.length === 1
      ? texts.termsNow
      : `${order.cashflows.length} ${texts.payments}`;

  row.textContent = `${order.date}: ${names.join(", ")}. ${formatPrice(total)}, ${terms}`;

  return row;
}

function renderCashflow() {
  const orders = loadOrders();
  const rows = document.getElementById("cash-rows");
  const list = document.getElementById("orders-list");

  document.getElementById("cash-empty").hidden = orders.length > 0;
  document.getElementById("cash-results").hidden = orders.length === 0;
  rows.innerHTML = "";
  list.innerHTML = "";

  if (orders.length === 0) {
    return;
  }

  const months = getMonthlyBalances(orders);
  const largest = Math.max(
    ...months.map(function (item) {
      return Math.abs(item.balance);
    }),
  );

  document.getElementById("cash-verdict").textContent = getCashVerdict(months);

  months.forEach(function (item) {
    rows.appendChild(createCashRow(item, largest));
  });
  orders.forEach(function (order) {
    list.appendChild(createOrderRow(order));
  });
}

function handleClearOrders() {
  if (confirm(TEXT[state.language].ordersConfirm)) {
    localStorage.removeItem(ORDERS_KEY);
    renderCashflow();
  }
}

document
  .getElementById("clear-orders")
  .addEventListener("click", handleClearOrders);

// Investment Lab

// Month 0 is the purchase. After that, money comes in as the units are sold.
function createInvestmentCashflows(price, unitCost, lab) {
  const cashflows = [{ t: 0, amount: -unitCost * lab.units }];
  let left = lab.units;

  for (let month = 1; month <= lab.months && left > 0; month += 1) {
    const sold = Math.min(left, lab.sold);
    left -= sold;
    cashflows.push({ t: month / 12, amount: sold * price });
  }

  return cashflows;
}

// The first month when the money is back. A rate of 0 gives simple payback.
function getPayback(cashflows, rate) {
  let balance = 0;

  for (let i = 0; i < cashflows.length; i += 1) {
    balance += cashflows[i].amount / (1 + rate) ** cashflows[i].t;

    if (balance > -0.005) {
      return Math.round(cashflows[i].t * 12);
    }
  }

  return null;
}

function getLabDecision(npv, payback, paybackToday, limit) {
  if (npv < 0) {
    return {
      verdict: "labNo",
      reason: payback === null ? "labReasonLoss" : "labReasonLate",
    };
  }

  return {
    verdict: paybackToday > limit ? "labSlow" : "labYes",
    reason: "labReasonYes",
  };
}

function formatPercent(rate) {
  return `${Math.round(rate * 100)} %`;
}

function createLabRows(cashflows, halfSales, lab, unsold) {
  const texts = TEXT[state.language];
  const rate = RISK_RATES[lab.risk];
  const npv = getCashflowsToday(cashflows, rate);
  const payback = getPayback(cashflows, 0);
  const paybackToday = getPayback(cashflows, rate);
  const moneyBack = getCashflowsToday(cashflows.slice(1), 0);

  const rows = [
    `${texts.labInvest}: ${formatPrice(-cashflows[0].amount)}`,
    `${texts.labBack}: ${formatPrice(moneyBack)}`,
    `${texts.labUnsold}: ${unsold}`,
    `${texts.labPayback}: ${payback ?? texts.labNever}`,
    `${texts.labPaybackToday}: ${paybackToday ?? texts.labNever}`,
    `${texts.labNpv}: ${formatPrice(npv)}`,
    `${npv < 0 ? texts.labWorthLess : texts.labWorthMore}: ${formatPrice(Math.abs(npv))}`,
  ];

  [
    ["low", "riskLow"],
    ["medium", "riskMedium"],
    ["high", "riskHigh"],
  ].forEach(function ([risk, key]) {
    if (risk !== lab.risk) {
      const other = getCashflowsToday(cashflows, RISK_RATES[risk]);
      rows.push(`${texts.labNpvAt} "${texts[key]}": ${formatPrice(other)}`);
    }
  });

  rows.push(
    `${texts.labHalfSales}: ${formatPrice(getCashflowsToday(halfSales, rate))}`,
  );
  rows.push(
    `${texts.labRequired}: ${formatPercent(rate)} = ` +
      `${formatPercent(SAFE_RATE)} ${texts.labSafe} + ` +
      `${formatPercent(rate - SAFE_RATE)} ${texts.labPremium}`,
  );

  return rows;
}

function renderLab() {
  const texts = TEXT[state.language];
  const lab = state.lab;
  const entry = lab === null ? undefined : findInsight(lab.id);
  const isOpen = entry !== undefined;

  document.getElementById("lab").hidden = !isOpen;
  document.getElementById("lab-empty").hidden = isOpen;

  if (!isOpen) {
    return;
  }

  const product = findProduct(lab.id);
  const result = document.getElementById("lab-result");
  const verdict = document.getElementById("lab-verdict");
  const reason = document.getElementById("lab-reason");
  const list = document.getElementById("lab-rows");

  document.getElementById("lab-subject").textContent = product.title;
  list.innerHTML = "";

  const isValid = [lab.units, lab.sold, lab.months, lab.limit].every(
    function (value) {
      return Number.isInteger(value) && value >= 1;
    },
  );

  if (!isValid) {
    result.className = "lab-result--no";
    verdict.textContent = "";
    reason.textContent = texts.labInvalid;
    return;
  }

  const unitCost = product.price * (entry.costShare / 100);
  const cashflows = createInvestmentCashflows(product.price, unitCost, lab);
  const rate = RISK_RATES[lab.risk];
  const unsold = Math.max(0, lab.units - lab.sold * lab.months);

  const decision = getLabDecision(
    getCashflowsToday(cashflows, rate),
    getPayback(cashflows, 0),
    getPayback(cashflows, rate),
    lab.limit,
  );

  result.className = decision.verdict === "labNo" ? "lab-result--no" : "";
  verdict.textContent = texts[decision.verdict];
  reason.textContent = texts[decision.reason];

  const halfSales = createInvestmentCashflows(product.price, unitCost, {
    ...lab,
    sold: lab.sold / 2,
  });

  createLabRows(cashflows, halfSales, lab, unsold).forEach(function (text) {
    const row = document.createElement("li");
    row.textContent = text;
    list.appendChild(row);
  });
}

function openLab(productId) {
  state.lab = {
    ...DEFAULT_LAB,
    id: productId,
    sold: findInsight(productId).sold,
  };

  document.getElementById("lab-units").value = state.lab.units;
  document.getElementById("lab-sold").value = state.lab.sold;
  document.getElementById("lab-months").value = state.lab.months;
  document.getElementById("lab-limit").value = state.lab.limit;
  document.querySelector(`#lab-risk [value="${state.lab.risk}"]`).checked =
    true;

  renderLab();
  document.getElementById("lab").scrollIntoView();
}

function handleLabInput() {
  state.lab.units = Number(document.getElementById("lab-units").value);
  state.lab.sold = Number(document.getElementById("lab-sold").value);
  state.lab.months = Number(document.getElementById("lab-months").value);
  state.lab.limit = Number(document.getElementById("lab-limit").value);
  state.lab.risk = document.querySelector("#lab-risk input:checked").value;
  renderLab();
}

document.getElementById("lab-inputs").addEventListener("input", handleLabInput);

function renderInsights() {
  const list = document.getElementById("insights-list");
  const isEmpty = state.insights.length === 0;
  list.innerHTML = "";

  state.insights.forEach(function (entry) {
    list.appendChild(createInsightRow(entry));
  });

  document.getElementById("insights-empty").hidden = !isEmpty;
  document.getElementById("example-button").hidden = !isEmpty;
  updateInsightResults();
}

// Shows the shop or Insights, depending on the link in the address bar.
function renderView() {
  const isInsights = window.location.hash === "#insights";

  document.getElementById("shop-view").hidden = isInsights;
  document.getElementById("insights").hidden = !isInsights;
}

function setInsights(insights) {
  state.insights = insights;
  saveInsights();
  renderProducts();
  renderInsights();
}

function removeInsight(productId) {
  setInsights(
    state.insights.filter(function (entry) {
      return entry.id !== productId;
    }),
  );
}

function handleCompareChange(event) {
  const id = Number(event.target.getAttribute("data-compare-id"));

  if (event.target.checked) {
    state.insights.push({
      id: id,
      costShare: DEFAULT_COST_SHARE,
      sold: DEFAULT_SOLD,
    });
  } else {
    state.insights = state.insights.filter(function (entry) {
      return entry.id !== id;
    });
  }

  const texts = TEXT[state.language];
  event.target.setAttribute(
    "title",
    event.target.checked ? texts.compareSelected : texts.compareNotSelected,
  );
  saveInsights();
  renderInsights();
}

function handleInsightInput(event) {
  const field = event.target.getAttribute("data-field");
  const row = event.target.closest(".insight-row");
  const entry = findInsight(Number(row.getAttribute("data-insight-id")));

  entry[field] = Number(event.target.value);
  saveInsights();
  updateInsightResults();
}

function handleInsightClick(event) {
  const removeId = event.target.getAttribute("data-remove-insight");
  const labId = event.target.getAttribute("data-lab-id");

  if (removeId !== null) {
    removeInsight(Number(removeId));
  } else if (labId !== null) {
    openLab(Number(labId));
  }
}

function handleExampleClick() {
  setInsights(
    INSIGHTS_EXAMPLE.map(function (entry) {
      return { ...entry };
    }),
  );
}

function handleCapitalRateInput(event) {
  state.capitalRate = Number(event.target.value);
  updateInsightResults();
}

document
  .getElementById("product-list")
  .addEventListener("change", handleCompareChange);

document
  .getElementById("insights-list")
  .addEventListener("input", handleInsightInput);

document
  .getElementById("insights-list")
  .addEventListener("click", handleInsightClick);

document
  .getElementById("example-button")
  .addEventListener("click", handleExampleClick);

document
  .getElementById("capital-rate")
  .addEventListener("input", handleCapitalRateInput);

window.addEventListener("hashchange", renderView);
renderView();

function handleCategoryChange(event) {
  state.selectedCategory = event.target.value;
  renderProducts();
}

document
  .getElementById("category-filter")
  .addEventListener("change", handleCategoryChange);

function handleSortChange(event) {
  state.sortBy = event.target.value;
  renderProducts();
}

document
  .getElementById("sort-select")
  .addEventListener("change", handleSortChange);

document
  .getElementById("product-list")
  .addEventListener("click", handleProductClick);

document.getElementById("cart-list").addEventListener("click", handleCartClick);

document.getElementById("order-button").addEventListener("click", handleOrder);

document.getElementById("retry-button").addEventListener("click", loadProducts);

window.onload = loadProducts;