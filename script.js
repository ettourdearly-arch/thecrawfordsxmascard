
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600&display=swap');

/* ========================================
   CUSTOM FONTS
======================================== */

@font-face {
  font-family: "Miss Fajardose";
  src: url("./MissFajardose-Regular.ttf") format("truetype");
  font-display: swap;
}

@font-face {
  font-family: "Pine Words";
  src: url("./pine-words.regular.ttf") format("truetype");
  font-display: swap;
}

@font-face {
  font-family: "Priestacy";
  src: url("./priestacy.otf") format("opentype");
  font-display: swap;
}


/* ========================================
   ROOT & RESET
======================================== */

:root {
  --red: #8c2028;
  --deep-red: #64151d;
  --wine: #49151d;
  --cream: #fff8e9;
  --gold: #e6c27a;
  --soft-gold: #f7e5b8;
  --ink: #38211d;
  --white: #fffdf8;

  --display: "Miss Fajardose", cursive;
  --heading: "Priestacy", "Cormorant Garamond", serif;
  --small: "Pine Words", "DM Sans", sans-serif;
  --body: "Cormorant Garamond", serif;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  min-height: 100vh;
  color: var(--white);
  font-family: var(--body);
  background-color: #49151d;
  background-image: url("./main%20bg.jpeg");
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  overflow-x: hidden;
}

button,
input,
textarea {
  font: inherit;
}

button {
  cursor: pointer;
}

[hidden] {
  display: none !important;
}


/* ========================================
   BACKGROUND EFFECTS
======================================== */

body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    linear-gradient(
      180deg,
      rgba(38, 9, 14, 0.13),
      rgba(38, 9, 14, 0.22)
    );
}

#snowfall {
  position: fixed;
  inset: 0;
  z-index: 10;
  overflow: hidden;
  pointer-events: none;
}

.snowflake {
  position: absolute;
  top: -20px;
  color: rgba(255, 255, 255, 0.85);
  font-size: 10px;
  animation: snowfall linear infinite;
  text-shadow: 0 0 8px white;
}

@keyframes snowfall {
  to {
    transform: translate3d(35px, 110vh, 0);
  }
}


/* ========================================
   HEADER
======================================== */

.site-header {
  width: 100%;
  min-height: 90px;
  padding: 18px 7%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  z-index: 20;
  border-bottom: 1px solid rgba(255, 232, 183, 0.25);
  background: rgba(62, 13, 20, 0.22);
  backdrop-filter: blur(10px);
}

.site-brand {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.brand-small,
.eyebrow {
  font-family: var(--small);
  text-transform: uppercase;
  letter-spacing: 3px;
  font-size: 10px;
  color: var(--soft-gold);
}

.brand-title {
  font-family: var(--heading);
  font-size: 27px;
  color: var(--cream);
}

.music-toggle {
  color: var(--cream);
  border: 1px solid rgba(247, 229, 184, 0.6);
  background: rgba(255, 255, 255, 0.08);
  padding: 10px 17px;
  border-radius: 30px;
  font-family: var(--small);
  font-size: 11px;
  letter-spacing: 1px;
  transition: 0.3s ease;
}

.music-toggle:hover {
  background: var(--gold);
  color: var(--wine);
}


/* ========================================
   CHRISTMAS LIGHTS
======================================== */

.christmas-lights {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 28px;
  display: flex;
  justify-content: space-around;
  pointer-events: none;
  z-index: 30;
}

.christmas-bulb {
  width: 9px;
  height: 13px;
  border-radius: 50%;
  background: #f7d78b;
  box-shadow:
    0 0 7px #ffe7a8,
    0 0 16px rgba(255, 211, 114, 0.8);
  animation: bulbGlow 2s ease-in-out infinite alternate;
}

.christmas-bulb:nth-child(3n) {
  background: #d95a57;
  box-shadow: 0 0 14px #d95a57;
}

.christmas-bulb:nth-child(3n + 1) {
  background: #f8e9c2;
  box-shadow: 0 0 14px #fff0c7;
}

.christmas-bulb:nth-child(3n + 2) {
  background: #779a70;
  box-shadow: 0 0 14px #779a70;
}

@keyframes bulbGlow {
  from {
    opacity: 0.65;
    filter: brightness(0.8);
  }
  to {
    opacity: 1;
    filter: brightness(1.4);
  }
}


/* ========================================
   PAGE LAYOUT
======================================== */

main {
  width: 100%;
}

.page {
  display: none;
  min-height: calc(100vh - 145px);
  width: 100%;
  padding: 65px 20px 90px;
  animation: pageAppear 0.8s ease both;
}

.page.active {
  display: flex;
  justify-content: center;
  align-items: center;
}

@keyframes pageAppear {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.page-content {
  width: min(900px, 100%);
  text-align: center;
  margin: auto;
}

.eyebrow {
  margin-bottom: 22px;
  text-shadow: 0 0 12px rgba(255, 220, 154, 0.5);
}

.main-title,
.section-title {
  color: var(--cream);
  font-family: var(--heading);
  font-weight: 400;
  text-shadow: 0 3px 22px rgba(0, 0, 0, 0.23);
}

.main-title {
  font-size: clamp(55px, 9vw, 105px);
  line-height: 0.95;
  margin-bottom: 20px;
}

.section-title {
  font-size: clamp(40px, 6vw, 68px);
  margin-bottom: 16px;
}

.page-description {
  max-width: 550px;
  margin: 0 auto 35px;
  color: #fff5df;
  font-size: 20px;
  line-height: 1.5;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}


/* ========================================
   BUTTONS
======================================== */

.primary-button,
.secondary-button {
  border: 1px solid var(--gold);
  border-radius: 40px;
  padding: 13px 25px;
  font-family: var(--small);
  font-size: 12px;
  letter-spacing: 1px;
  transition: 0.3s ease;
  margin-top: 24px;
}

.primary-button {
  background: var(--cream);
  color: var(--deep-red);
}

.secondary-button {
  background: rgba(74, 18, 25, 0.35);
  color: var(--cream);
}

.primary-button:hover {
  background: var(--gold);
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
}

.secondary-button:hover {
  background: var(--cream);
  color: var(--deep-red);
  transform: translateY(-3px);
}

.primary-button span,
.secondary-button span {
  margin-left: 9px;
}


/* ========================================
   PAGE 1 — ENVELOPE
======================================== */

.post-office-content {
  padding-top: 20px;
}

.post-office-scene {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 310px;
  perspective: 1000px;
}

.envelope-scene {
  width: min(390px, 90vw);
  height: 245px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.envelope {
  position: relative;
  width: 340px;
  height: 215px;
  isolation: isolate;
  filter: drop-shadow(0 20px 28px rgba(28, 4, 8, 0.35));
}

.envelope-back {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: #a92e37;
  border-radius: 8px;
}

.envelope-letter {
  position: absolute;
  left: 7%;
  bottom: 5px;
  width: 86%;
  height: 180px;
  padding: 20px;
  background: #fff8e9;
  color: #6a2928;
  z-index: 2;
  border-radius: 3px;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: transform 1s ease 0.5s;
}

.letter-preview p {
  font-family: var(--heading);
  font-size: 29px;
}

.letter-preview span {
  font-family: var(--small);
  font-size: 10px;
  letter-spacing: 1px;
}

.envelope-front {
  position: absolute;
  inset: 0;
  z-index: 4;
  background: #8d202a;
  clip-path: polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%);
  border-radius: 8px;
}

.envelope-front::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.08),
    transparent 55%
  );
}

.envelope-flap {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 115px;
  z-index: 5;
  background: #b63842;
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  transform-origin: top center;
  transition: transform 0.8s ease;
  backface-visibility: hidden;
}

.wax-seal {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -20%);
  z-index: 7;
  width: 53px;
  height: 53px;
  border-radius: 50%;
  border: 2px solid #e5a7a0;
  background: radial-gradient(circle at 35% 30%, #d75c60, #7d1822 75%);
  color: #f9dfaa;
  font-size: 23px;
  box-shadow:
    0 4px 10px rgba(0, 0, 0, 0.25),
    0 0 18px rgba(230, 194, 122, 0.2);
  transition: 0.4s ease;
}

.wax-seal:hover {
  transform: translate(-50%, -20%) scale(1.12);
}

.envelope.seal-pressed .wax-seal {
  opacity: 0;
  transform: translate(-50%, -20%) scale(1.7);
  pointer-events: none;
}

.envelope.opened .envelope-flap {
  transform: rotateX(180deg);
  z-index: 1;
}

.envelope.opened .envelope-letter {
  z-index: 6;
  transform: translateY(-145px);
}

.envelope-hint,
.gift-hint {
  color: var(--soft-gold);
  font-family: var(--small);
  font-size: 12px;
  letter-spacing: 1px;
  margin-top: 4px;
}


/* ========================================
   PAGE 2 — LETTER
======================================== */

.letter-content {
  max-width: 760px;
}

.letter-paper {
  position: relative;
  max-width: 650px;
  margin: 35px auto 10px;
  padding: clamp(28px, 6vw, 60px);
  background:
    linear-gradient(135deg, #fffaf0, #f3e5ca);
  color: var(--ink);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.24);
  text-align: left;
  border: 1px solid rgba(255, 255, 255, 0.6);
}

.letter-decoration {
  text-align: center;
  color: #ad7a45;
  font-size: 28px;
  margin-bottom: 20px;
}

.letter-greeting,
.letter-signoff {
  font-size: 21px;
  margin-bottom: 20px;
}

.letter-body {
  font-size: 19px;
  line-height: 1.8;
}

.letter-body p {
  margin-bottom: 18px;
}

.letter-signoff {
  margin-top: 25px;
}

.letter-signature {
  font-family: var(--heading);
  color: #8d202a;
  font-size: 38px;
}


/* ========================================
   PAGE 3 — GIFT SHOP
======================================== */

.gift-scene {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 260px;
}

.christmas-gift {
  position: relative;
  width: 190px;
  height: 200px;
  border: 0;
  background: transparent;
  transition: transform 0.3s ease;
  filter: drop-shadow(0 18px 22px rgba(0, 0, 0, 0.25));
}

.christmas-gift:hover {
  transform: translateY(-7px) rotate(-2deg);
}

.gift-box {
  position: absolute;
  bottom: 15px;
  left: 15px;
  width: 160px;
  height: 125px;
  background: linear-gradient(135deg, #bd3540, #791923);
  border: 1px solid #e2ad68;
  border-radius: 5px;
}

.gift-ribbon {
  position: absolute;
  top: 0;
  left: 65px;
  width: 30px;
  height: 100%;
  background: linear-gradient(90deg, #e6c27a, #f8e6b4, #d1a452);
}

.gift-lid {
  position: absolute;
  z-index: 2;
  left: 5px;
  top: 45px;
  width: 180px;
  height: 35px;
  background: linear-gradient(135deg, #d34c55, #8e202a);
  border: 1px solid #e6c27a;
  border-radius: 5px;
  transition: transform 0.7s ease;
}

.gift-bow {
  position: absolute;
  z-index: 3;
  top: 0;
  left: 72px;
  color: #f6d994;
  font-size: 40px;
}

.christmas-gift.gift-opening .gift-lid {
  transform: translate(35px, -65px) rotate(18deg);
}

.christmas-gift.gift-opening {
  transform: scale(0.9);
}

.gift-video-wrap {
  max-width: 650px;
  margin: 25px auto;
}

.gift-video-wrap video {
  width: 100%;
  max-height: 480px;
  border-radius: 8px;
  border: 5px solid rgba(255, 242, 210, 0.8);
  background: #16090b;
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.3);
}

.video-caption {
  color: var(--soft-gold);
  font-size: 20px;
  margin-bottom: 15px;
}


/* ========================================
   PAGE 4 — MEMORY HALL
======================================== */

.memory-board {
  width: 100%;
  min-height: 210px;
  padding: 25px;
  margin: 30px auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
  background: rgba(55, 13, 20, 0.35);
  border: 1px solid rgba(247, 229, 184, 0.35);
  border-radius: 8px;
  backdrop-filter: blur(8px);
}

.memory-empty {
  grid-column: 1 / -1;
  display: grid;
  place-content: center;
  gap: 10px;
  min-height: 150px;
  color: var(--soft-gold);
}

.memory-empty span {
  font-size: 30px;
}

.memory-card {
  padding: 10px;
  background: #fff8e9;
  color: var(--ink);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  transform: rotate(-1deg);
}

.memory-card:nth-child(even) {
  transform: rotate(1.5deg);
}

.memory-card img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.memory-card p {
  padding: 10px 4px 3px;
  font-size: 17px;
}

.memory-upload,
.wish-form {
  width: min(450px, 100%);
  margin: 25px auto;
  padding: 25px;
  background: rgba(58, 13, 19, 0.42);
  border: 1px solid rgba(247, 229, 184, 0.3);
  border-radius: 8px;
  text-align: left;
  backdrop-filter: blur(9px);
}

.memory-upload label,
.wish-form label {
  display: block;
  color: var(--soft-gold);
  font-family: var(--small);
  font-size: 11px;
  letter-spacing: 1px;
  margin: 13px 0 8px;
}

.memory-upload input,
.wish-form input,
.wish-form textarea {
  display: block;
  width: 100%;
  padding: 12px;
  color: var(--ink);
  background: #fff9ec;
  border: 1px solid #d9bd88;
  border-radius: 4px;
  outline: none;
  font-family: var(--body);
  font-size: 17px;
}

.memory-upload input[type="file"] {
  font-size: 12px;
}

.wish-form textarea {
  resize: vertical;
}

.memory-upload .primary-button,
.wish-form .primary-button {
  display: block;
  margin: 22px auto 0;
}

.small-note {
  color: rgba(255, 245, 223, 0.8);
  font-family: var(--small);
  font-size: 10px;
  letter-spacing: 0.5px;
  margin-top: 12px;
}


/* ========================================
   PAGE 5 — WISH TREE
======================================== */

.wish-tree-scene {
  display: flex;
  justify-content: center;
  margin: 30px auto 10px;
}

.tree-container {
  position: relative;
  width: min(440px, 90vw);
  min-height: 400px;
}

.tree-art {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 12px 22px rgba(0, 0, 0, 0.25));
}

.ornament-board {
  position: absolute;
  inset: 10% 12% 12%;
  pointer-events: none;
}

.wish-ornament {
  position: absolute;
  width: 25px;
  height: 25px;
  border: 1px solid rgba(255, 231, 180, 0.9);
  border-radius: 50%;
  background: radial-gradient(circle at 30% 25%, #ffe6a3, #a52b35 70%);
  color: white;
  font-size: 12px;
  box-shadow:
    0 0 10px rgba(255, 215, 132, 0.8),
    inset -3px -3px 5px rgba(0, 0, 0, 0.2);
  pointer-events: auto;
  display: grid;
  place-items: center;
  animation: ornamentTwinkle 2s ease-in-out infinite alternate;
  transition: transform 0.25s ease;
}

.wish-ornament:hover {
  transform: scale(1.3);
}

@keyframes ornamentTwinkle {
  from {
    box-shadow: 0 0 5px rgba(255, 215, 132, 0.4);
  }
  to {
    box-shadow: 0 0 16px rgba(255, 215, 132, 0.9);
  }
}

.wish-count {
  color: var(--soft-gold);
  font-family: var(--small);
  font-size: 12px;
  letter-spacing: 1px;
  margin: 15px auto;
}


/* ========================================
   WISH POPUP
======================================== */

.wish-popup {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(25, 5, 9, 0.7);
  backdrop-filter: blur(7px);
  display: grid;
  place-items: center;
  padding: 20px;
}

.wish-popup-card {
  position: relative;
  width: min(420px, 100%);
  padding: 45px 30px;
  color: var(--ink);
  background: #fff8e9;
  border: 1px solid var(--gold);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.wish-popup-card .eyebrow {
  color: #93612d;
}

.wish-popup-card h3 {
  font-family: var(--heading);
  font-size: 36px;
  margin: 15px 0;
  color: var(--deep-red);
}

.wish-popup-card #popupMessage {
  font-size: 20px;
  line-height: 1.6;
}

.popup-close {
  position: absolute;
  top: 10px;
  right: 15px;
  border: 0;
  background: transparent;
  color: var(--deep-red);
  font-size: 28px;
}


/* ========================================
   PAGE 6 — CLOSING
======================================== */

.closing-content {
  max-width: 750px;
}

.family-photo-frame {
  width: min(520px, 90%);
  margin: 30px auto;
  padding: 12px;
  background: linear-gradient(135deg, #f9e5b5, #a8753d, #f7e5b8);
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.3);
  transform: rotate(-1deg);
}

.family-photo {
  display: block;
  width: 100%;
  height: auto;
  max-height: 480px;
  object-fit: cover;
  border: 5px solid #fff8e9;
}

.closing-message {
  max-width: 600px;
  margin: 30px auto;
  color: var(--cream);
  font-size: 21px;
  line-height: 1.7;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
}

.closing-message p {
  margin-bottom: 15px;
}

.closing-signature {
  margin-top: 25px;
}

.closing-message h3 {
  font-family: var(--heading);
  font-size: 45px;
  font-weight: 400;
  color: var(--soft-gold);
}

.final-greeting {
  margin-top: 35px;
  font-family: var(--heading);
  font-size: clamp(35px, 6vw, 55px);
  color: var(--soft-gold);
}


/* ========================================
   PAGE NAVIGATION
======================================== */

.page-navigation {
  position: fixed;
  right: 25px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 40;
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.page-dot {
  width: 9px;
  height: 9px;
  padding: 0;
  border: 1px solid var(--soft-gold);
  border-radius: 50%;
  background: transparent;
  transition: 0.3s ease;
}

.page-dot.active {
  background: var(--soft-gold);
  box-shadow: 0 0 12px var(--gold);
  transform: scale(1.3);
}


/* ========================================
   FOOTER
======================================== */

.site-footer {
  position: relative;
  z-index: 20;
  text-align: center;
  padding: 18px;
  color: rgba(255, 240, 210, 0.8);
  font-family: var(--small);
  font-size: 10px;
  letter-spacing: 1px;
  background: rgba(48, 10, 15, 0.2);
}


/* ========================================
   RESPONSIVE
======================================== */

@media (max-width: 650px) {

  .site-header {
    min-height: 75px;
    padding: 14px 5%;
  }

  .brand-small {
    font-size: 8px;
    letter-spacing: 1.5px;
  }

  .brand-title {
    font-size: 21px;
  }

  .music-toggle {
    padding: 8px 12px;
    font-size: 10px;
  }

  .page {
    padding: 50px 18px 85px;
  }

  .page-description {
    font-size: 17px;
  }

  .main-title {
    font-size: 65px;
  }

  .section-title {
    font-size: 43px;
  }

  .envelope {
    transform: scale(0.85);
  }

  .letter-paper {
    padding: 28px 22px;
  }

  .letter-body {
    font-size: 17px;
  }

  .page-navigation {
    right: 10px;
    gap: 10px;
  }

  .page-dot {
    width: 7px;
    height: 7px;
  }

  .memory-board {
    padding: 15px;
  }

  .tree-container {
    width: min(360px, 88vw);
  }

  .closing-message {
    font-size: 18px;
  }

}
