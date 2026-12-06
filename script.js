
"use strict";

// СПОГАДИ ТРЬОХ БУДИНОЧКІВ

const memories = [
  {
    title: "Наш початок",
    text: "25 травня 2025 року. День, з якого почалася наша історія.",
    quote: "Найгарніші історії починаються несподівано.",
    symbol: "♡"
  },
  {
    title: "Наші спогади",
    text: "Моменти, які хочеться зберігати якомога довше.",
    quote: "Деякі миті назавжди залишаються в серці.",
    symbol: "✿"
  },
  {
    title: "Наше майбутнє",
    text: "Попереду ще багато прекрасних сторінок.",
    quote: "Нехай попереду буде багато світлих моментів.",
    symbol: "✧"
  }
];

// ЕЛЕМЕНТИ СТОРІНКИ

const houseButtons = document.querySelectorAll(".house");
const houseOverlay = document.getElementById("houseOverlay");
const memoryOverlay = document.getElementById("memoryOverlay");

const houseTitle = document.getElementById("houseTitle");
const houseText = document.getElementById("houseText");
const houseQuote = document.getElementById("houseQuote");
const housePhoto = document.getElementById("housePhoto");

const memoryTitle = document.getElementById("memoryTitle");
const memoryText = document.getElementById("memoryText");
const memorySymbol = document.getElementById("memorySymbol");

let openingTimer = null;

// СТВОРЕННЯ ЗІРОК

const stars = document.getElementById("stars");

if (stars) {
  for (let i = 0; i < 45; i++) {
    const star = document.createElement("span");

    star.style.position = "absolute";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 65 + "%";
    star.style.width = (Math.random() * 2 + 1) + "px";
    star.style.height = star.style.width;
    star.style.borderRadius = "50%";
    star.style.background = "#fff3d2";
    star.style.boxShadow = "0 0 7px #fff3d2";
    star.style.opacity = Math.random() * 0.7 + 0.2;
    star.style.animation =
      "starsGlow " + (2 + Math.random() * 4) + "s infinite alternate";

    stars.appendChild(star);
  }
}

// СТВОРЕННЯ СВІТЛЯЧКІВ

const fireflies = document.getElementById("fireflies");

if (fireflies) {
  for (let i = 0; i < 22; i++) {
    const fly = document.createElement("span");

    fly.className = "firefly";
    fly.style.left = Math.random() * 95 + "%";
    fly.style.top = (35 + Math.random() * 60) + "%";
    fly.style.animationDelay = Math.random() * 5 + "s";
    fly.style.animationDuration = (3 + Math.random() * 5) + "s";

    fireflies.appendChild(fly);
  }
}

// ВІДКРИТТЯ БУДИНОЧКА

function openHouse(index) {
  const selectedMemory = memories[index];
  const selectedHouse = houseButtons[index];

  if (!selectedMemory || !selectedHouse) return;

  clearTimeout(openingTimer);
  openingTimer = null;

  houseOverlay.classList.remove("show");
  memoryOverlay.classList.remove("show");

  houseButtons.forEach(house => {
    house.classList.remove("open");
  });

  houseTitle.textContent = selectedMemory.title;
  houseText.textContent = selectedMemory.text;
  houseQuote.textContent = selectedMemory.quote;

  // КРАСИВИЙ СИМВОЛ ЗАМІСТЬ ФОТОГРАФІЇ

  housePhoto.innerHTML = "";

  const symbol = document.createElement("span");
  symbol.textContent = selectedMemory.symbol;

  const caption = document.createElement("small");
  caption.textContent = "OUR SPECIAL MOMENT";

  housePhoto.appendChild(symbol);
  housePhoto.appendChild(caption);

  selectedHouse.classList.add("open");

  openingTimer = setTimeout(() => {
    houseOverlay.classList.add("show");
    openingTimer = null;
  }, 800);
}

// ЗАКРИТТЯ БУДИНОЧКА

function closeHouse() {
  clearTimeout(openingTimer);
  openingTimer = null;

  houseOverlay.classList.remove("show");

  houseButtons.forEach(house => {
    house.classList.remove("open");
  });
}

// НАТИСКАННЯ НА БУДИНОЧКИ

houseButtons.forEach((house, index) => {
  house.addEventListener("click", () => {
    openHouse(index);
  });
});

// КНОПКА ЗАКРИТТЯ БУДИНОЧКА

document.getElementById("closeHouse").addEventListener("click", closeHouse);

// КВІТИ ТА ЛАВКА

document.querySelectorAll("[data-title]").forEach(element => {
  element.addEventListener("click", () => {
    memoryTitle.textContent = element.dataset.title;
    memoryText.textContent = element.dataset.message;
    memorySymbol.textContent = "✧";

    memoryOverlay.classList.add("show");
  });
});

// ЗАКРИТТЯ ЗВИЧАЙНОГО СПОГАДУ

document.getElementById("closeMemory").addEventListener("click", () => {
  memoryOverlay.classList.remove("show");
});

// ЛІХТАРІ

document.querySelectorAll(".garden-lamp").forEach(lamp => {
  lamp.addEventListener("click", () => {
    lamp.classList.toggle("off");
  });
});

// ЗАКРИТТЯ ПРИ НАТИСКАННІ ПОЗА КАРТКОЮ

houseOverlay.addEventListener("click", event => {
  if (event.target === houseOverlay) {
    closeHouse();
  }
});

memoryOverlay.addEventListener("click", event => {
  if (event.target === memoryOverlay) {
    memoryOverlay.classList.remove("show");
  }
});

// ТАЄМНИЙ ЛИСТ

const secretLetterTrigger =
  document.getElementById("secretLetterTrigger");

const secretLetterOverlay =
  document.getElementById("secretLetterOverlay");

const closeSecretLetter =
  document.getElementById("closeSecretLetter");

secretLetterTrigger.addEventListener("click", () => {
  secretLetterOverlay.classList.add("show");
});

closeSecretLetter.addEventListener("click", () => {
  secretLetterOverlay.classList.remove("show");
});

secretLetterOverlay.addEventListener("click", event => {
  if (event.target === secretLetterOverlay) {
    secretLetterOverlay.classList.remove("show");
  }
});

// ЗАКРИТТЯ КЛАВІШЕЮ ESCAPE

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeHouse();
    memoryOverlay.classList.remove("show");
    secretLetterOverlay.classList.remove("show");
  }
});
