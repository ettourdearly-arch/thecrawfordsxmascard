
/* ==================================================
   A CHRISTMAS TO REMEMBER
   THE CRAWFORDS — MAIN JAVASCRIPT
================================================== */


/* =========================================
   1. SUPABASE CONNECTION
========================================= */

const SUPABASE_URL = "https://dbeatwqtncwskwifbdza.supabase.co";

const SUPABASE_KEY = "sb_publishable_u76lUhF-8DNMQjSGep75Jw_mtbkc2GP";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);


/* =========================================
   2. ELEMENTS & STATES
========================================= */

const envelope = document.querySelector(".envelope");
const waxSeal = document.getElementById("waxSeal");
const envelopeHint = document.getElementById("envelopeHint");
const readLetterButton = document.getElementById("readLetterButton");

const backgroundMusic = document.getElementById("backgroundMusic");
const giftSound = document.getElementById("giftSound");
const flipSound = document.getElementById("flipSound");

const christmasGift = document.getElementById("christmasGift");
const giftHint = document.getElementById("giftHint");
const giftVideo = document.getElementById("giftVideo");

const memoryBoard = document.getElementById("memoryBoard");
const ornamentBoard = document.getElementById("ornamentBoard");

let envelopeOpened = false;
let giftOpened = false;
let musicPlaying = false;
let letterHasTyped = false;


/* =========================================
   3. AUDIO
========================================= */

function playSound(audio) {
  if (!audio) return;

  audio.currentTime = 0;

  audio.play().catch(error => {
    console.log("Audio playback unavailable:", error);
  });
}


function updateMusicButton() {
  const button = document.getElementById("musicToggle");

  if (!button) return;

  button.textContent = musicPlaying ? "Music on" : "Music off";
}


function startBackgroundMusic() {
  if (!backgroundMusic) return;

  backgroundMusic.volume = 0.35;

  backgroundMusic.play()
    .then(() => {
      musicPlaying = true;
      updateMusicButton();
    })
    .catch(() => {
      musicPlaying = false;
      updateMusicButton();
    });
}


function toggleMusic() {
  if (!backgroundMusic) return;

  if (backgroundMusic.paused) {
    backgroundMusic.volume = 0.35;

    backgroundMusic.play()
      .then(() => {
        musicPlaying = true;
        updateMusicButton();
      })
      .catch(() => {
        musicPlaying = false;
        updateMusicButton();
      });

  } else {
    backgroundMusic.pause();
    musicPlaying = false;
    updateMusicButton();
  }
}


/* =========================================
   4. PAGE ONE — OPEN ENVELOPE
========================================= */

function openLetter() {
  if (envelopeOpened) return;

  envelopeOpened = true;

  startBackgroundMusic();
  playSound(flipSound);

  waxSeal.classList.add("seal-pressed");

  if (envelopeHint) {
    envelopeHint.textContent =
      "Your little Christmas letter is opening...";
  }

  setTimeout(() => {
    envelope.classList.add("opened");
  }, 450);

  setTimeout(() => {
    readLetterButton.classList.remove("hidden");

    if (envelopeHint) {
      envelopeHint.textContent =
        "A little letter, written with love.";
    }
  }, 1800);
}


/* =========================================
   5. PAGE NAVIGATION
========================================= */

function nextPage(pageNumber) {
  const targetPage = document.getElementById(`page${pageNumber}`);

  if (!targetPage) return;

  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.querySelectorAll(".nav-dot").forEach(dot => {
    dot.classList.remove("active");
  });

  targetPage.classList.add("active");

  const activeDot = document.querySelector(
    `.nav-dot[data-page="${pageNumber}"]`
  );

  if (activeDot) {
    activeDot.classList.add("active");
  }

  playSound(flipSound);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (pageNumber === 2 && !letterHasTyped) {
    setTimeout(typewriterLetter, 500);
  }
}


/* =========================================
   6. PAGE TWO — TYPEWRITER LETTER
========================================= */

function typewriterLetter() {
  if (letterHasTyped) return;

  letterHasTyped = true;

  const paragraphs = document.querySelectorAll(
    "#page2 .typewriter-line"
  );

  let paragraphIndex = 0;

  function typeNextParagraph() {
    if (paragraphIndex >= paragraphs.length) return;

    const paragraph = paragraphs[paragraphIndex];
    const originalText = paragraph.textContent.trim();

    paragraph.textContent = "";
    paragraph.classList.add("typing");

    let characterIndex = 0;

    function typeCharacter() {
      if (characterIndex < originalText.length) {
        paragraph.textContent += originalText.charAt(characterIndex);

        characterIndex++;

        setTimeout(typeCharacter, 24);

      } else {
        paragraphIndex++;

        setTimeout(typeNextParagraph, 450);
      }
    }

    typeCharacter();
  }

  typeNextParagraph();
}


/* =========================================
   7. PAGE THREE — GIFT BOX & VIDEO
========================================= */

function openGift() {
  if (giftOpened) return;

  giftOpened = true;

  playSound(giftSound);

  christmasGift.classList.add("opened");

  if (giftHint) {
    giftHint.textContent = "A little surprise, just for you.";
  }

  const video = giftVideo.querySelector("video");

  setTimeout(() => {
    christmasGift.classList.add("hidden");
    giftVideo.classList.remove("hidden");

    if (video) {
      video.play().catch(error => {
        console.log("Video autoplay was blocked:", error);
        if (giftHint) {
          giftHint.textContent =
            "Tap play to watch your little Christmas surprise.";
        }
      });
    }
  }, 750);
}


/* =========================================
   8. PAGE FOUR — MEMORY HALL
========================================= */

async function loadMemories() {
  if (!memoryBoard) return;

  memoryBoard.innerHTML = "";

  const { data, error } = await db
    .from("memories")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Memory Hall error:", error);

    memoryBoard.textContent =
      "We couldn't load the memories just yet.";

    return;
  }

  if (!data || data.length === 0) {
    memoryBoard.innerHTML = `
      <p class="empty-message">
        Our Memory Hall is waiting for its first little memory.
      </p>
    `;

    return;
  }

  data.forEach(memory => {
    const { data: imageData } = db.storage
      .from("christmas-memories")
      .getPublicUrl(memory.image_path);

    const card = document.createElement("article");
    card.className = "memory-card";

    const image = document.createElement("img");
    image.src = imageData.publicUrl;
    image.alt = `Christmas memory shared by ${memory.name}`;
    image.loading = "lazy";

    const name = document.createElement("p");
    name.textContent = memory.name;

    card.appendChild(image);
    card.appendChild(name);

    memoryBoard.appendChild(card);
  });
}


async function uploadMemory() {
  const nameInput = document.getElementById("photoName");
  const fileInput = document.getElementById("photoUpload");
  const status = document.getElementById("memoryStatus");

  const name = nameInput.value.trim();
  const file = fileInput.files[0];

  if (!name || !file) {
    status.textContent =
      "Please enter your name and choose a photograph.";
    return;
  }

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (!allowedTypes.includes(file.type)) {
    status.textContent =
      "Please upload a JPG, PNG, or WebP image.";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    status.textContent =
      "Your photograph must be smaller than 5 MB.";
    return;
  }

  status.textContent = "Uploading your little memory...";

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");

  const filePath =
    `${Date.now()}-${Math.random().toString(36).slice(2)}-${safeName}`;

  const { error: uploadError } = await db.storage
    .from("christmas-memories")
    .upload(filePath, file, {
      contentType: file.type,
      upsert: false
    });

  if (uploadError) {
    console.error("Storage upload error:", uploadError);

    status.textContent =
      "The photograph could not be uploaded. Please try again.";

    return;
  }

  const { error: insertError } = await db
    .from("memories")
    .insert({
      name: name,
      image_path: filePath
    });

  if (insertError) {
    console.error("Memory database error:", insertError);

    status.textContent =
      "The photo uploaded, but could not be added to the Memory Hall.";

    return;
  }

  nameInput.value = "";
  fileInput.value = "";

  status.textContent =
    "Your memory has found a little home here!";

  await loadMemories();
}


/* =========================================
   9. PAGE FIVE — WISH TREE
========================================= */

const wishPositions = [
  { left: 50, top: 8 },
  { left: 29, top: 20 },
  { left: 70, top: 20 },
  { left: 42, top: 32 },
  { left: 60, top: 34 },
  { left: 20, top: 43 },
  { left: 78, top: 43 },
  { left: 38, top: 52 },
  { left: 63, top: 55 },
  { left: 25, top: 66 },
  { left: 50, top: 68 },
  { left: 75, top: 68 },
  { left: 39, top: 80 },
  { left: 62, top: 82 }
];


async function loadWishes() {
  if (!ornamentBoard) return;

  ornamentBoard.innerHTML = "";

  const { data, error } = await db
    .from("wishes")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Wish Tree error:", error);

    document.getElementById("wishCount").textContent =
      "We couldn't load the wishes just yet.";

    return;
  }

  const count = data.length;

  document.getElementById("wishCount").textContent =
    count === 0
      ? "A tree waiting for its first little wish."
      : `${count} little ${count === 1 ? "wish" : "wishes"} upon our tree.`;

  data.forEach((wish, index) => {
    const position = wishPositions[index % wishPositions.length];

    const ornament = document.createElement("button");

    ornament.type = "button";
    ornament.className = "wish-ornament";
    ornament.textContent = wish.name;

    ornament.style.left = `${position.left}%`;
    ornament.style.top = `${position.top}%`;

    ornament.setAttribute(
      "aria-label",
      `Read Christmas wish from ${wish.name}`
    );

    ornament.addEventListener("click", () => {
      showWish(wish);
    });

    ornamentBoard.appendChild(ornament);
  });
}


async function submitWish() {
  const nameInput = document.getElementById("wishName");
  const messageInput = document.getElementById("wish");
  const status = document.getElementById("wishStatus");

  const name = nameInput.value.trim();
  const message = messageInput.value.trim();

  if (!name || !message) {
    status.textContent =
      "Please fill in both fields first.";

    return;
  }

  if (name.length > 40 || message.length > 300) {
    status.textContent =
      "Please keep your name and wish within the character limits.";

    return;
  }

  status.textContent = "Hanging your little wish...";

  const { error } = await db
    .from("wishes")
    .insert({
      name: name,
      message: message
    });

  if (error) {
    console.error("Wish submission error:", error);

    status.textContent =
      "Your wish could not be saved. Please try again.";

    return;
  }

  nameInput.value = "";
  messageInput.value = "";

  status.textContent =
    "Your wish is now part of our Christmas tree!";

  await loadWishes();
}


/* =========================================
   10. WISH POPUP
========================================= */

function showWish(wish) {
  const popup = document.getElementById("wishPopup");

  document.getElementById("popupName").textContent =
    wish.name;

  document.getElementById("popupMessage").textContent =
    wish.message;

  popup.classList.remove("hidden");
}


function closeWish() {
  document.getElementById("wishPopup").classList.add("hidden");
}


document.getElementById("wishPopup").addEventListener(
  "click",
  event => {
    if (event.target.id === "wishPopup") {
      closeWish();
    }
  }
);


document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeWish();
  }
});


/* =========================================
   11. SNOWFALL
========================================= */

function createSnowfall() {
  const container = document.getElementById("snowfall");

  if (!container) return;

  container.innerHTML = "";

  for (let i = 0; i < 55; i++) {
    const snowflake = document.createElement("span");

    snowflake.className = "snowflake";

    snowflake.style.left = `${Math.random() * 100}%`;
    snowflake.style.animationDuration =
      `${7 + Math.random() * 10}s`;

    snowflake.style.animationDelay =
      `${Math.random() * 10}s`;

    snowflake.style.opacity =
      `${0.3 + Math.random() * 0.6}`;

    const size = 2 + Math.random() * 4;

    snowflake.style.width = `${size}px`;
    snowflake.style.height = `${size}px`;

    container.appendChild(snowflake);
  }
}


/* =========================================
   12. INITIALIZE
========================================= */

async function initializeWebsite() {
  createSnowfall();

  updateMusicButton();

  // Ensure popup is closed at startup
  document.getElementById("wishPopup").classList.add("hidden");

  await Promise.all([
    loadMemories(),
    loadWishes()
  ]);

  console.log("The Crawfords Christmas website is ready.");
}


initializeWebsite();
