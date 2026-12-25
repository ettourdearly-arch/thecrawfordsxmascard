
// ================================================
// A CHRISTMAS TO REMEMBER — THE CRAWFORDS
// COMPLETE JAVASCRIPT
// ================================================


// 1. SUPABASE CONFIGURATION

const SUPABASE_URL = "https://dbeatwqtncwskwifbdza.supabase.co";

const SUPABASE_KEY = "sb_publishable_u76lUhF-8DNMQjSGep75Jw_mtbkc2GP";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);


// 2. ELEMENTS

const pages = document.querySelectorAll(".page");
const navDots = document.querySelectorAll(".nav-dot");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");

const flipSound = document.getElementById("flipSound");
const giftSound = document.getElementById("giftSound");


// 3. PAGE NAVIGATION

let currentPage = 1;

function showPage(pageNumber) {
  if (pageNumber < 1 || pageNumber > 6) return;

  pages.forEach((page, index) => {
    page.classList.toggle("active", index === pageNumber - 1);
  });

  navDots.forEach((dot) => {
    const dotPage = Number(dot.dataset.page);
    dot.classList.toggle("active", dotPage === pageNumber);
  });

  currentPage = pageNumber;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (pageNumber === 2) {
    typewriterLetter();
  }

  if (pageNumber === 4) {
    loadMemories();
  }

  if (pageNumber === 5) {
    loadWishes();
  }
}

navDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    showPage(Number(dot.dataset.page));
  });
});


// 4. MUSIC

let musicStarted = false;

async function startMusic() {
  if (!backgroundMusic || musicStarted) return;

  try {
    backgroundMusic.volume = 0.35;
    await backgroundMusic.play();

    musicStarted = true;
    musicToggle.textContent = "♫ Music On";
  } catch (error) {
    console.log("Music playback was blocked:", error);
  }
}

musicToggle.addEventListener("click", async () => {
  if (!backgroundMusic) return;

  if (backgroundMusic.paused) {
    try {
      await backgroundMusic.play();
      musicToggle.textContent = "♫ Music On";
      musicStarted = true;
    } catch (error) {
      console.log(error);
    }
  } else {
    backgroundMusic.pause();
    musicToggle.textContent = "♫ Music Off";
  }
});

function playSound(audioElement) {
  if (!audioElement) return;

  audioElement.currentTime = 0;
  audioElement.play().catch(() => {});
}


// 5. PAGE ONE — ENVELOPE

const envelope = document.getElementById("envelope");
const waxSeal = document.getElementById("waxSeal");
const readLetterBtn = document.getElementById("readLetterBtn");

let envelopeOpened = false;

waxSeal.addEventListener("click", () => {
  if (envelopeOpened) return;

  envelopeOpened = true;

  startMusic();
  playSound(flipSound);

  waxSeal.classList.add("seal-pressed");
  envelope.classList.add("opened");

  setTimeout(() => {
    readLetterBtn.classList.remove("hidden");
  }, 1300);
});

readLetterBtn.addEventListener("click", () => {
  playSound(flipSound);
  showPage(2);
});


// 6. PAGE TWO — TYPEWRITER LETTER

let letterHasTyped = false;

async function typewriterLetter() {
  if (letterHasTyped) return;

  letterHasTyped = true;

  const lines = document.querySelectorAll(
    "#page2 .typewriter-line"
  );

  for (const line of lines) {
    const originalText = line.textContent.trim();

    line.textContent = "";
    line.classList.add("typing");

    for (const character of originalText) {
      line.textContent += character;

      await new Promise((resolve) => {
        setTimeout(resolve, 19);
      });
    }

    await new Promise((resolve) => {
      setTimeout(resolve, 450);
    });
  }
}

document.getElementById("letterNextBtn").addEventListener("click", () => {
  playSound(flipSound);
  showPage(3);
});


// 7. PAGE THREE — GIFT SHOP

const christmasGift = document.getElementById("christmasGift");
const giftVideoWrapper = document.getElementById("giftVideo");

const christmasVideo = document.getElementById("christmasVideo");
const giftNextBtn = document.getElementById("giftNextBtn");

let giftOpened = false;

christmasGift.addEventListener("click", async () => {
  if (giftOpened) return;

  giftOpened = true;

  playSound(giftSound);

  christmasGift.classList.add("opened");

  setTimeout(async () => {
    christmasGift.classList.add("hidden");
    giftVideoWrapper.classList.remove("hidden");

    if (christmasVideo) {
      try {
        await christmasVideo.play();
      } catch (error) {
        console.log(
          "Autoplay was blocked. The visitor can press play manually.",
          error
        );
      }
    }

    giftNextBtn.classList.remove("hidden");

  }, 700);
});

giftNextBtn.addEventListener("click", () => {
  if (christmasVideo) {
    christmasVideo.pause();
  }

  playSound(flipSound);
  showPage(4);
});


// 8. PAGE FOUR — MEMORY HALL

const memoryForm = document.getElementById("memoryForm");
const memoryName = document.getElementById("memoryName");
const memoryPhoto = document.getElementById("memoryPhoto");
const memoryBoard = document.getElementById("memoryBoard");
const memoryStatus = document.getElementById("memoryStatus");
const memorySubmitBtn = document.getElementById("memorySubmitBtn");

async function loadMemories() {
  memoryBoard.innerHTML = `
    <p class="empty-message">Loading our little memories...</p>
  `;

  const { data, error } = await supabaseClient
    .from("memories")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Memory loading error:", error);

    memoryBoard.innerHTML = `
      <p class="empty-message">
        Our memories could not be loaded.
        Please try refreshing the page.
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

    const card = document.createElement("article");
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


memoryForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = memoryName.value.trim();
  const photo = memoryPhoto.files[0];

  if (!name || !photo) {
    memoryStatus.textContent = "Please complete both fields.";
    return;
  }

  if (!photo.type.startsWith("image/")) {
    memoryStatus.textContent = "Please choose an image file.";
    return;
  }

  if (photo.size > 5 * 1024 * 1024) {
    memoryStatus.textContent = "Your photo must be smaller than 5 MB.";
    return;
  }

  memorySubmitBtn.disabled = true;
  memorySubmitBtn.textContent = "Uploading...";
  memoryStatus.textContent = "Saving your lovely memory...";

  const safeName = photo.name.replace(/[^a-zA-Z0-9._-]/g, "_");

  const imagePath =
    `${Date.now()}-${Math.random().toString(36).slice(2)}-${safeName}`;

  try {
    const { error: uploadError } = await supabaseClient
      .storage
      .from("christmas-memories")
      .upload(imagePath, photo, {
        cacheControl: "3600",
        upsert: false
      });

    if (uploadError) throw uploadError;

    const { error: insertError } = await supabaseClient
      .from("memories")
      .insert([
        {
          name: name,
          image_path: imagePath
        }
      ]);

    if (insertError) {
      await supabaseClient
        .storage
        .from("christmas-memories")
        .remove([imagePath]);

      throw insertError;
    }

    memoryStatus.textContent = "Your memory has been added! ♡";

    memoryForm.reset();

    await loadMemories();

  } catch (error) {
    console.error("Memory submission error:", error);

    memoryStatus.textContent =
      "Something went wrong. Please try again.";
  } finally {
    memorySubmitBtn.disabled = false;
    memorySubmitBtn.textContent = "Add My Memory";
  }
});


document.getElementById("memoryNextBtn").addEventListener("click", () => {
  playSound(flipSound);
  showPage(5);
});


// 9. PAGE FIVE — CHRISTMAS WISH TREE

const wishForm = document.getElementById("wishForm");
const wishName = document.getElementById("wishName");
const wishMessage = document.getElementById("wishMessage");

const wishStatus = document.getElementById("wishStatus");
const wishSubmitBtn = document.getElementById("wishSubmitBtn");

const ornamentBoard = document.getElementById("ornamentBoard");
const wishCount = document.getElementById("wishCount");

const wishPopup = document.getElementById("wishPopup");
const popupName = document.getElementById("popupName");
const popupMessage = document.getElementById("popupMessage");
const closeWishPopup = document.getElementById("closeWishPopup");


async function loadWishes() {
  ornamentBoard.innerHTML = "";

  const { data, error } = await supabaseClient
    .from("wishes")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Wish loading error:", error);

    wishCount.textContent =
      "Our wishes could not be loaded. Please refresh.";

    return;
  }

  if (!data || data.length === 0) {
    wishCount.textContent =
      "A tree waiting to be filled with wishes.";

    return;
  }

  wishCount.textContent =
    `${data.length} little wish${data.length === 1 ? "" : "es"} on our tree ♡`;

  data.forEach((wish, index) => {
    const ornament = document.createElement("button");

    ornament.type = "button";
    ornament.className = "wish-ornament";
    ornament.textContent = wish.name;

    const positions = [
      { left: "43%", top: "5%" },
      { left: "20%", top: "20%" },
      { left: "65%", top: "22%" },
      { left: "37%", top: "35%" },
      { left: "75%", top: "42%" },
      { left: "15%", top: "47%" },
      { left: "48%", top: "55%" },
      { left: "30%", top: "70%" },
      { left: "67%", top: "72%" },
      { left: "48%", top: "85%" }
    ];

    const position = positions[index % positions.length];

    ornament.style.left = position.left;
    ornament.style.top = position.top;

    ornament.addEventListener("click", () => {
      popupName.textContent = wish.name;
      popupMessage.textContent = wish.message;

      wishPopup.classList.remove("hidden");
    });

    ornamentBoard.appendChild(ornament);
  });
}


wishForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = wishName.value.trim();
  const message = wishMessage.value.trim();

  if (!name || !message) {
    wishStatus.textContent = "Please write your name and wish.";
    return;
  }

  wishSubmitBtn.disabled = true;
  wishSubmitBtn.textContent = "Adding your wish...";
  wishStatus.textContent = "Hanging your little wish...";

  try {
    const { error } = await supabaseClient
      .from("wishes")
      .insert([
        {
          name: name,
          message: message
        }
      ]);

    if (error) throw error;

    wishStatus.textContent = "Your wish is now on our tree! ♡";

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


// CLOSE WISH POPUP

closeWishPopup.addEventListener("click", () => {
  wishPopup.classList.add("hidden");
});

wishPopup.addEventListener("click", (event) => {
  if (event.target === wishPopup) {
    wishPopup.classList.add("hidden");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    wishPopup.classList.add("hidden");
  }
});


document.getElementById("wishNextBtn").addEventListener("click", () => {
  playSound(flipSound);
  showPage(6);
});


// 10. SNOWFALL EFFECT

function createSnowfall() {
  const snowfall = document.getElementById("snowfall");

  if (!snowfall) return;

  for (let i = 0; i < 45; i++) {
    const snowflake = document.createElement("span");

    snowflake.className = "snowflake";

    snowflake.style.left = `${Math.random() * 100}%`;
    snowflake.style.animationDuration = `${6 + Math.random() * 9}s`;
    snowflake.style.animationDelay = `${Math.random() * 10}s`;
    snowflake.style.opacity = `${0.3 + Math.random() * 0.7}`;
    snowflake.style.width = `${2 + Math.random() * 4}px`;
    snowflake.style.height = snowflake.style.width;

    snowfall.appendChild(snowflake);
  }
}


// 11. INITIALIZE WEBSITE

function initializeWebsite() {
  createSnowfall();

  showPage(1);

  console.log(
    "A Christmas to Remember — The Crawfords ♡"
  );
}

initializeWebsite();
