let modeBtn = document.getElementById("mode-btn");

modeBtn.addEventListener("click", function () {
  if (document.body.className != "dark") {
    this.firstElementChild.src = "images/light.svg";
  } else {
    this.firstElementChild.src = "images/dark.svg";
  }
  document.body.classList.toggle("dark");
});

document.getElementById("pageSelect").addEventListener("change", function () {
  if (this.value) {
    window.location.href = this.value; // tanlangan sahifaga yo'naltiradi
  }
});

const pageSelect = document.getElementById("pageSelect");

pageSelect.addEventListener("change", function () {
  if (this.value) {
    window.location.href = this.value; // tanlangan sahifaga o'tadi
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const openBtn = document.getElementById("openVideo");
  const modal = document.getElementById("videoModal");
  const closeBtn = document.getElementById("closeModal");
  const iframe = document.getElementById("ytIframe");
  const VIDEO_ID = "0W3W8rRETLg";

  function openVideo() {
    iframe.src = `https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0`;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeVideo() {
    iframe.src = "";
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  openBtn.addEventListener("click", openVideo);
  closeBtn.addEventListener("click", closeVideo);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeVideo();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeVideo();
  });
});

const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
let currentIndex = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.style.display = i === index ? "block" : "none";
  });
}

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(currentIndex);
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
});

// Boshlanishida birinchi slayd ko'rsatiladi
showSlide(currentIndex);

const emailInput = document.getElementById("emailInput");
const subscribeBtn = document.getElementById("subscribeBtn");
const message = document.getElementById("message");

subscribeBtn.addEventListener("click", () => {
  const email = emailInput.value.trim();

  if (email === "") {
    message.textContent = "Please enter your email!";
    message.style.color = "red";
    message.classList.remove("hidden");
    return;
  }

  // oddiy email tekshiruv
  if (!email.includes("@") || !email.includes(".")) {
    message.textContent = "Invalid email address!";
    message.style.color = "red";
    message.classList.remove("hidden");
    return;
  }

  // agar email to'g'ri bo'lsa
  message.textContent = "✅ Thank you! You are subscribed!";
  message.style.color = "#3d3f0dff";
  message.classList.remove("hidden");

  emailInput.value = ""; // inputni tozalash

  // 3 sekunddan keyin xabar yo'qoladi
  setTimeout(() => {
    message.classList.add("hidden");
  }, 3000);
});
