
/* =========================================
   A CHRISTMAS TO REMEMBER
   The Crawfords — Christmas Website
========================================= */


/* =========================================
   01 — ELEMENT REFERENCES
========================================= */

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
const giftHint = document.getElementById("giftHint");

const memoryBoard = document.getElementById("memoryBoard");
const photoName = document.getElementById("photoName");
const photoUpload = document.getElementById("photoUpload");

const wishName = document.getElementById("wishName");
const wishInput = document.getElementById("wish");
const ornamentBoard = document.getElementById("ornamentBoard");
const wishCount = document.getElementById("wishCount");

const wishPopup = document.getElementById("wishPopup");
const popupName = document.getElementById("popupName");
const popupMessage = document.getElementById("popupMessage");

const snowfall = document.getElementById("snowfall");


/* =========================================
   02 — GENERAL SETTINGS
========================================= */

let currentPage = 1;
let musicPlaying = false;
let envelopeOpened = false;
let giftOpened = false;

const STORAGE_KEYS = {
  memories: "crawfords_christmas_memories",
  wishes: "crawfords_christmas_wishes"
};


/* =========================================
   03 — SOUND EFFECTS
========================================= */

function playSound(audioElement) {
  if (!audioElement) return;

  audioElement.currentTime = 0;

  audioElement.play().catch(() => {
    console.log("Sound playback requires user interaction.");
  });
}


/* =========================================
   04 — BACKGROUND MUSIC
========================================= */

function toggleMusic() {
  if (!backgroundMusic) return;

  if (musicPlaying) {
    backgroundMusic.pause();
    musicPlaying = false;

    if (musicToggle) {
      musicToggle.innerHTML = "♫ <span>Music off</span>";
    }

  } else {
    backgroundMusic.volume = 0.35;

    backgroundMusic.play()
      .then(() => {
        musicPlaying = true;

        if (musicToggle) {
          musicToggle.innerHTML = "♫ <span>Music on</span>";
        }
      })
      .catch(error => {
        console.log("Music could not be played:", error);
      });
  }
}


/* =========================================
   05 — OPEN CHRISTMAS ENVELOPE
========================================= */

function openLetter() {

  if (envelopeOpened || !envelope) return;

  envelopeOpened = true;

  playSound(flipSound);

  // Step 1: Wax seal disappears
  envelope.classList.add("seal-pressed");

  if (envelopeHint) {
    envelopeHint.textContent = "unsealing a little christmas magic...";
  }

  // Step 2: Open envelope flap
  setTimeout(() => {
    envelope.classList.add("opened");
  }, 450);

  // Step 3: Reveal the letter button
  setTimeout(() => {

    if (envelopeHint) {
      envelopeHint.textContent = "a little letter, just for you ♡";
    }

    if (readLetterButton) {
      readLetterButton.hidden = false;
    }

  }, 1800);

}


/* =========================================
   06 — PAGE NAVIGATION
========================================= */

function nextPage(pageNumber) {

  const targetPage = Number(pageNumber);

  if (targetPage < 1 || targetPage > 6) return;

  const pages = document.querySelectorAll(".page");
  const dots = document.querySelectorAll(".page-dot");

  pages.forEach(page => {
    page.classList.remove("active");
  });

  dots.forEach(dot => {
    dot.classList.remove("active");
  });

  const selectedPage = document.getElementById(
    `page${targetPage}`
  );

  const selectedDot = document.querySelector(
    `.page-dot[data-page="${targetPage}"]`
  );

  if (selectedPage) {
    selectedPage.classList.add("active");
  }

  if (selectedDot) {
    selectedDot.classList.add("active");
  }

  currentPage = targetPage;

  playSound(flipSound);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


/* =========================================
   07 — PAGE DOT CLICK EVENTS
========================================= */

function initializeNavigation() {

  const dots = document.querySelectorAll(".page-dot");

  dots.forEach(dot => {

    dot.addEventListener("click", () => {

      const pageNumber = dot.dataset.page;

      nextPage(pageNumber);

    });

  });

}


/* =========================================
   08 — OPEN CHRISTMAS GIFT
========================================= */

function openGift() {

  if (giftOpened || !christmasGift) return;

  giftOpened = true;

  playSound(giftSound);

  christmasGift.classList.add("gift-opening");

  if (giftHint) {
    giftHint.textContent = "unwrap, unwrap... something lovely awaits!";
  }

  // Reveal video after the gift animation.
  // Video will NOT autoplay.

  setTimeout(() => {

    if (christmasGift) {
      christmasGift.hidden = true;
    }

    if (giftHint) {
      giftHint.hidden = true;
    }

    if (giftVideo) {
      giftVideo.hidden = false;
    }

  }, 900);

}


/* =========================================
   09 — MEMORY HALL STORAGE
========================================= */

function getMemories() {

  try {
    return JSON.parse(
      localStorage.getItem(STORAGE_KEYS.memories)
    ) || [];

  } catch (error) {
    console.error("Could not load memories:", error);
    return [];
  }

}


function saveMemories(memories) {

  try {
    localStorage.setItem(
      STORAGE_KEYS.memories,
      JSON.stringify(memories)
    );

    return true;

  } catch (error) {
    console.error("Could not save memories:", error);

    alert("Storage is full. Try uploading a smaller photograph.");

    return false;
  }

}


/* =========================================
   10 — DISPLAY MEMORY PHOTOS
========================================= */

function renderMemories() {

  if (!memoryBoard) return;

  const memories = getMemories();

  memoryBoard.innerHTML = "";

  if (memories.length === 0) {

    const emptyState = document.createElement("div");

    emptyState.className = "memory-empty";

    const symbol = document.createElement("span");
    symbol.textContent = "✧";

    const message = document.createElement("p");
    message.textContent = "Our little memory wall awaits...";

    emptyState.append(symbol, message);

    memoryBoard.appendChild(emptyState);

    return;
  }


  memories.forEach(memory => {

    const card = document.createElement("div");
    card.className = "memory-card";

    const image = document.createElement("img");

    image.src = memory.image;
    image.alt = `Christmas memory from ${memory.name}`;

    const name = document.createElement("p");
    name.textContent = memory.name;

    card.append(image, name);

    memoryBoard.appendChild(card);

  });

}


/* =========================================
   11 — UPLOAD MEMORY PHOTO
========================================= */

function uploadMemory() {

  if (!photoUpload || !photoName) return;

  const name = photoName.value.trim();
  const file = photoUpload.files[0];

  if (!name) {
    alert("Please write your name first. ♡");
    photoName.focus();
    return;
  }

  if (!file) {
    alert("Please choose a Christmas photograph.");
    photoUpload.focus();
    return;
  }

  if (!file.type.startsWith("image/")) {
    alert("Please select a valid image file.");
    return;
  }

  const maxSize = 2 * 1024 * 1024;

  if (file.size > maxSize) {
    alert("Please choose a photo smaller than 2 MB.");
    return;
  }


  const reader = new FileReader();

  reader.onload = function(event) {

    const memories = getMemories();

    memories.push({
      name: name,
      image: event.target.result,
      date: new Date().toISOString()
    });

    if (saveMemories(memories)) {

      renderMemories();

      photoName.value = "";
      photoUpload.value = "";

      alert("Your little Christmas memory has been added! ♡");

    }

  };

  reader.onerror = function() {
    alert("Something went wrong while reading your photo.");
  };

  reader.readAsDataURL(file);

}


/* =========================================
   12 — WISH TREE STORAGE
========================================= */

function getWishes() {

  try {
    return JSON.parse(
      localStorage.getItem(STORAGE_KEYS.wishes)
    ) || [];

  } catch (error) {
    console.error("Could not load wishes:", error);
    return [];
  }

}


function saveWishes(wishes) {

  try {

    localStorage.setItem(
      STORAGE_KEYS.wishes,
      JSON.stringify(wishes)
    );

    return true;

  } catch (error) {

    console.error("Could not save wishes:", error);

    alert("Could not save your wish. Please try again.");

    return false;

  }

}


/* =========================================
   13 — ORNAMENT POSITIONS
========================================= */

const ornamentPositions = [
  { left: 46, top: 8 },
  { left: 25, top: 20 },
  { left: 68, top: 21 },
  { left: 40, top: 32 },
  { left: 17, top: 39 },
  { left: 75, top: 40 },
  { left: 55, top: 48 },
  { left: 30, top: 55 },
  { left: 65, top: 62 },
  { left: 43, top: 70 },
  { left: 20, top: 75 },
  { left: 77, top: 78 },
  { left: 50, top: 85 },
  { left: 35, top: 42 },
  { left: 60, top: 28 }
];


/* =========================================
   14 — RENDER WISH ORNAMENTS
========================================= */

function renderWishes() {

  if (!ornamentBoard) return;

  const wishes = getWishes();

  ornamentBoard.innerHTML = "";

  wishes.forEach((wish, index) => {

    const ornament = document.createElement("button");

    ornament.type = "button";
    ornament.className = "wish-ornament";

    ornament.textContent = "✧";

    ornament.setAttribute(
      "aria-label",
      `Read wish from ${wish.name}`
    );

    const position = ornamentPositions[
      index % ornamentPositions.length
    ];

    // Spread ornaments over the tree when there are many wishes.
    const cycle = Math.floor(
      index / ornamentPositions.length
    );

    const left = Math.max(
      5,
      Math.min(90, position.left + (cycle % 3 - 1) * 5)
    );

    const top = Math.max(
      5,
      Math.min(90, position.top + cycle * 4)
    );

    ornament.style.left = `${left}%`;
    ornament.style.top = `${top}%`;

    ornament.addEventListener("click", () => {
      showWish(index);
    });

    ornamentBoard.appendChild(ornament);

  });


  if (wishCount) {

    wishCount.textContent =
      `✧ ${wishes.length} ${wishes.length === 1 ? "wish" : "wishes"} on our tree`;

  }

}


/* =========================================
   15 — SUBMIT A CHRISTMAS WISH
========================================= */

function submitWish() {

  if (!wishName || !wishInput) return;

  const name = wishName.value.trim();
  const message = wishInput.value.trim();

  if (!name) {
    alert("Tell us your name first!");
    wishName.focus();
    return;
  }

  if (!message) {
    alert("Your little wish is still missing!");
    wishInput.focus();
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

    alert("Your little wish is now hanging on our tree! ✧");

  }

}


/* =========================================
   16 — SHOW WISH POPUP
========================================= */

function showWish(index) {

  const wishes = getWishes();

  const selectedWish = wishes[index];

  if (!selectedWish) return;

  if (popupName) {
    popupName.textContent = selectedWish.name;
  }

  if (popupMessage) {
    popupMessage.textContent = selectedWish.message;
  }

  if (wishPopup) {
    wishPopup.hidden = false;
  }

}


/* =========================================
   17 — CLOSE WISH POPUP
========================================= */

function closeWish() {

  if (wishPopup) {
    wishPopup.hidden = true;
  }

}


/* =========================================
   18 — CHRISTMAS SNOWFALL
========================================= */

function createSnowfall() {

  if (!snowfall) return;

  snowfall.innerHTML = "";

  const snowCount = 55;

  for (let i = 0; i < snowCount; i++) {

    const snow = document.createElement("span");

    snow.className = "snowflake";

    snow.textContent = Math.random() > 0.5 ? "•" : "✧";

    snow.style.left = `${Math.random() * 100}%`;

    snow.style.fontSize =
      `${Math.random() * 8 + 5}px`;

    snow.style.opacity =
      `${Math.random() * 0.7 + 0.2}`;

    snow.style.animationDuration =
      `${Math.random() * 12 + 9}s`;

    snow.style.animationDelay =
      `${Math.random() * -20}s`;

    snowfall.appendChild(snow);

  }

}


/* =========================================
   19 — CHRISTMAS STRING LIGHTS
========================================= */

function createChristmasLights() {

  const header = document.querySelector(".site-header");

  if (!header) return;

  if (header.querySelector(".christmas-lights")) return;

  const lights = document.createElement("div");

  lights.className = "christmas-lights";

  for (let i = 0; i < 24; i++) {

    const bulb = document.createElement("span");

    bulb.className = "christmas-bulb";

    bulb.style.animationDelay =
      `${Math.random() * 2}s`;

    lights.appendChild(bulb);

  }

  header.appendChild(lights);

}


/* =========================================
   20 — RECIPIENT PERSONALIZATION
========================================= */

function personalizeRecipient() {

  const parameters = new URLSearchParams(
    window.location.search
  );

  const recipient = parameters.get("to");

  const recipientElement = document.getElementById("recipient");

  if (recipientElement && recipient) {

    recipientElement.textContent = recipient;

  }

}


/* =========================================
   21 — CLOSE POPUP ON BACKGROUND CLICK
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
   22 — INITIALIZE WEBSITE
========================================= */

function initializeChristmasWebsite() {

  initializeNavigation();

  createSnowfall();

  createChristmasLights();

  renderMemories();

  renderWishes();

  personalizeRecipient();

  initializePopup();

  console.log(
    "🎄 A Christmas to Remember — The Crawfords is ready!"
  );

}


/* =========================================
   23 — START
========================================= */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initializeChristmasWebsite
  );

} else {

  initializeChristmasWebsite();

}
