"use strict";
const API_URL = "https://dummyjson.com/products";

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
  },
};

const state = {
  language: "en",
  products: [],
  statusKey: "",
};

function applyLanguage() {
  const texts = TEXT[state.language];
  const elements = document.querySelectorAll("[data-i18n]");

  for (let i = 0; i < elements.length; i += 1) {
    const key = elements[i].getAttribute("data-i18n");
    elements[i].textContent = texts[key];

    renderProducts();
    renderStatus();
  }

  document.documentElement.lang = state.language;
  document.getElementById("lang-button").textContent = texts.langButton;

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

  if (state.statusKey === "") {
    message.textContent = "";
  } else {
    message.textContent = TEXT[state.language][state.statusKey];
  }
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
  return data.products;
}

async function loadProducts() {
  setStatus("loading");

  try {
    state.products = await fetchProducts();
    setStatus("");
    renderProducts();
  } catch (error) {
    console.error(error);
    setStatus("loadError");
  }
}

function formatPrice(amount) {
  return `${amount.toFixed(2)} USD`;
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
  card.appendChild(category);
  card.appendChild(price);
  card.appendChild(button);
  item.appendChild(card);

  return item;
}

function renderProducts() {
  const list = document.getElementById("product-list");
  list.innerHTML = "";

  state.products.forEach(function (product) {
    list.appendChild(createProductCard(product));
  });
}

window.onload = loadProducts;