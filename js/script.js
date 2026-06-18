// =========================
// MOBILE MENU
// =========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
      menuToggle.innerHTML = '<i class="fas fa-times"></i>';
    } else {
      menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    }
  });
}

// =========================
// SLIDESHOW
// =========================

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");

let currentSlide = 0;

function showSlide(index) {
  slides.forEach(function (slide, i) {
    slide.classList.toggle("active", i === index);
  });

  dots.forEach(function (dot, i) {
    dot.classList.toggle("active", i === index);
  });

  currentSlide = index;
}

if (slides.length > 0 && dots.length > 0) {
  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      const slideNumber = Number(dot.dataset.slide);
      showSlide(slideNumber);
    });
  });

  if (nextSlide) {
    nextSlide.addEventListener("click", function () {
      currentSlide++;

      if (currentSlide >= slides.length) {
        currentSlide = 0;
      }

      showSlide(currentSlide);
    });
  }

  if (prevSlide) {
    prevSlide.addEventListener("click", function () {
      currentSlide--;

      if (currentSlide < 0) {
        currentSlide = slides.length - 1;
      }

      showSlide(currentSlide);
    });
  }

  setInterval(function () {
    currentSlide++;

    if (currentSlide >= slides.length) {
      currentSlide = 0;
    }

    showSlide(currentSlide);
  }, 3000);
}

// =========================
// SCROLL TO TOP BUTTON
// =========================

const scrollTopBtn = document.getElementById("scrollTopBtn");

if (scrollTopBtn) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }
  });

  scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}
