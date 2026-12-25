
/* ==========================================
   A SEASON WRAPPED IN WONDER
   CHARMAINE & BEYO
========================================== */


/* ==========================================
   01. ELEMENTS & SETTINGS
========================================== */

const bgMusic = document.getElementById("bgMusic");
const giftSound = document.getElementById("giftSound");
const flipSound = document.getElementById("flipSound");

const envelope = document.getElementById("envelope");
const waxSeal = document.getElementById("waxSeal");
const readLetterButton = document.getElementById("readLetterButton");
const musicToggle = document.getElementById("musicToggle");

let musicStarted = false;
let giftOpened = false;
let letterOpened = false;


/* ==========================================
   02. PERSONALIZED GREETING
========================================== */

const params = new URLSearchParams(window.location.search);
const recipientName = params.get("to");

if (recipientName) {
  const safeName = recipientName.trim().slice(0, 50);

  if (safeName) {
    document.getElementById("recipient").textContent = safeName;

    document.querySelectorAll(".recipient-name").forEach(element => {
      element.textContent = safeName;
    });
  }
}


/* ==========================================
   03. BACKGROUND MUSIC
========================================== */

function startMusic() {
  if (!bgMusic || musicStarted) return;

  bgMusic.volume = 0.35;

  bgMusic.play()
    .then(() => {
      musicStarted = true;
      musicToggle.textContent = "♫";
      musicToggle.setAttribute("aria-label", "Pause Christmas music");
    })
    .catch(() => {
      musicToggle.textContent = "♪";
    });
}

function toggleMusic() {
  if (!bgMusic) return;

  if (bgMusic.paused) {
    bgMusic.volume = 0.35;

    bgMusic.play()
      .then(() => {
        musicStarted = true;
        musicToggle.textContent = "♫";
        musicToggle.setAttribute("aria-label", "Pause Christmas music");
      })
      .catch(() => {
        musicToggle.textContent = "♪";
      });

  } else {
    bgMusic.pause();
    musicToggle.textContent = "♪";
    musicToggle.setAttribute("aria-label", "Play Christmas music");
  }
}


/* ==========================================
   04. SOUND EFFECTS
========================================== */

function playSound(audio) {
  if (!audio) return;

  audio.pause();
  audio.currentTime = 0;

  audio.play().catch(() => {
    // Sound may be blocked by browser settings.
  });
}


/* ==========================================
   05. ENVELOPE OPENING ANIMATION
========================================== */

function openLetter() {
  if (letterOpened) return;

  letterOpened = true;

  startMusic();

  // Press the wax seal.
  waxSeal.classList.add("seal-pressed");

  // Open the envelope after the seal reaction.
  setTimeout(() => {
    envelope.classList.add("opened");
    playSound(flipSound);
  }, 350);

  // Reveal the next button once the letter emerges.
  setTimeout(() => {
    readLetterButton.hidden = false;
    readLetterButton.classList.add("letter-button-visible");
  }, 1900);
}


/* ==========================================
   06. PAGE NAVIGATION
========================================== */

function nextPage(pageNumber) {
  const currentPage = document.querySelector(".page.active");
  const next = document.getElementById("page" + pageNumber);

  if (!next || currentPage === next) return;

  playSound(flipSound);

  currentPage.classList.remove("active");
  next.classList.add("active");

  document.querySelectorAll(".page-dot").forEach(dot => {
    dot.classList.toggle(
      "active-dot",
      Number(dot.dataset.page) === pageNumber
    );
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


/* Navigation dots */

document.querySelectorAll(".page-dot").forEach(dot => {
  dot.addEventListener("click", () => {
    nextPage(Number(dot.dataset.page));
  });
});


/* ==========================================
   07. GIFT BOX
========================================== */

function openGift() {
  if (giftOpened) return;

  giftOpened = true;

  const gift = document.getElementById("christmasGift");
  const videoArea = document.getElementById("giftVideo");

  playSound(giftSound);

  gift.classList.add("gift-opening");

  setTimeout(() => {
    gift.hidden = true;
    videoArea.hidden = false;
  }, 650);

  // Intentionally do not autoplay the video.
}


/* ==========================================
   08. CHRISTMAS MEMORY HALL
========================================== */

function uploadMemory() {
  const fileInput = document.getElementById("photoUpload");
  const nameInput = document.getElementById("photoName");

  const file = fileInput.files[0];
  const name = nameInput.value.trim() || "A Christmas Friend";

  if (!file) {
    alert("Please choose a Christmas photograph first! ♡");
    return;
  }

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (!allowedTypes.includes(file.type)) {
    alert("Please upload a JPG, PNG or WEBP photograph.");
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Please keep your photograph under 5 MB.");
    return;
  }

  const reader = new FileReader();

  reader.onload = function(event) {
    const board = document.getElementById("memoryBoard");

    const emptyMessage = board.querySelector(".memory-empty");

    if (emptyMessage) {
      emptyMessage.remove();
    }

    const memory = document.createElement("div");
    memory.className = "memory-item";

    const image = document.createElement("img");
    image.src = event.target.result;
    image.alt = "Christmas memory shared by " + name;

    const caption = document.createElement("p");
    caption.textContent = name;

    memory.appendChild(image);
    memory.appendChild(caption);

    board.appendChild(memory);

    fileInput.value = "";
    nameInput.value = "";

    alert("Your little Christmas memory has been pinned! ♡");
  };

  reader.onerror = function() {
    alert("Something went wrong. Please try again.");
  };

  reader.readAsDataURL(file);
}


/* ==========================================
   09. CHRISTMAS WISH TREE
========================================== */

let wishes = [];

try {
  const savedWishes = localStorage.getItem("christmasWishes");

  if (savedWishes) {
    const parsed = JSON.parse(savedWishes);

    if (Array.isArray(parsed)) {
      wishes = parsed.filter(item =>
        item &&
        typeof item.name === "string" &&
        typeof item.message === "string"
      );
    }
  }
} catch (error) {
  console.warn("Could not load saved wishes.");
}


function saveWishes() {
  try {
    localStorage.setItem(
      "christmasWishes",
      JSON.stringify(wishes)
    );
  } catch (error) {
    console.warn("Could not save wishes.");
    alert("Your browser could not save this wish.");
  }
}


function renderWishes() {
  const board = document.getElementById("ornamentBoard");
  const counter = document.getElementById("wishCount");

  board.innerHTML = "";

  const positions = [
    [43, 5],
    [20, 18],
    [67, 18],
    [35, 35],
    [55, 37],
    [10, 53],
    [76, 53],
    [27, 69],
    [59, 71],
    [44, 85]
  ];

  wishes.forEach((wish, index) => {
    const ornament = document.createElement("button");

    ornament.className = "ornament";
    ornament.type = "button";

    ornament.textContent = wish.name.slice(0, 7);
    ornament.title = "A little wish from " + wish.name;

    const position = positions[index % positions.length];

    ornament.style.left = position[0] + "%";
    ornament.style.top = position[1] + "%";

    ornament.addEventListener("click", () => {
      showWish(index);
    });

    board.appendChild(ornament);
  });

  if (wishes.length === 0) {
    counter.textContent =
      "Our tree is waiting for its first little wish ♡";
  } else {
    counter.textContent =
      wishes.length +
      (wishes.length === 1
        ? " little wish is hanging on our tree ♡"
        : " little wishes are hanging on our tree ♡");
  }
}


function submitWish() {
  const nameInput = document.getElementById("wishName");
  const wishInput = document.getElementById("wish");

  const name = nameInput.value.trim();
  const message = wishInput.value.trim();

  if (!name || !message) {
    alert("Please fill in your name and your little wish. ♡");
    return;
  }

  wishes.push({
    name: name.slice(0, 30),
    message: message.slice(0, 250)
  });

  saveWishes();
  renderWishes();

  nameInput.value = "";
  wishInput.value = "";

  alert("Your little wish is now hanging on our tree! ✨");
}


function showWish(index) {
  const wish = wishes[index];

  if (!wish) return;

  document.getElementById("popupName").textContent = wish.name;
  document.getElementById("popupMessage").textContent = wish.message;

  document.getElementById("wishPopup").hidden = false;
}


function closeWish() {
  document.getElementById("wishPopup").hidden = true;
}


/* ==========================================
   10. CHRISTMAS LIGHTS
========================================== */

function createChristmasLights() {
  const header = document.querySelector(".site-header");

  if (!header) return;

  if (header.querySelector(".christmas-lights")) return;

  const wire = document.createElement("div");
  wire.className = "christmas-lights";
  wire.setAttribute("aria-hidden", "true");

  const colors = [
    "#ffdc91",
    "#d94c59",
    "#8bc9a1",
    "#f6f0d0",
    "#d8a8bb"
  ];

  for (let i = 0; i < 18; i++) {
    const bulb = document.createElement("span");

    bulb.className = "christmas-bulb";
    bulb.style.setProperty(
      "--bulb-color",
      colors[i % colors.length]
    );

    bulb.style.animationDelay = (i * 0.16) + "s";

    wire.appendChild(bulb);
  }

  header.appendChild(wire);
}


/* ==========================================
   11. SNOWFALL
========================================== */

function createSnowfall() {
  const snowfall = document.getElementById("snowfall");

  if (!snowfall) return;

  const symbols = ["❄", "✧", "·", "❅"];

  for (let i = 0; i < 45; i++) {
    const flake = document.createElement("span");

    flake.className = "snowflake";

    flake.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    flake.style.left = Math.random() * 100 + "%";

    flake.style.animationDuration =
      (8 + Math.random() * 12) + "s";

    flake.style.animationDelay =
      (-Math.random() * 15) + "s";

    flake.style.fontSize =
      (8 + Math.random() * 12) + "px";

    snowfall.appendChild(flake);
  }
}


/* ==========================================
   12. INITIALIZE
========================================== */

createSnowfall();
createChristmasLights();
renderWishes();

console.log("The Crawfords' Christmas website is ready! ♡");
