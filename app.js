"use strict";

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
    cartEmpty: "Your cart is empty.",
    totalLabel: "Total",
    orderButton: "Place order",
    footerText: "School project. No real payments are made.",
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
    cartEmpty: "Din varukorg är tom.",
    totalLabel: "Totalt",
    orderButton: "Beställ",
    footerText: "Skolprojekt. Inga riktiga betalningar görs.",
  },
};

const state = {
  language: "en",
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