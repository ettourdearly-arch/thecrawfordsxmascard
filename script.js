
/* =========================================
   A CHRISTMAS TO REMEMBER
   Charmaine & Beyo
========================================= */


/* ELEMENTS */

const bgMusic = document.getElementById("bgMusic");
const giftSound = document.getElementById("giftSound");
const flipSound = document.getElementById("flipSound");

const musicToggle = document.getElementById("musicToggle");
const envelope = document.getElementById("envelope");
const readLetterButton = document.getElementById("readLetterButton");

let musicStarted = false;
let musicEnabled = false;


/* =========================================
   PERSONALIZED GREETING
========================================= */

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


/* =========================================
   BACKGROUND MUSIC
========================================= */

function startMusic() {
  if (musicStarted) return;

  bgMusic.volume = 0.35;

  bgMusic.play()
    .then(() => {
      musicStarted = true;
      musicEnabled = true;
      musicToggle.textContent = "♫";
    })
    .catch(() => {
      musicToggle.textContent = "♪";
    });
}

function toggleMusic() {
  if (bgMusic.paused) {
    bgMusic.volume = 0.35;

    bgMusic.play()
      .then(() => {
        musicStarted = true;
        musicEnabled = true;
        musicToggle.textContent = "♫";
      })
      .catch(() => {
        musicToggle.textContent = "♪";
      });
  } else {
    bgMusic.pause();
    musicEnabled = false;
    musicToggle.textContent = "♪";
  }
}


/* Start music after the visitor's first interaction */

document.addEventListener("click", function startMusicOnFirstClick() {
  if (!musicStarted && musicEnabled === false) {
    startMusic();
  }
}, { once: true });


/* =========================================
   SOUND EFFECTS
========================================= */

function playSound(audioElement) {
  if (!audioElement) return;

  audioElement.currentTime = 0;

  audioElement.play().catch(() => {
    // Browser may block sound until visitor interacts.
  });
}


/* =========================================
   ENVELOPE ANIMATION
========================================= */

function openLetter() {
  if (envelope.classList.contains("opened")) return;

  startMusic();

  envelope.classList.add("opened");
  playSound(flipSound);

  setTimeout(() => {
    readLetterButton.hidden = false;
  }, 1300);
}


/* =========================================
   PAGE NAVIGATION
========================================= */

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


/* Make the navigation dots clickable */

document.querySelectorAll(".page-dot").forEach(dot => {
  dot.addEventListener("click", () => {
    nextPage(Number(dot.dataset.page));
  });
});


/* =========================================
   CHRISTMAS GIFT
========================================= */

let giftOpened = false;

function openGift() {
  if (giftOpened) return;

  giftOpened = true;

  const gift = document.getElementById("christmasGift");
  const videoArea = document.getElementById("giftVideo");

  playSound(giftSound);

  gift.style.transform = "scale(0.85) rotate(-8deg)";
  gift.style.opacity = "0";

  setTimeout(() => {
    gift.hidden = true;
    videoArea.hidden = false;
  }, 550);
}


/* =========================================
   CHRISTMAS MEMORY HALL
========================================= */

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
    alert("Your photograph is a little too large. Please keep it under 5 MB.");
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
    alert("Something went wrong while reading your photograph. Please try again.");
  };

  reader.readAsDataURL(file);
}


/* =========================================
   CHRISTMAS WISH TREE
========================================= */

let wishes = [];

try {
  const savedWishes = localStorage.getItem("christmasWishes");

  if (savedWishes) {
    wishes = JSON.parse(savedWishes);

    if (!Array.isArray(wishes)) {
      wishes = [];
    }
  }
} catch (error) {
  wishes = [];
}


function saveWishes() {
  try {
    localStorage.setItem(
      "christmasWishes",
      JSON.stringify(wishes)
    );
  } catch (error) {
    console.warn("Unable to save wishes in this browser.");
  }
}


function renderWishes() {
  const board = document.getElementById("ornamentBoard");
  const counter = document.getElementById("wishCount");

  board.innerHTML = "";

  wishes.forEach((wish, index) => {
    const ornament = document.createElement("button");

    ornament.className = "ornament";
    ornament.type = "button";
    ornament.textContent = wish.name.slice(0, 8);
    ornament.title = "A little wish from " + wish.name;

    // Spread baubles across the Christmas tree.
    const positions = [
      [43, 12],
      [20, 25],
      [67, 25],
      [35, 42],
      [55, 43],
      [10, 58],
      [76, 58],
      [27, 70],
      [59, 72],
      [44, 88]
    ];

    const position = positions[index % positions.length];

    ornament.style.left = position[0] + "%";
    ornament.style.top = position[1] + "%";

    ornament.addEventListener("click", () => {
      showWish(index);
    });

    board.appendChild(ornament);
  });

  if (wishes.length === 0) {
    counter.textContent = "Our tree is waiting for its first little wish ♡";
  } else {
    counter.textContent =
      wishes.length + (wishes.length === 1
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
    alert("Please fill in both your name and your little wish. ♡");
    return;
  }

  const newWish = {
    name: name.slice(0, 30),
    message: message.slice(0, 250)
  };

  wishes.push(newWish);

  saveWishes();
  renderWishes();

  nameInput.value = "";
  wishInput.value = "";

  alert("Your little wish is now hanging on our Christmas tree! ✨");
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


/* =========================================
   SNOWFALL
========================================= */

function createSnowfall() {
  const snowfall = document.getElementById("snowfall");

  const snowSymbols = ["❄", "✧", "·", "❅"];

  for (let i = 0; i < 45; i++) {
    const snowflake = document.createElement("span");

    snowflake.className = "snowflake";
    snowflake.textContent =
      snowSymbols[Math.floor(Math.random() * snowSymbols.length)];

    snowflake.style.left = Math.random() * 100 + "%";
    snowflake.style.animationDuration =
      (7 + Math.random() * 12) + "s";

    snowflake.style.animationDelay =
      (-Math.random() * 15) + "s";

    snowflake.style.fontSize =
      (8 + Math.random() * 12) + "px";

    snowfall.appendChild(snowflake);
  }
}


/* =========================================
   INITIALIZE WEBSITE
========================================= */

createSnowfall();
renderWishes();

console.log("A Christmas to Remember is ready! ♡");
