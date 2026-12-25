
/* =================================
   A CHRISTMAS TO REMEMBER
   Charmaine & Beyo
================================= */

// PERSONALIZED RECIPIENT
const params = new URLSearchParams(window.location.search);

const recipientName = params.get("to") || "Christmas Darling";

document.getElementById("recipient").textContent = recipientName;


// AUDIO ELEMENTS
const bgMusic = document.getElementById("bgMusic");
const giftSound = document.getElementById("giftSound");
const flipSound = document.getElementById("flipSound");

bgMusic.volume = 0.35;
giftSound.volume = 0.7;
flipSound.volume = 0.5;


// PLAY SOUND SAFELY
function playSound(audio) {
  audio.currentTime = 0;

  audio.play().catch(error => {
    console.log("Audio playback requires interaction.");
  });
}


// OPEN CHRISTMAS LETTER
function openLetter() {

  bgMusic.play().catch(error => {
    console.log("Music playback unavailable.");
  });

  nextPage(2);
}


// PAGE NAVIGATION
function nextPage(pageNumber) {

  playSound(flipSound);

  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const targetPage = document.getElementById("page" + pageNumber);

  if (targetPage) {
    targetPage.classList.add("active");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
}


// OPEN CHRISTMAS GIFT
function openGift() {

  const videoContainer = document.getElementById("giftVideo");

  if (!videoContainer.hidden) {
    return;
  }

  playSound(giftSound);

  videoContainer.hidden = false;

  const video = videoContainer.querySelector("video");

  video.play().catch(error => {
    console.log("Press play to watch your gift.");
  });
}


// PAUSE VIDEO WHEN LEAVING GIFT PAGE
document.querySelectorAll(".page").forEach(page => {

  page.addEventListener("click", function() {

    if (page.id !== "page3") {
      const video = document.querySelector("#giftVideo video");

      if (video) {
        video.pause();
      }
    }

  });

});


// WELCOME MESSAGE
console.log(
  "A little Christmas surprise from Charmaine & Beyo. ♡"
);
