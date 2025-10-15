const quotes = [
  {
    text: "if you want to know what a man's like, take a good look at how he treats his inferiors, not his equals.",
    author: "J.K. Rowling, Harry Potter and the Goblet of Fire",
  },
  {
    text: "Don't walk in front of me… I may not follow",
    author: "Albert Camus",
  },
  {
    text: "If you tell the truth, you don't have to remember anything.",
    author: "Mark Twain",
  },
  {
    text: "To live is the rarest thing in the world. Most people exist, that is all.",
    author: "Oscar Wilde",
  },
  {
    text: "A friend is someone who knows all about you and still loves you",
    author: "Elbert Hubbard",
  },
];

function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

function displayQuote() {
  const quoteObj = getRandomQuote();
  const quoteDisplay = document.getElementById("quoteDisplay");
  quoteDisplay.innerHTML = `"${quoteObj.text}"<br><br> <br> — <strong>${quoteObj.author}</strong>`;
}

document.getElementById("newQuoteBtn").addEventListener("click", displayQuote);
