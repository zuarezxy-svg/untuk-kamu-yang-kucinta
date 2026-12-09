const intro = document.querySelector("#intro");
const mainContent = document.querySelector("#mainContent");
const mainHeading = document.querySelector("#home h1");
const introFlowers = document.querySelector("#introFlowers");
const introLeaves = document.querySelector("#introLeaves");
const bloomShower = document.querySelector("#bloomShower");
const enterButton = document.querySelector("#enterSite");
const letterButton = document.querySelector("#letterButton");
const closeLetterButton = document.querySelector("#closeLetter");
const loveNote = document.querySelector("#loveNote");
const photoInput = document.querySelector("#photoInput");
const photoPreview = document.querySelector("#photoPreview");
const photoPlaceholder = document.querySelector("#photoPlaceholder");
const photoError = document.querySelector("#photoError");
const musicToggle = document.querySelector("#musicToggle");
const musicLabel = document.querySelector("#musicLabel");
const musicStatus = document.querySelector("#musicStatus");
const backgroundMusic = document.querySelector("#backgroundMusic");
const memoryGallery = document.querySelector("#memoryGallery");
const memoryGallerySet = document.querySelector("#memoryGallerySet");
const galleryViewport = document.querySelector("#galleryViewport");

const flowerImages = [
  "download-removebg-preview.png",
  "download__1_-removebg-preview.png",
  "download__2_-removebg-preview.png",
  "all_credits_to_op__dm_for_removal__𐙚______-removebg-preview.png",
];
const leafImages = ["daun.png", "daun1.png", "daun2.png"];
let introFinished = false;
let currentPhotoUrl = "";
let photoSelectionId = 0;
let letterRevealTimer = 0;
let musicStartTimer = 0;
let musicStartFailed = false;

function updateGalleryMotion() {
  memoryGallery.querySelectorAll(".memory-gallery-set--clone").forEach((clone) => clone.remove());

  const setWidth = memoryGallerySet.getBoundingClientRect().width;
  const viewportWidth = galleryViewport.clientWidth;
  const gap = Number.parseFloat(window.getComputedStyle(memoryGallery).columnGap) || 0;
  const travel = setWidth + gap;

  if (!setWidth || !viewportWidth) {
    memoryGallery.classList.remove("is-moving");
    return;
  }

  const cloneCount = Math.max(1, Math.ceil(viewportWidth / travel));
  for (let index = 0; index < cloneCount; index += 1) {
    const clone = memoryGallerySet.cloneNode(true);
    clone.removeAttribute("id");
    clone.classList.add("memory-gallery-set--clone");
    clone.setAttribute("aria-hidden", "true");
    clone.querySelectorAll(".romantic-reveal").forEach((element) => {
      element.classList.remove("romantic-reveal", "is-revealed");
    });
    clone.querySelectorAll("[id]").forEach((element) => element.removeAttribute("id"));
    memoryGallery.append(clone);
  }

  memoryGallery.style.setProperty("--gallery-travel", `${travel}px`);
  memoryGallery.classList.add("is-moving");
}

function revealRomanticElements() {
  const elements = document.querySelectorAll(".romantic-reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach((element) => observer.observe(element));
}

function addFallingParticles(container, images, count, className, sizeRange) {
  for (let index = 0; index < count; index += 1) {
    const particle = document.createElement("img");
    const duration = 8 + Math.random() * 10;

    particle.className = className;
    particle.src = images[index % images.length];
    particle.alt = "";
    particle.draggable = false;
    particle.style.left = `${Math.random() * 96}%`;
    particle.style.width = `${sizeRange[0] + Math.random() * (sizeRange[1] - sizeRange[0])}px`;
    particle.style.setProperty("--duration", `${duration}s`);
    particle.style.setProperty("--delay", `${-Math.random() * duration}s`);
    particle.style.setProperty("--drift", `${Math.round(Math.random() * 180 - 90)}px`);
    particle.style.setProperty("--rotation", `${Math.round(Math.random() * 520 - 260)}deg`);
    particle.style.setProperty("--opacity", `${0.52 + Math.random() * 0.38}`);
    container.append(particle);
  }
}

function finishIntro() {
  if (introFinished) {
    return;
  }

  introFinished = true;
  intro.classList.add("is-leaving");
  mainContent.classList.add("is-visible");
  mainContent.setAttribute("aria-hidden", "false");
  mainContent.inert = false;
  revealRomanticElements();
  mainHeading.focus({ preventScroll: true });
  window.setTimeout(() => {
    intro.remove();
  }, 950);
}

function createBloomShower() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const centerX = width / 2;
  const centerY = height / 2;
  const flowersPerSide = 12;

  for (let side = 0; side < 2; side += 1) {
    for (let index = 0; index < flowersPerSide; index += 1) {
      const flower = document.createElement("img");
      const startX = Math.random() * width;
      const startY = side === 0 ? -55 : height + 55;
      const angle = (Math.PI * 2 * (index + side * flowersPerSide)) / (flowersPerSide * 2);
      const distance = Math.hypot(width, height) * (0.55 + Math.random() * 0.3);

      flower.className = "bloom-shower-flower";
      flower.src = flowerImages[(index + side * flowersPerSide) % flowerImages.length];
      flower.alt = "";
      flower.draggable = false;
      flower.style.left = `${startX}px`;
      flower.style.top = `${startY}px`;
      flower.style.width = `${34 + Math.random() * 48}px`;
      flower.style.setProperty("--center-x", `${centerX - startX}px`);
      flower.style.setProperty("--center-y", `${centerY - startY}px`);
      flower.style.setProperty("--burst-x", `${Math.cos(angle) * distance}px`);
      flower.style.setProperty("--burst-y", `${Math.sin(angle) * distance}px`);
      flower.style.setProperty("--rotation", `${Math.round(Math.random() * 540 - 270)}deg`);
      flower.style.setProperty("--delay", `${Math.round(Math.random() * 280)}ms`);
      bloomShower.append(flower);
    }
  }
}

function enterGarden() {
  if (introFinished || intro.classList.contains("is-entering")) {
    return;
  }

  if (backgroundMusic.paused) {
    startMusic();
  }

  createBloomShower();
  intro.classList.add("is-entering");
  enterButton.disabled = true;
  enterButton.querySelector("span:first-child").textContent = "Bunga-bunga sedang mekar...";
  window.setTimeout(finishIntro, 3600);
}

function showSelectedPhoto() {
  const selectionId = ++photoSelectionId;
  const [file] = photoInput.files;

  if (!file) {
    return;
  }

  if (!file.type.startsWith("image/")) {
    photoError.textContent = "Pilih file gambar untuk bingkai fotonya.";
    return;
  }

  const nextPhotoUrl = URL.createObjectURL(file);
  const image = new Image();

  image.onload = () => {
    if (selectionId !== photoSelectionId) {
      URL.revokeObjectURL(nextPhotoUrl);
      return;
    }

    if (currentPhotoUrl) {
      URL.revokeObjectURL(currentPhotoUrl);
    }

    currentPhotoUrl = nextPhotoUrl;
    photoPreview.src = currentPhotoUrl;
    photoPreview.hidden = false;
    photoPlaceholder.hidden = true;
    photoError.textContent = "";
  };

  image.onerror = () => {
    URL.revokeObjectURL(nextPhotoUrl);
    if (selectionId === photoSelectionId) {
      photoError.textContent = "Foto ini tidak dapat dibuka. Coba pilih gambar lain.";
    }
  };

  image.src = nextPhotoUrl;
}

function updateMusicButton() {
  const isPlaying = !backgroundMusic.paused;
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.setAttribute("aria-label", isPlaying ? "Jeda lagu About You" : "Putar lagu About You");
  musicLabel.textContent = isPlaying ? "Jeda lagu" : "Putar lagu";
}

function failMusic(message) {
  window.clearTimeout(musicStartTimer);
  musicStartFailed = true;
  backgroundMusic.pause();
  updateMusicButton();
  musicStatus.textContent = message;
  musicStatus.classList.add("is-error");
}

function startMusic({ silentFailure = false } = {}) {
  musicStartFailed = false;
  musicStatus.textContent = "Memuat lagu...";
  musicStatus.classList.remove("is-error");
  window.clearTimeout(musicStartTimer);
  musicStartTimer = window.setTimeout(() => {
    if (!backgroundMusic.paused && backgroundMusic.readyState < 3 && backgroundMusic.currentTime === 0) {
      failMusic("Lagu belum termuat. Periksa file audio atau koneksi.");
    }
  }, 6000);

  backgroundMusic.play().catch(() => {
    if (silentFailure) {
      window.clearTimeout(musicStartTimer);
      musicStatus.textContent = "";
      musicStatus.classList.remove("is-error");
      return;
    }

    failMusic('Autoplay diblokir. Tekan "Putar lagu" untuk mencoba lagi.');
  });
}

function toggleMusic() {
  if (!backgroundMusic.paused) {
    window.clearTimeout(musicStartTimer);
    musicStartFailed = false;
    backgroundMusic.pause();
    return;
  }

  startMusic();
}

function setLetterOpen(isOpen) {
  window.clearTimeout(letterRevealTimer);
  letterButton.setAttribute("aria-expanded", String(isOpen));
  letterButton.querySelector("span:first-child").textContent = isOpen
    ? "Tutup surat kecilku"
    : "Buka surat kecilku";
  loveNote.setAttribute("aria-hidden", String(!isOpen));
  mainContent.inert = isOpen;

  if (!isOpen) {
    loveNote.classList.remove("is-open", "is-unfolded");
    window.requestAnimationFrame(() => {
      if (letterButton.getAttribute("aria-expanded") === "false") {
        letterButton.focus({ preventScroll: true });
      }
    });
    return;
  }

  loveNote.classList.add("is-open");
  loveNote.classList.remove("is-unfolded");
  window.setTimeout(() => {
    if (letterButton.getAttribute("aria-expanded") === "true") {
      loveNote.focus({ preventScroll: true });
    }
  }, 450);
  letterRevealTimer = window.setTimeout(() => {
    if (letterButton.getAttribute("aria-expanded") === "true") {
      loveNote.classList.add("is-unfolded");
      window.setTimeout(() => {
        if (letterButton.getAttribute("aria-expanded") === "true") {
          closeLetterButton.focus({ preventScroll: true });
        }
      }, 450);
    }
  }, 1950);
}

letterButton.addEventListener("click", () => {
  setLetterOpen(letterButton.getAttribute("aria-expanded") !== "true");
});
closeLetterButton.addEventListener("click", () => setLetterOpen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && letterButton.getAttribute("aria-expanded") === "true") {
    setLetterOpen(false);
  }
});

enterButton.addEventListener("click", enterGarden);
photoInput.addEventListener("change", showSelectedPhoto);
musicToggle.addEventListener("click", toggleMusic);
backgroundMusic.addEventListener("play", () => {
  updateMusicButton();
});
backgroundMusic.addEventListener("playing", () => {
  window.clearTimeout(musicStartTimer);
  musicStartFailed = false;
  updateMusicButton();
  musicStatus.textContent = "";
  musicStatus.classList.remove("is-error");
});
backgroundMusic.addEventListener("waiting", () => {
  if (!backgroundMusic.paused) {
    musicStatus.textContent = "Memuat lagu...";
    musicStatus.classList.remove("is-error");
  }
});
backgroundMusic.addEventListener("pause", () => {
  window.clearTimeout(musicStartTimer);
  updateMusicButton();
  if (!musicStartFailed && !backgroundMusic.error) {
    musicStatus.textContent = "";
    musicStatus.classList.remove("is-error");
  }
});
backgroundMusic.addEventListener("error", () => {
  failMusic("Musik gagal dimuat. Pastikan file audio tersedia.");
});
window.addEventListener("resize", updateGalleryMotion);

addFallingParticles(introFlowers, flowerImages, 32, "falling-flower", [34, 88]);
addFallingParticles(introLeaves, leafImages, 28, "falling-leaf", [28, 68]);
updateGalleryMotion();
startMusic({ silentFailure: true });
