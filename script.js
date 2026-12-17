

function startJourney() {
  document.getElementById("intro").scrollIntoView({
    behavior: "smooth"
  });
}

// Floating hearts

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.innerHTML = ["♡", "♥", "✧", "💗"][Math.floor(Math.random() * 4)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (15 + Math.random() * 20) + "px";
  heart.style.animationDuration = (6 + Math.random() * 5) + "s";

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 11000);
}

setInterval(createHeart, 1100);

// Photo placeholders:
// When a photo exists, show it.
// If the image file is missing, show the decorative placeholder.

document.querySelectorAll(".photo-frame img").forEach(img => {
  const placeholder = img.nextElementSibling;

  img.addEventListener("load", () => {
    placeholder.style.display = "none";
  });

  img.addEventListener("error", () => {
    img.style.display = "none";
    placeholder.style.display = "flex";
  });

  if (img.complete && img.naturalWidth > 0) {
    placeholder.style.display = "none";
  }
});

// Video placeholder

const video = document.getElementById("birthdayVideo");
const videoPlaceholder = document.getElementById("videoPlaceholder");

video.addEventListener("loadeddata", () => {
  videoPlaceholder.style.display = "none";
});

video.addEventListener("error", () => {
  videoPlaceholder.style.display = "block";
});

// Letter popup

function openLetter() {
  document.getElementById("letterModal").classList.add("show");
}

function closeLetter() {
  document.getElementById("letterModal").classList.remove("show");
}

function closeOutside(event) {
  if (event.target.id === "letterModal") {
    closeLetter();
  }
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeLetter();
});

// Scroll reveal animation

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// Final celebration

function celebrate() {
  const message = document.getElementById("finalMessage");

  message.innerHTML =
    "🎂 HAPPYYYYYYYYYYYYYYYYYYYY BIRTHDAYYYYYYYYYYYYYYYYYYYY MAHHHHHHHHHHHHHHHHHHH AND LOVEEEEEEEEEEEEE YOUUUUUUUUUU LOTSSSSSSSSSSSSSSSS💗";

  for (let i = 0; i < 35; i++) {
    setTimeout(createHeart, i * 100);
  }
}

