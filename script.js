
/* =========================================
   THE CRAWFORDS — A CHRISTMAS TO REMEMBER
   Complete JavaScript
========================================= */

/* ELEMENTS */

const envelope = document.getElementById("envelope");
const waxSeal = document.getElementById("waxSeal");
const envelopeHint = document.getElementById("envelopeHint");
const readLetterButton = document.getElementById("readLetterButton");

const backgroundMusic = document.getElementById("backgroundMusic");
const giftSound = document.getElementById("giftSound");
const flipSound = document.getElementById("flipSound");
const musicToggle = document.getElementById("musicToggle");

const christmasGift = document.getElementById("christmasGift");
const giftVideo = document.getElementById("giftVideo");

const memoryBoard = document.getElementById("memoryBoard");
const photoUpload = document.getElementById("photoUpload");
const photoName = document.getElementById("photoName");

const ornamentBoard = document.getElementById("ornamentBoard");
const wishName = document.getElementById("wishName");
const wishInput = document.getElementById("wish");
const wishCount = document.getElementById("wishCount");

const wishPopup = document.getElementById("wishPopup");
const popupName = document.getElementById("popupName");
const popupMessage = document.getElementById("popupMessage");

let currentPage = 1;
let musicPlaying = false;
let envelopeOpened = false;
let giftOpened = false;


/* =========================================
   MUSIC
========================================= */

function toggleMusic() {
  if (!backgroundMusic) return;

  if (musicPlaying) {
    backgroundMusic.pause();
    musicPlaying = false;
    updateMusicButton();
    return;
  }

  backgroundMusic.volume = 0.35;

  backgroundMusic.play()
    .then(() => {
      musicPlaying = true;
      updateMusicButton();
    })
    .catch(error => {
      console.log("Music playback error:", error);
    });
}

function updateMusicButton() {
  if (!musicToggle) return;

  musicToggle.innerHTML = musicPlaying
    ? "♫ <span>Music on</span>"
    : "♫ <span>Music off</span>";
}

function startBackgroundMusic() {
  if (!backgroundMusic || musicPlaying) return;

  backgroundMusic.volume = 0.35;

  backgroundMusic.play()
    .then(() => {
      musicPlaying = true;
      updateMusicButton();
    })
    .catch(error => {
      console.log("Background music could not start:", error);
    });
}

function playSound(audioElement) {
  if (!audioElement) return;

  audioElement.currentTime = 0;

  audioElement.play().catch(error => {
    console.log("Sound effect unavailable:", error);
  });
}


/* =========================================
   PAGE 1 — CHRISTMAS POST OFFICE
========================================= */

function openLetter() {
  if (envelopeOpened || !envelope) return;

  envelopeOpened = true;

  // Music starts from the visitor's wax-seal click.
  startBackgroundMusic();

  // Envelope opening sound.
  playSound(flipSound);

  // Wax seal disappears.
  envelope.classList.add("seal-pressed");

  if (envelopeHint) {
    envelopeHint.textContent =
      "unsealing a little christmas magic...";
  }

  // Open envelope flap.
  setTimeout(() => {
    envelope.classList.add("opened");
  }, 450);

  // Reveal the letter button.
  setTimeout(() => {
    if (envelopeHint) {
      envelopeHint.textContent =
        "a little letter, just for you ♡";
    }

    if (readLetterButton) {
      readLetterButton.hidden = false;
    }
  }, 1800);
}


/* =========================================
   PAGE NAVIGATION
========================================= */

function nextPage(pageNumber) {
  const targetPage = document.getElementById(
    `page${pageNumber}`
  );

  if (!targetPage) return;

  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  targetPage.classList.add("active");

  currentPage = pageNumber;

  updateNavigation();

  if (pageNumber !== 1) {
    playSound(flipSound);
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function updateNavigation() {
  document.querySelectorAll(".nav-dot").forEach(dot => {
    const pageNumber = Number(dot.dataset.page);

    dot.classList.toggle(
      "active",
      pageNumber === currentPage
    );
  });
}

function initializeNavigation() {
  document.querySelectorAll(".nav-dot").forEach(dot => {
    dot.addEventListener("click", () => {
      const pageNumber = Number(dot.dataset.page);
      nextPage(pageNumber);
    });
  });

  updateNavigation();
}


/* =========================================
   PAGE 3 — LITTLE GIFT SHOP
========================================= */

function openGift() {
  if (giftOpened || !christmasGift) return;

  giftOpened = true;

  playSound(giftSound);

  christmasGift.classList.add("gift-opening");

  setTimeout(() => {
    christmasGift.hidden = true;

    const giftHint = document.getElementById("giftHint");

    if (giftHint) {
      giftHint.hidden = true;
    }

    if (giftVideo) {
      giftVideo.hidden = false;

      // Do not autoplay the video.
      const video = giftVideo.querySelector("video");

      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    }
  }, 900);
}


/* =========================================
   PAGE 4 — CHRISTMAS MEMORY HALL
   Local browser storage
========================================= */

function getMemories() {
  try {
    return JSON.parse(
      localStorage.getItem("crawfordChristmasMemories")
    ) || [];
  } catch (error) {
    return [];
  }
}

function saveMemories(memories) {
  try {
    localStorage.setItem(
      "crawfordChristmasMemories",
      JSON.stringify(memories)
    );

    return true;
  } catch (error) {
    alert(
      "Your memory could not be saved. The browser storage may be full."
    );

    return false;
  }
}

function renderMemories() {
  if (!memoryBoard) return;

  memoryBoard.innerHTML = "";

  const memories = getMemories();

  memories.forEach(memory => {
    const card = document.createElement("div");
    card.className = "memory-card";

    const image = document.createElement("img");
    image.src = memory.image;
    image.alt = memory.name || "Christmas memory";

    const caption = document.createElement("p");
    caption.textContent = memory.name || "A Christmas memory ♡";

    card.appendChild(image);
    card.appendChild(caption);

    memoryBoard.appendChild(card);
  });
}

function uploadMemory() {
  if (!photoUpload || !photoUpload.files.length) {
    alert("Please choose a Christmas photo first!");
    return;
  }

  const file = photoUpload.files[0];

  if (!file.type.startsWith("image/")) {
    alert("Please upload an image file.");
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    alert("Please choose a photo smaller than 2 MB.");
    return;
  }

  const reader = new FileReader();

  reader.onload = event => {
    const memories = getMemories();

    memories.push({
      name: photoName?.value.trim() || "A Christmas memory ♡",
      image: event.target.result,
      date: new Date().toISOString()
    });

    if (saveMemories(memories)) {
      renderMemories();

      photoUpload.value = "";

      if (photoName) {
        photoName.value = "";
      }

      alert("Your little Christmas memory has been added! ♡");
    }
  };

  reader.onerror = () => {
    alert("Something went wrong while reading your photo.");
  };

  reader.readAsDataURL(file);
}


/* =========================================
   PAGE 5 — CHRISTMAS WISH TREE
========================================= */

function getWishes() {
  try {
    return JSON.parse(
      localStorage.getItem("crawfordChristmasWishes")
    ) || [];
  } catch (error) {
    return [];
  }
}

function saveWishes(wishes) {
  try {
    localStorage.setItem(
      "crawfordChristmasWishes",
      JSON.stringify(wishes)
    );

    return true;
  } catch (error) {
    alert("Your wish could not be saved.");
    return false;
  }
}


/* Ornament positions on the tree */

const ornamentPositions = [
  { top: "14%", left: "48%" },
  { top: "24%", left: "30%" },
  { top: "26%", left: "65%" },
  { top: "37%", left: "42%" },
  { top: "39%", left: "72%" },
  { top: "49%", left: "24%" },
  { top: "52%", left: "57%" },
  { top: "61%", left: "39%" },
  { top: "65%", left: "72%" },
  { top: "75%", left: "26%" },
  { top: "78%", left: "55%" },
  { top: "83%", left: "76%" }
];


function renderWishes() {
  if (!ornamentBoard) return;

  ornamentBoard.innerHTML = "";

  const wishes = getWishes();

  wishes.forEach((wish, index) => {
    const ornament = document.createElement("button");

    ornament.type = "button";
    ornament.className = "wish-ornament";

    // Show the sender's name instead of a sparkle.
    ornament.textContent = wish.name;

    ornament.title = `A Christmas wish from ${wish.name}`;

    const position =
      ornamentPositions[index % ornamentPositions.length];

    ornament.style.top = position.top;
    ornament.style.left = position.left;

    // Slightly offset ornaments after the first full set.
    if (index >= ornamentPositions.length) {
      const row = Math.floor(
        index / ornamentPositions.length
      );

      ornament.style.transform =
        `translate(${row * 5}px, ${row * 5}px)`;
    }

    ornament.addEventListener("click", () => {
      showWish(index);
    });

    ornamentBoard.appendChild(ornament);
  });

  if (wishCount) {
    wishCount.textContent =
      `${wishes.length} little wish${wishes.length === 1 ? "" : "es"} on our tree ♡`;
  }
}


function submitWish() {
  const name = wishName?.value.trim();
  const message = wishInput?.value.trim();

  if (!name || !message) {
    alert("Please write your name and Christmas wish first!");
    return;
  }

  if (message.length > 300) {
    alert("Please keep your wish under 300 characters.");
    return;
  }

  const wishes = getWishes();

  wishes.push({
    name: name,
    message: message,
    date: new Date().toISOString()
  });

  if (saveWishes(wishes)) {
    renderWishes();

    wishName.value = "";
    wishInput.value = "";

    alert("Your little wish has found a home on our tree! ♡");
  }
}


function showWish(index) {
  const wishes = getWishes();
  const wish = wishes[index];

  if (!wish || !wishPopup) return;

  if (popupName) {
    popupName.textContent = wish.name;
  }

  if (popupMessage) {
    popupMessage.textContent = wish.message;
  }

  wishPopup.hidden = false;
}


function closeWish() {
  if (wishPopup) {
    wishPopup.hidden = true;
  }
}


/* =========================================
   SNOWFALL
========================================= */

function createSnowfall() {
  const snowfall = document.getElementById("snowfall");

  if (!snowfall) return;

  snowfall.innerHTML = "";

  for (let i = 0; i < 55; i++) {
    const snowflake = document.createElement("span");

    snowflake.className = "snowflake";
    snowflake.textContent = "✧";

    snowflake.style.left = `${Math.random() * 100}%`;

    snowflake.style.animationDuration =
      `${7 + Math.random() * 12}s`;

    snowflake.style.animationDelay =
      `${Math.random() * -15}s`;

    snowflake.style.fontSize =
      `${5 + Math.random() * 9}px`;

    snowflake.style.opacity =
      `${0.3 + Math.random() * 0.7}`;

    snowfall.appendChild(snowflake);
  }
}


/* =========================================
   CHRISTMAS LIGHTS
========================================= */

function createChristmasLights() {
  const header = document.querySelector(".site-header");

  if (!header) return;

  if (header.querySelector(".christmas-lights")) return;

  const lights = document.createElement("div");

  lights.className = "christmas-lights";

  for (let i = 0; i < 24; i++) {
    const bulb = document.createElement("span");

    bulb.style.animationDelay =
      `${Math.random() * 2}s`;

    lights.appendChild(bulb);
  }

  header.appendChild(lights);
}


/* =========================================
   WISH POPUP INTERACTION
========================================= */

function initializePopup() {
  if (!wishPopup) return;

  wishPopup.addEventListener("click", event => {
    if (event.target === wishPopup) {
      closeWish();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeWish();
    }
  });
}


/* =========================================
   INITIALIZE WEBSITE
========================================= */

function initializeChristmasWebsite() {
  initializeNavigation();

  createSnowfall();

  createChristmasLights();

  renderMemories();

  renderWishes();

  initializePopup();

  updateMusicButton();

  // Ensure the gift video never starts automatically.
  if (giftVideo) {
    const video = giftVideo.querySelector("video");

    if (video) {
      video.autoplay = false;
      video.pause();
    }
  }
}


/* =========================================
   START
========================================= */

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeChristmasWebsite
  );
} else {
  initializeChristmasWebsite();
}
