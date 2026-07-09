// ================= MOBILE MENU =================
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const navOverlay = document.getElementById("navOverlay");

function openMenu() {
    navLinks.classList.add("active");
    navOverlay.classList.add("active");
    menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    document.body.style.overflow = "hidden";
}

function closeMenu() {
    navLinks.classList.remove("active");
    navOverlay.classList.remove("active");
    menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    document.body.style.overflow = "";
}

menuBtn.addEventListener("click", () => {
    if (navLinks.classList.contains("active")) {
        closeMenu();
    } else {
        openMenu();
    }
});

navOverlay.addEventListener("click", closeMenu);

document.querySelectorAll(".nav-link, nav ul li .book-btn").forEach(link => {
    link.addEventListener("click", closeMenu);
});

// ================= HEADER SCROLL EFFECT =================
const header = document.getElementById("header");

function updateHeader() {
    if (window.scrollY > 60) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
}

window.addEventListener("scroll", updateHeader);
updateHeader();

// ================= VIDEO POPUP =================
const popup = document.getElementById("videoPopup");
const video = document.getElementById("popupVideo");

function openVideo(path) {

    popup.style.display = "flex";

    video.src = path;

    video.load();

    video.play().catch(() => {});

}

function closeVideo() {

    video.pause();

    video.currentTime = 0;

    video.src = "";

    popup.style.display = "none";

}

popup.addEventListener("click", function (e) {

    if (e.target === popup) {

        closeVideo();

    }

});

// ================= GALLERY FILTER =================

const filterBtns = document.querySelectorAll(".gallery-filter button");
const items = document.querySelectorAll(".gallery-item");

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        filterBtns.forEach(button => button.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;

        items.forEach(item => {

            if (filter === "all" || item.classList.contains(filter)) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }

        });

    });

});


// ================= LIGHTBOX =================

const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.getElementById("lightbox-img");

document.querySelectorAll(".gallery-item img").forEach(img => {

    img.addEventListener("click", () => {

        lightbox.style.display = "flex";
        lightboxImg.src = img.src;

    });

});

lightbox.addEventListener("click", () => {

    lightbox.style.display = "none";

});


// ================= TESTIMONIAL SLIDER =================

const testimonialCards = document.querySelectorAll(".testimonial-card");
const dots = document.querySelectorAll(".dot");
let currentSlide = 0;
let sliderInterval;

function showSlide(index) {

    testimonialCards.forEach(card => card.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    testimonialCards[index].classList.add("active");
    dots[index].classList.add("active");

    currentSlide = index;

}

function nextSlide() {
    const next = (currentSlide + 1) % testimonialCards.length;
    showSlide(next);
}

function startSlider() {
    sliderInterval = setInterval(nextSlide, 5000);
}

dots.forEach(dot => {

    dot.addEventListener("click", () => {
        clearInterval(sliderInterval);
        showSlide(parseInt(dot.dataset.index));
        startSlider();
    });

});

if (testimonialCards.length) {
    startSlider();
}

// ================= SCROLL TO TOP =================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "flex";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});
