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
const TOP_RATING = 4.5;
const LOANS = [
  {
    key: "loanAuto",
    categories: ["vehicle", "motorcycle"],
    rate: 0.069,
    years: 6,
  },
  {
    key: "loanHome",
    categories: ["furniture", "home-decoration", "kitchen-accessories"],
    rate: 0.045,
    years: 30,
  },
  {
    key: "loanStudy",
    categories: ["laptops", "tablets", "smartphones", "mobile-accessories"],
    rate: 0.038,
    years: 12,
  },
];

const BUSINESS_LOAN = { key: "loanBusiness", rate: 0.072, years: 10 };
const LOAN_MIN_AMOUNT = 1000;

const TEXT = {
  en: {
    navProducts: "Products",
    navCart: "Cart",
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
  },
  sv: {
    navProducts: "Produkter",
    navCart: "Varukorg",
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
  },
};

const state = {
  language: "en",
  products: [],
  cart: [],
  buyer: "private",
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

document.getElementById("lang-button").addEventListener("click", toggleLanguage);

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
    renderProducts();
    loadCart();
    renderCart();
  } catch (error) {
    console.error(error);
    setStatus("loadError");
  }
}

function formatPrice(amount) {
  return `${amount.toFixed(2)} USD`;
}

function findLoan(category) {
  if (state.buyer === "company") {
    return BUSINESS_LOAN;
  }

  return LOANS.find(function (loan) {
    return loan.categories.includes(category);
  });
}

function getMonthlyPayment(amount, rate, years) {
  const monthlyRate = rate / 12;
  const months = years * 12;

  return (amount * monthlyRate) / (1 - (1 + monthlyRate) ** -months);
}

function getTotalInterest(amount, rate, years) {
  return getMonthlyPayment(amount, rate, years) * years * 12 - amount;
}

function createLoanEstimate(category, amount) {
  const texts = TEXT[state.language];
  const loan = findLoan(category);
  const monthly = getMonthlyPayment(amount, loan.rate, loan.years);
  const interest = getTotalInterest(amount, loan.rate, loan.years);

  const estimate = document.createElement("p");
  estimate.className = "loan-estimate";
  estimate.textContent =
    `${texts[loan.key]}, ${loan.years} ${texts.years}: ` +
    `${formatPrice(monthly)} ${texts.perMonth}. ` +
    `${texts.totalInterest}: ${formatPrice(interest)}`;

  return estimate;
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
    badge.textContent =
      `${TEXT[state.language].topRated}: ${product.rating} / 5`;
    card.insertBefore(badge, title);
  }

  card.appendChild(category);
  card.appendChild(price);

  if (product.price >= LOAN_MIN_AMOUNT) {
    card.appendChild(createLoanEstimate(product.category, product.price));
  }

  card.appendChild(button);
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

  info.textContent =
    `${product.title} × ${item.quantity}: ${formatPrice(amount)}`;

  row.appendChild(info);
  row.appendChild(createCartButton("decrease", "−", texts.decrease, item.id));
  row.appendChild(createCartButton("increase", "+", texts.increase, item.id));
  row.appendChild(
    createCartButton("remove", texts.removeItem, texts.removeItem, item.id),
  );

  if (amount >= LOAN_MIN_AMOUNT) {
    row.appendChild(createLoanEstimate(product.category, amount));
  }

  return row;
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

  return `${texts.orderConfirmed}\n\n${rows}\n${texts.totalLabel}: ${total}`;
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
    cashflows: [{ t: 0, amount: total }],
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

function handleBuyerChange(event) {
  state.buyer = event.target.value;
  renderProducts();
  renderCart();
}

document
  .getElementById("buyer-type")
  .addEventListener("change", handleBuyerChange);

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

document
  .getElementById("cart-list")
  .addEventListener("click", handleCartClick);

document.getElementById("order-button").addEventListener("click", handleOrder);

document.getElementById("retry-button").addEventListener("click", loadProducts);

window.onload = loadProducts;