
/* ==================================================
   A CHRISTMAS TO REMEMBER
   THE CRAWFORDS — MAIN JAVASCRIPT
================================================== */


/* ==================================================
   01. SUPABASE CONFIGURATION
================================================== */

const SUPABASE_URL =
  "https://dbeatwqtncwskwifbdza.supabase.co";

const SUPABASE_ANON_KEY =
  "sb_publishable_u76lUhF-8DNMQjSGep75Jw_mtbkc2GP";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);


/* ==================================================
   02. GENERAL ELEMENTS
================================================== */

const pages = document.querySelectorAll(".page");
const navigationDots = document.querySelectorAll(".nav-dot");

const backgroundMusic =
  document.getElementById("backgroundMusic");

const flipSound =
  document.getElementById("flipSound");

const giftSound =
  document.getElementById("giftSound");

const musicToggle =
  document.getElementById("musicToggle");

let currentPage = 1;
let musicStarted = false;

// PERSONALIZED RECIPIENT NAME
const recipientName = document.getElementById("recipientName");

const recipient = new URLSearchParams(
  window.location.search
).get("to");

if (recipient && recipient.trim()) {
  const formattedName = recipient
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());

  recipientName.textContent = `To ${formattedName},`;
}

/* ==================================================
   03. AUDIO FUNCTIONS
================================================== */

function playSound(audio) {
  if (!audio) return;

  audio.currentTime = 0;

  audio.play().catch((error) => {
    console.log("Audio playback unavailable:", error);
  });
}


async function startBackgroundMusic() {
  if (!backgroundMusic || musicStarted) return;

  try {
    await backgroundMusic.play();

    musicStarted = true;
    musicToggle.textContent = "♫ Music On";

  } catch (error) {
    console.log("Background music could not start:", error);
  }
}


musicToggle.addEventListener("click", async () => {
  if (backgroundMusic.paused) {
    try {
      await backgroundMusic.play();

      musicStarted = true;
      musicToggle.textContent = "♫ Music On";

    } catch (error) {
      console.log("Music playback unavailable:", error);
    }

  } else {
    backgroundMusic.pause();
    musicToggle.textContent = "♫ Music Off";
  }
});


/* ==================================================
   04. PAGE NAVIGATION
================================================== */

function showPage(pageNumber) {
  if (pageNumber < 1 || pageNumber > pages.length) {
    return;
  }

  currentPage = pageNumber;

  pages.forEach((page, index) => {
    page.classList.toggle(
      "active",
      index === pageNumber - 1
    );
  });

  navigationDots.forEach((dot) => {
    const targetPage = Number(dot.dataset.page);

    dot.classList.toggle(
      "active",
      targetPage === pageNumber
    );
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (pageNumber === 2) {
    startLetterTyping();
  }

  if (pageNumber === 4) {
    loadMemories();
  }

  if (pageNumber === 5) {
    loadWishes();
  }
}


navigationDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const targetPage = Number(dot.dataset.page);

    // Allow visitors to revisit previous pages only.
    if (targetPage < currentPage) {
      playSound(flipSound);
      showPage(targetPage);
    }
  });
});


/* ==================================================
   05. PAGE 1 — CHRISTMAS ENVELOPE
================================================== */

const envelope =
  document.getElementById("envelope");

const waxSeal =
  document.getElementById("waxSeal");

const readLetterBtn =
  document.getElementById("readLetterBtn");

let envelopeOpened = false;


waxSeal.addEventListener("click", () => {
  if (envelopeOpened) return;

  envelopeOpened = true;

  startBackgroundMusic();

  envelope.classList.add("opened");

  setTimeout(() => {
    readLetterBtn.classList.remove("hidden");
  }, 1200);
});


readLetterBtn.addEventListener("click", () => {
  playSound(flipSound);
  showPage(2);
});


/* ==================================================
   06. PAGE 2 — TYPEWRITER LETTER
================================================== */

const letterLines =
  document.querySelectorAll(".typewriter-line");

const letterNextBtn =
  document.getElementById("letterNextBtn");

let letterStarted = false;
let typingFinished = false;


function typeText(element, text, speed = 22) {
  return new Promise((resolve) => {
    element.textContent = "";

    let index = 0;

    function typeCharacter() {
      if (index < text.length) {
        element.textContent += text.charAt(index);

        index++;

        setTimeout(typeCharacter, speed);

      } else {
        resolve();
      }
    }

    typeCharacter();
  });
}


async function startLetterTyping() {
  if (letterStarted) return;

  letterStarted = true;

  letterNextBtn.disabled = true;
  letterNextBtn.textContent = "A little moment...";

  const originalTexts = Array.from(letterLines).map(
    (line) => line.textContent.trim()
  );

  letterLines.forEach((line) => {
    line.textContent = "";
  });

  for (let i = 0; i < letterLines.length; i++) {
    await typeText(
      letterLines[i],
      originalTexts[i],
      22
    );

    await new Promise((resolve) => {
      setTimeout(resolve, 450);
    });
  }

  typingFinished = true;

  letterNextBtn.disabled = false;
  letterNextBtn.textContent = "A Little Surprise Awaits";
}


letterNextBtn.addEventListener("click", () => {
  if (!typingFinished) return;

  playSound(flipSound);
  showPage(3);
});


/* ==================================================
   07. PAGE 3 — LITTLE GIFT SHOP
================================================== */

const christmasGift =
  document.getElementById("christmasGift");

const giftSurprise =
  document.getElementById("giftSurprise");

const giftHint =
  document.getElementById("giftHint");

const giftNextBtn =
  document.getElementById("giftNextBtn");

let giftOpened = false;


christmasGift.addEventListener("click", () => {
  if (giftOpened) return;

  giftOpened = true;

  playSound(giftSound);

  christmasGift.classList.add("opened");

  giftHint.textContent =
    "✧ unwrapping your little surprise... ✧";

  setTimeout(() => {
    christmasGift.classList.add("gift-gone");

    setTimeout(() => {
      christmasGift.classList.add("hidden");

      giftSurprise.classList.remove("hidden");

      giftHint.classList.add("hidden");

      giftNextBtn.classList.remove("hidden");

    }, 450);

  }, 800);
});


giftNextBtn.addEventListener("click", () => {
  playSound(flipSound);
  showPage(4);
});


/* ==================================================
   08. PAGE 4 — CHRISTMAS MEMORY HALL
================================================== */

const memoryForm =
  document.getElementById("memoryForm");

const memoryName =
  document.getElementById("memoryName");

const memoryPhoto =
  document.getElementById("memoryPhoto");

const memorySubmitBtn =
  document.getElementById("memorySubmitBtn");

const memoryStatus =
  document.getElementById("memoryStatus");

const memoryBoard =
  document.getElementById("memoryBoard");

const memoryNextBtn =
  document.getElementById("memoryNextBtn");


/* LOAD SHARED MEMORIES */

async function loadMemories() {
  memoryBoard.innerHTML = `
    <p class="empty-message">
      Gathering our little memories...
    </p>
  `;

  const { data, error } = await supabaseClient
    .from("memories")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Memory loading error:", error);

    memoryBoard.innerHTML = `
      <p class="empty-message">
        Our memories could not be loaded just yet.
        Please try again later.
      </p>
    `;

    return;
  }

  memoryBoard.innerHTML = "";

  if (!data || data.length === 0) {
    memoryBoard.innerHTML = `
      <p class="empty-message">
        Our little memory collection is waiting for you...
      </p>
    `;

    return;
  }

  data.forEach((memory) => {
    const { data: imageData } = supabaseClient
      .storage
      .from("christmas-memories")
      .getPublicUrl(memory.image_path);

    const card = document.createElement("div");
    card.className = "memory-card";

    const image = document.createElement("img");

    image.src = imageData.publicUrl;
    image.alt = `Christmas memory from ${memory.name}`;
    image.loading = "lazy";

    const name = document.createElement("p");
    name.textContent = memory.name;

    card.appendChild(image);
    card.appendChild(name);

    memoryBoard.appendChild(card);
  });
}


/* SUBMIT MEMORY */

memoryForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = memoryName.value.trim();
  const file = memoryPhoto.files[0];

  if (!name || !file) {
    memoryStatus.textContent =
      "Please enter your name and choose a photograph.";

    return;
  }

  if (!file.type.startsWith("image/")) {
    memoryStatus.textContent =
      "Please upload an image file.";

    return;
  }

  const MAX_FILE_SIZE = 5 * 1024 * 1024;

  if (file.size > MAX_FILE_SIZE) {
    memoryStatus.textContent =
      "Your photograph must be smaller than 5 MB.";

    return;
  }

  memorySubmitBtn.disabled = true;
  memorySubmitBtn.textContent = "Saving Your Memory...";

  memoryStatus.textContent =
    "A little moment is finding its place...";

  try {
    const extension =
      file.name.split(".").pop().toLowerCase();

    const safeExtension =
      /^[a-z0-9]+$/.test(extension)
        ? extension
        : "jpg";

    const uniqueFileName =
      `${Date.now()}-${crypto.randomUUID()}.${safeExtension}`;

    const filePath = uniqueFileName;

    const { error: uploadError } = await supabaseClient
      .storage
      .from("christmas-memories")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type
      });

    if (uploadError) {
      throw uploadError;
    }

    const { error: insertError } = await supabaseClient
      .from("memories")
      .insert({
        name: name,
        image_path: filePath
      });

    if (insertError) {
      throw insertError;
    }

    memoryStatus.textContent =
      "Your lovely memory has been added! ♡";

    memoryForm.reset();

    await loadMemories();

  } catch (error) {
    console.error("Memory submission error:", error);

    memoryStatus.textContent =
      "Something went wrong while saving your memory. Please try again.";

  } finally {
    memorySubmitBtn.disabled = false;
    memorySubmitBtn.textContent = "Add My Memory";
  }
});


memoryNextBtn.addEventListener("click", () => {
  playSound(flipSound);
  showPage(5);
});


/* ==================================================
   09. PAGE 5 — CHRISTMAS WISH TREE
================================================== */

const wishForm =
  document.getElementById("wishForm");

const wishName =
  document.getElementById("wishName");

const wishMessage =
  document.getElementById("wishMessage");

const wishSubmitBtn =
  document.getElementById("wishSubmitBtn");

const wishStatus =
  document.getElementById("wishStatus");

const ornamentBoard =
  document.getElementById("ornamentBoard");

const wishCount =
  document.getElementById("wishCount");

const wishPopup =
  document.getElementById("wishPopup");

const popupName =
  document.getElementById("popupName");

const popupMessage =
  document.getElementById("popupMessage");

const closeWishPopup =
  document.getElementById("closeWishPopup");

const wishNextBtn =
  document.getElementById("wishNextBtn");


/* ORNAMENT POSITIONS */

const ornamentPositions = [
  { left: 48, top: 8 },
  { left: 28, top: 20 },
  { left: 66, top: 24 },
  { left: 42, top: 34 },
  { left: 17, top: 43 },
  { left: 75, top: 45 },
  { left: 54, top: 53 },
  { left: 31, top: 61 },
  { left: 65, top: 68 },
  { left: 43, top: 77 },
  { left: 20, top: 76 },
  { left: 78, top: 82 }
];


/* LOAD WISHES */

async function loadWishes() {
  ornamentBoard.innerHTML = "";

  wishCount.textContent =
    "Gathering little wishes...";

  const { data, error } = await supabaseClient
    .from("wishes")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Wish loading error:", error);

    wishCount.textContent =
      "Our wishes could not be loaded just yet.";

    return;
  }

  if (!data || data.length === 0) {
    wishCount.textContent =
      "A tree waiting to be filled with wishes.";

    return;
  }

  data.forEach((wish, index) => {
    const position =
      ornamentPositions[index % ornamentPositions.length];

    const ornament = document.createElement("button");

    ornament.type = "button";
    ornament.className = "wish-ornament";

    ornament.style.left = `${position.left}%`;
    ornament.style.top = `${position.top}%`;

    ornament.textContent =
      wish.name.trim().charAt(0).toUpperCase();

    ornament.setAttribute(
      "aria-label",
      `Read a Christmas wish from ${wish.name}`
    );

    ornament.addEventListener("click", () => {
      openWishPopup(wish);
    });

    ornamentBoard.appendChild(ornament);
  });

  wishCount.textContent =
    `${data.length} little ${data.length === 1 ? "wish" : "wishes"} hanging on our Christmas tree.`;
}


/* SUBMIT WISH */

wishForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = wishName.value.trim();
  const message = wishMessage.value.trim();

  if (!name || !message) {
    wishStatus.textContent =
      "Please fill in both fields before hanging your wish.";

    return;
  }

  wishSubmitBtn.disabled = true;

  wishSubmitBtn.textContent =
    "Hanging Your Wish...";

  wishStatus.textContent =
    "Finding a little place on our tree...";

  try {
    const { error } = await supabaseClient
      .from("wishes")
      .insert({
        name: name,
        message: message
      });

    if (error) {
      throw error;
    }

    wishStatus.textContent =
      "Your little wish is now part of our tree! ♡";

    wishForm.reset();

    await loadWishes();

  } catch (error) {
    console.error("Wish submission error:", error);

    wishStatus.textContent =
      "Something went wrong. Please try again.";

  } finally {
    wishSubmitBtn.disabled = false;
    wishSubmitBtn.textContent = "Hang My Wish";
  }
});


/* ==================================================
   10. WISH POPUP
================================================== */

function openWishPopup(wish) {
  popupName.textContent = wish.name;
  popupMessage.textContent = wish.message;

  wishPopup.classList.remove("hidden");
}


function closePopup() {
  wishPopup.classList.add("hidden");
}


closeWishPopup.addEventListener("click", closePopup);


wishPopup.addEventListener("click", (event) => {
  if (event.target === wishPopup) {
    closePopup();
  }
});


document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePopup();
  }
});


wishNextBtn.addEventListener("click", () => {
  playSound(flipSound);
  showPage(6);
});


/* ==================================================
   11. SNOWFALL
================================================== */

const snowfall =
  document.getElementById("snowfall");

function createSnowflake() {
  if (!snowfall) return;

  const snowflake = document.createElement("span");

  snowflake.className = "snowflake";
  snowflake.textContent = "❄";

  snowflake.style.left =
    `${Math.random() * 100}%`;

  snowflake.style.fontSize =
    `${Math.random() * 10 + 8}px`;

  snowflake.style.opacity =
    `${Math.random() * 0.6 + 0.3}`;

  snowflake.style.animationDuration =
    `${Math.random() * 7 + 7}s`;

  snowfall.appendChild(snowflake);

  setTimeout(() => {
    snowflake.remove();
  }, 15000);
}

setInterval(createSnowflake, 450);


/* ==================================================
   12. INITIALIZATION
================================================== */

showPage(1);

console.log(
  "A Christmas to Remember — The Crawfords ♡"
);
