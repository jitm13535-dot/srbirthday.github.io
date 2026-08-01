// ==========================================================================
// CONFIGURATION & CONSTANTS
// ==========================================================================
const SECRET_PASSWORD = "SAYONI 5276";
const GIFT_ALERT_MESSAGE = "Happy Birthday Sayoni (Sundaari Double Battery)! May your smile always remain beautiful ✨. I Love You Forever ❤️.";

// ==========================================================================
// MUSIC CONTROL LOGIC
// ==========================================================================
function playMusic() {
  const bgMusic = document.getElementById("bgMusic");
  const musicBtn = document.getElementById("musicToggleBtn");

  if (bgMusic) {
    bgMusic.volume = 0.8;
    const playPromise = bgMusic.play();

    if (playPromise !== undefined) {
      playPromise.then(() => {
        if (musicBtn) {
          musicBtn.classList.remove("hidden");
          musicBtn.classList.add("playing");
          musicBtn.innerText = "🎵";
        }
      }).catch(err => {
        console.log("Autoplay restriction hit. Adding click listener:", err);
        // User interaction backup for audio
        document.body.addEventListener('click', function startAudioOnUserInteraction() {
          bgMusic.play();
          if (musicBtn) {
            musicBtn.classList.remove("hidden");
            musicBtn.classList.add("playing");
            musicBtn.innerText = "🎵";
          }
        }, { once: true });
      });
    }
  }
}

function toggleMusic() {
  const bgMusic = document.getElementById("bgMusic");
  const musicBtn = document.getElementById("musicToggleBtn");

  if (!bgMusic) return;

  if (bgMusic.paused) {
    bgMusic.play();
    if (musicBtn) {
      musicBtn.classList.add("playing");
      musicBtn.innerText = "🎵";
    }
  } else {
    bgMusic.pause();
    if (musicBtn) {
      musicBtn.classList.remove("playing");
      musicBtn.innerText = "🔇";
    }
  }
}

// ==========================================================================
// PASSWORD PROTECTION LOGIC
// ==========================================================================
function unlockWebsite(event) {
  event.preventDefault();
  
  const inputElement = document.getElementById("passwordInput");
  const errorMessage = document.getElementById("errorMessage");
  const modal = document.getElementById("passwordModal");
  const mainContent = document.getElementById("mainContent");

  const enteredPassword = inputElement.value ? inputElement.value.trim().toUpperCase() : "";

  // Validate Password (Case-insensitive Exact Match)
  if (enteredPassword === SECRET_PASSWORD.toUpperCase()) {
    // Hide password overlay with smooth fade out
    modal.style.opacity = "0";
    modal.style.visibility = "hidden";

    // Reveal main website content
    setTimeout(() => {
      modal.style.display = "none";
      mainContent.classList.remove("content-hidden");
      mainContent.classList.add("content-show");
      
      // Initialize Background Effects & Audio
      createFloatingHearts();
      playMusic();

      // Start Love Strings Canvas Animation if available
      if (typeof window.initLoveStrings === "function") {
        window.initLoveStrings();
      }
    }, 500);
  } else {
    // Show error message & Shake Input
    if (errorMessage) errorMessage.style.display = "block";
    if (inputElement) {
      inputElement.style.borderColor = "#ff4d6d";
      inputElement.classList.add("shake");
      setTimeout(() => {
        inputElement.classList.remove("shake");
      }, 500);
    }
  }
}

// ==========================================================================
// GIFT BOX INTERACTION
// ==========================================================================
function openGift() {
  const alertOverlay = document.getElementById("customAlert");
  const alertText = document.getElementById("alertMessage");

  if (alertText) alertText.textContent = GIFT_ALERT_MESSAGE;
  if (alertOverlay) alertOverlay.classList.remove("hidden");
}

function closeAlert() {
  const alertOverlay = document.getElementById("customAlert");
  if (alertOverlay) alertOverlay.classList.add("hidden");
}

// ==========================================================================
// LETTER REVEAL LOGIC
// ==========================================================================
function toggleLetter() {
  const letterSection = document.getElementById("letterSection");
  const openBtn = document.getElementById("openHeartBtn");

  if (!letterSection) return;

  const isHidden = letterSection.classList.contains("hidden");

  if (isHidden) {
    letterSection.classList.remove("hidden");
    if (openBtn) openBtn.innerHTML = '<span class="icon">💖</span> Close Letter';
    
    // Smooth scroll down to letter section
    setTimeout(() => {
      letterSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
  } else {
    letterSection.classList.add("hidden");
    if (openBtn) openBtn.innerHTML = '<span class="icon">💖</span> Open My Heart';
  }
}

// ==========================================================================
// FLOATING HEARTS ANIMATION EFFECT
// ==========================================================================
function createFloatingHearts() {
  const container = document.getElementById("heartsContainer");
  if (!container) return;

  const heartSymbols = ["❤️", "💖", "🌸", "✨", "💕"];

  setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("floating-heart");
    heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    
    // Randomize positioning & size
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 4 + "s";
    heart.style.fontSize = Math.random() * 15 + 15 + "px";
    
    container.appendChild(heart);

    // Remove heart element after animation completes
    setTimeout(() => {
      heart.remove();
    }, 7000);
  }, 600);
}

// Dynamically add keyframe animations for shake and float effects
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%, 60% { transform: translateX(-8px); }
    40%, 80% { transform: translateX(8px); }
  }
  .shake { animation: shake 0.4s ease-in-out; }

  .floating-heart {
    position: fixed;
    bottom: -20px;
    z-index: 0;
    pointer-events: none;
    opacity: 0.7;
    animation: floatUp linear forwards;
  }

  @keyframes floatUp {
    0% {
      transform: translateY(0) rotate(0deg);
      opacity: 1;
    }
    100% {
      transform: translateY(-100vh) rotate(360deg);
      opacity: 0;
    }
  }
`;
document.head.appendChild(styleSheet);

// ==========================================================================
// LIVE BIRTHDAY COUNTDOWN LOGIC
// ==========================================================================
function startBirthdayCountdown() {
  // Target Date: August 2, 2026 00:00:00
  const targetDate = new Date("August 2, 2026 00:00:00").getTime();

  const timer = setInterval(() => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      clearInterval(timer);
      const container = document.getElementById("countdownContainer");
      if (container) {
        container.innerHTML = "<h3 style='color: #ff758f; font-size: 1.4rem;'>🎉 Happy Birthday Sayoni! 🎂</h3>";
      }
      return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    const dElem = document.getElementById("days");
    const hElem = document.getElementById("hours");
    const mElem = document.getElementById("minutes");
    const sElem = document.getElementById("seconds");

    if (dElem && hElem && mElem && sElem) {
      dElem.innerText = days < 10 ? "0" + days : days;
      hElem.innerText = hours < 10 ? "0" + hours : hours;
      mElem.innerText = minutes < 10 ? "0" + minutes : minutes;
      sElem.innerText = seconds < 10 ? "0" + seconds : seconds;
    }
  }, 1000);
}

// Automatically start countdown timer on script load
startBirthdayCountdown();