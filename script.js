const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const coverIntro = document.querySelector("#cover-intro");
const envelopeOpen = document.querySelector(".envelope-open");

document.body.classList.add("intro-active");

envelopeOpen.addEventListener("click", () => {
  if (coverIntro.classList.contains("is-opening")) return;
  coverIntro.classList.add("is-opening");
  setTimeout(() => {
    coverIntro.classList.add("is-gone");
    document.body.classList.remove("intro-active");
  }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 50 : 1650);
});

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const transitionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-active");
        transitionObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll("main [data-transition]").forEach((section) => transitionObserver.observe(section));

document.querySelectorAll(".location-button").forEach((button) => {
  button.addEventListener("click", () => {
    window.open(button.dataset.location, "_blank", "noopener,noreferrer");
  });
});

const rsvpForm = document.querySelector("#rsvp-form");
const formStatus = document.querySelector(".form-status");

rsvpForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(rsvpForm).entries());
  localStorage.setItem("wedding-rsvp", JSON.stringify(data));
  formStatus.textContent = `Thank you, ${data.name}. Your response has been saved.`;
  showToast("Your RSVP has been confirmed");
});

const savedRsvp = JSON.parse(localStorage.getItem("wedding-rsvp") || "null");
if (savedRsvp) {
  for (const [name, value] of Object.entries(savedRsvp)) {
    const field = rsvpForm.elements[name];
    if (!field) continue;
    if (field instanceof RadioNodeList) {
      const radio = [...field].find((item) => item.value === value);
      if (radio) radio.checked = true;
    } else {
      field.value = value;
    }
  }
}

const toast = document.querySelector(".toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

const photoUpload = document.querySelector("#photo-upload");
const galleryGrid = document.querySelector("#gallery-grid");

photoUpload.addEventListener("change", () => {
  [...photoUpload.files].forEach((file) => {
    if (!file.type.startsWith("image/")) return;
    const item = document.createElement("figure");
    item.className = "gallery-item reveal visible";

    const image = document.createElement("img");
    image.src = URL.createObjectURL(file);
    image.alt = file.name;

    const download = document.createElement("button");
    download.type = "button";
    download.className = "download-button";
    download.setAttribute("aria-label", "Download photo");
    download.textContent = "↓";
    download.addEventListener("click", () => downloadImage(image.src, file.name));

    item.append(image, download);
    galleryGrid.append(item);
  });
  showToast(`${photoUpload.files.length} photo${photoUpload.files.length === 1 ? "" : "s"} added`);
  photoUpload.value = "";
});

document.querySelectorAll(".download-button").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.closest(".gallery-item").querySelector("img");
    downloadImage(image.currentSrc || image.src, "wedding-memory.jpg");
  });
});

async function downloadImage(src, name) {
  try {
    const response = await fetch(src);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.click();
    URL.revokeObjectURL(url);
  } catch {
    window.open(src, "_blank", "noopener,noreferrer");
  }
}

const musicButton = document.querySelector(".music-button");
const musicLabel = document.querySelector(".music-label");
const weddingAudio = document.querySelector("#wedding-audio");

function updateMusicButton(isPlaying) {
  musicButton.classList.toggle("playing", isPlaying);
  musicButton.setAttribute("aria-pressed", String(isPlaying));
  musicButton.setAttribute("aria-label", isPlaying ? "Pause Kudmayi" : "Play Kudmayi");
  musicLabel.textContent = isPlaying ? "Pause song" : "Play song";
}

musicButton.addEventListener("click", async () => {
  if (weddingAudio.paused) {
    try {
      await weddingAudio.play();
    } catch (error) {
      console.error("Kudmayi playback failed", error);
      showToast("Could not play Kudmayi. Check browser audio permissions.");
    }
  } else {
    weddingAudio.pause();
  }
});

weddingAudio.addEventListener("play", () => updateMusicButton(true));
weddingAudio.addEventListener("pause", () => updateMusicButton(false));
weddingAudio.addEventListener("error", () => {
  updateMusicButton(false);
  showToast("Could not load the MP3. Check that it is next to the website files.");
});
