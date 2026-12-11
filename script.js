const scene = document.querySelector(".scene");
const book = document.getElementById("book");
const coverFront = document.getElementById("cover-front");
const closeBtn = document.getElementById("close-btn");

const ornaments = document.querySelectorAll(".ornament");
const openedCountEl = document.getElementById("opened-count");
const treeStar = document.getElementById("tree-star");

const modalBackdrop = document.getElementById("modal-backdrop");
const modalClose = document.getElementById("modal-close");
const modalBadge = document.getElementById("modal-badge");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const translateBtn = document.getElementById("translate-btn");

const celebrationOverlay = document.getElementById("celebration-overlay");
const celebrationClose = document.getElementById("celebration-close");
const heartsRain = document.getElementById("hearts-rain");
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
let celebrationShown = false;
let heartsInterval = null;

// Mensajes personalizados para cada bolita del árbol
const ornamentMessages = [
  {
    badge: "❤️",
    text: "Tu loquito te quiere mucho y siempre estará para ti, mi amor."
  },
  {
    badge: "✨",
    text: "No importa las tormentas que existan en el camino, nunca soltaré tu mano."
  },
  {
    badge: "🎄",
    text: "Esta será nuestra primera navidad, y habrán muchas más."
  },
  {
    badge: "💫",
    text: "Eres mi 1:3. Recuérdalo siempre, ¿chi?"
  },
  {
    badge: "🙏",
    text: "Filipenses 1:3. ¡Cada vez que pienso en ti, le doy gracias a Dios!"
  },
  {
    badge: "🌟",
    text: "¡ QAN KAWSAYNIY KANKI !",
    translation: "¡ Tú eres mi vida !"
  },
  {
    badge: "🎁",
    text: "Una minitú, un imperio, y todo lo que querramos, son mis metas contigo en esta y todas las vidas posibles."
  },
  {
    badge: "💖",
    text: "Gracias por existir, chiquita bonita. Te adoro."
  }
];

const openedSet = new Set();

function tryPlayMusic() {
  if (!bgMusic || !bgMusic.paused) return;
  bgMusic.play().then(() => {
    if (musicToggle) musicToggle.classList.remove("is-muted");
  }).catch(() => {
    // El navegador bloqueó el autoplay inicial; se reproducirá al primer clic
  });
}

// Intentar reproducir apenas cargue la página y en el primer toque
tryPlayMusic();
document.addEventListener("click", tryPlayMusic, { once: true });

if (musicToggle && bgMusic) {
  musicToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    if (bgMusic.paused) {
      bgMusic.play();
      musicToggle.textContent = "🎵";
      musicToggle.classList.remove("is-muted");
    } else {
      bgMusic.pause();
      musicToggle.textContent = "🔇";
      musicToggle.classList.add("is-muted");
    }
  });
}

function openBook() {
  book.classList.add("is-open");
  scene.classList.add("is-open");
  tryPlayMusic();
}

function closeBook() {
  book.classList.remove("is-open");
  scene.classList.remove("is-open");
}

coverFront.addEventListener("click", openBook);
coverFront.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openBook();
  }
});

closeBtn.addEventListener("click", closeBook);

function showOrnamentMessage(index, buttonEl) {
  const data = ornamentMessages[index];
  if (!data) return;

  modalBadge.textContent = data.badge;
  modalTitle.textContent = data.title || "";
  modalTitle.style.display = data.title ? "block" : "none";
  modalText.textContent = data.text;

  if (data.translation) {
    translateBtn.hidden = false;
    translateBtn.onclick = () => {
      modalText.textContent = data.translation;
      translateBtn.hidden = true;
    };
  } else {
    translateBtn.hidden = true;
    translateBtn.onclick = null;
  }

  modalBackdrop.classList.add("is-visible");
  modalBackdrop.setAttribute("aria-hidden", "false");

  if (!openedSet.has(index)) {
    openedSet.add(index);
    buttonEl.classList.add("is-opened");
    openedCountEl.textContent = String(openedSet.size);
  }
}

function startHeartsRain() {
  if (!heartsRain || heartsInterval) return;
  const symbols = ["❤️", "💖", "✨", "💛"];
  heartsInterval = setInterval(() => {
    const el = document.createElement("span");
    el.className = "falling-heart";
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${Math.random() * 14 + 14}px`;
    el.style.animationDuration = `${Math.random() * 2.5 + 3}s`;
    heartsRain.appendChild(el);
    setTimeout(() => el.remove(), 5500);
  }, 220);
}

function stopHeartsRain() {
  if (heartsInterval) {
    clearInterval(heartsInterval);
    heartsInterval = null;
  }
}

function hideModal() {
  modalBackdrop.classList.remove("is-visible");
  modalBackdrop.setAttribute("aria-hidden", "true");

  if (!celebrationShown && openedSet.size === ornaments.length) {
    celebrationShown = true;
    setTimeout(() => {
      celebrationOverlay.classList.add("is-visible");
      celebrationOverlay.setAttribute("aria-hidden", "false");
      startHeartsRain();
    }, 250);
  }
}

celebrationClose.addEventListener("click", () => {
  celebrationOverlay.classList.remove("is-visible");
  celebrationOverlay.setAttribute("aria-hidden", "true");
  stopHeartsRain();
});

ornaments.forEach((ornament) => {
  ornament.addEventListener("click", () => {
    const id = Number(ornament.dataset.id);
    showOrnamentMessage(id, ornament);
  });
});

if (treeStar) {
  treeStar.addEventListener("click", () => {
    modalBadge.textContent = "🌟";
    modalTitle.textContent = "";
    modalTitle.style.display = "none";
    modalText.textContent = "Por siempre y para siempre, contigo, toda mi vida.";
    translateBtn.hidden = true;
    translateBtn.onclick = null;
    modalBackdrop.classList.add("is-visible");
    modalBackdrop.setAttribute("aria-hidden", "false");
  });
}

modalClose.addEventListener("click", hideModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) hideModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideModal();
});

// Nieve suave en canvas
const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");
let flakes = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createFlakes() {
  const count = Math.min(80, Math.floor(window.innerWidth / 16));
  flakes = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.5 + 1,
    speed: Math.random() * 0.9 + 0.35,
    drift: Math.random() * 0.6 - 0.3
  }));
}

function drawSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
  ctx.beginPath();

  for (const flake of flakes) {
    ctx.moveTo(flake.x, flake.y);
    ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);

    flake.y += flake.speed;
    flake.x += flake.drift;

    if (flake.y > canvas.height) {
      flake.y = -4;
      flake.x = Math.random() * canvas.width;
    }
    if (flake.x > canvas.width) flake.x = 0;
    if (flake.x < 0) flake.x = canvas.width;
  }

  ctx.fill();
  requestAnimationFrame(drawSnow);
}

resizeCanvas();
createFlakes();
drawSnow();
window.addEventListener("resize", () => {
  resizeCanvas();
  createFlakes();
});
