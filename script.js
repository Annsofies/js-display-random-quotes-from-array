"use strict";

// quotes - arrays
const quotes = [
  {
    author: "Walt Disney",
    quote: "If you can dream it, you can do it.",
  },

  {
    author: "Ibbo",
    quote: "Real eyes, realise, real lies.",
  },

  {
    author: "Nelson Mandela",
    quote: "It always seems impossible until it's done.",
  },

  {
    author: "William Shakespeare",
    quote: "To be or not to be, that is the question.",
  },

  {
    author: "Murat",
    quote: "Ka man sige.",
  },
];

// hvis ingen quote skal der komme "No quotes available" op
function getRandomQuote() {
  if (quotes.length === 0) {
    const errorMsg = "No quotes available";
    document.getElementById("quotes").innerHTML = `<p>${errorMsg}<p/>`;
  }

  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

// sleve teksten
function displayRandomQuote() {
  const randomQuote = getRandomQuote();
  let quoteDetails = "";
  quoteDetails += `
    <p>${randomQuote.quote}</p>
    <h4>${randomQuote.author}</h4>
  `;

  document.getElementById("quotes").innerHTML = quoteDetails;
}

const displayQuoteBtn = document.getElementById("quote");

// gør man kan klikke på det
document
  .getElementById("displayQuoteBtn")
  .addEventListener("click", displayRandomQuote);
