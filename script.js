// ======================================
// 1. START THE BIRTHDAY SURPRISE
// ======================================

function startSurprise() {
    const welcome = document.getElementById("welcome");
    const music = document.getElementById("bgMusic");
    const button = document.getElementById("musicBtn");

    if (welcome) {
        welcome.scrollIntoView({
            behavior: "smooth"
        });
    }

    if (!music || !button) return;

    music.play().then(() => {
        button.innerHTML = "♫ Pause Music";
    }).catch(() => {
        button.innerHTML = "♫ Play Music";
    });
}


// ======================================
// 2. BACKGROUND MUSIC
// ======================================

function toggleMusic() {
    const music = document.getElementById("bgMusic");
    const button = document.getElementById("musicBtn");

    if (!music || !button) return;

    if (music.paused) {
        music.play().then(() => {
            button.innerHTML = "♫ Pause Music";
        }).catch(() => {
            button.innerHTML = "♫ Play Music";
        });
    } else {
        music.pause();
        button.innerHTML = "♫ Play Music";
    }
}


// ======================================
// 3. PHOTO GALLERY
// ======================================

function openPhoto(photoPath) {
    const lightbox = document.getElementById("lightbox");
    const image = document.getElementById("lightboxImage");

    image.src = photoPath;
    lightbox.classList.add("active");
}

function closePhoto() {
    document.getElementById("lightbox").classList.remove("active");
}



/* PERSONAL LETTERS */

const letters = {

    letter1: {
        title: "To My First Home ❤️",
        message: `Dear Maa,

I don't think words will ever be enough to explain what you mean to me.

You have been my first home, my safest place and the one person whose love has stayed constant through every phase of my life.

Thank you for all the little things you do that sometimes go unnoticed. For the sacrifices, the endless care, the worries, the advice and all the times you have put my happiness before your own.

I may not say it every day, and I may not always show it perfectly, but I notice more than you know.

If there is one thing I will always be grateful for, it is that I get to call you my Maa.

I love you more than words can ever explain.

Forever your little girl. ❤️`
    },

    letter2: {
        title: "Things I Don't Say Enough 🌷",
        message: `Dear Maa,

I wish I could make you see yourself through my eyes, even just for a moment.

You would see how beautiful you are, not just because of how you look, but because of the person you are.

Your strength, your kindness, your patience, your little habits and the way you care for everyone around you make you so incredibly special.

I know life isn't always easy, and I know there are days when you get tired too. But I hope you never forget how much you are appreciated.

I hope you know that you don't always have to be strong. You deserve to be taken care of, spoiled, celebrated and loved just as much as you love everyone else.

Thank you for being you.

You will always be my favourite person. 💗`
    },

    letter3: {
        title: "If I Could Choose Again 🥹",
        message: `Dear Maa,

If I could make one wish today, it wouldn't be for anything for myself.

It would be for you.

I wish you a lifetime of good health, peaceful mornings, endless laughter and countless reasons to smile.

I wish every worry on your mind became lighter, every dream in your heart found its way to you, and every bit of happiness you have given others came back to you a hundred times over.

I wish I could give you all the beautiful things in this world, because you deserve so much more than I could ever give.

And if life gave me a thousand chances to choose my family, I would find my way back to you every single time.

Happy Birthday, Maa.

May life always be as beautiful to you as you have made mine.

I love you, endlessly. ❤️`
    }

};


function openLetter(letterId) {
    const letter = letters[letterId];

    if (!letter) return;

    document.getElementById("letterTitle").innerText = letter.title;
    document.getElementById("letterText").innerText = letter.message;

    document.getElementById("letterModal").classList.add("active");
}

function closeLetter() {
    document.getElementById("letterModal").classList.remove("active");
}


// ======================================
// 5. BLOW THE BIRTHDAY CANDLES
// ======================================

let candlesBlown = false;

function blowCandles() {
    if (candlesBlown) return;

    const flames = document.querySelectorAll(".flame");

    flames.forEach((flame, index) => {
        setTimeout(() => {
            flame.classList.add("off");
        }, index * 350);
    });

    candlesBlown = true;

    document.getElementById("wishBtn").innerText = "Wish made! 💗";

    setTimeout(() => {
        document.getElementById("wishMessage").innerText =
            "May all your wishes come true, Maa! ✨❤️";
    }, 1200);

    createConfetti();
}


// ======================================
// 6. CONFETTI CELEBRATION
// ======================================

function createConfetti() {
    const symbols = ["💗", "✨", "🌸", "💕", "🌷"];

    for (let i = 0; i < 35; i++) {
        const confetti = document.createElement("span");

        confetti.innerText =
            symbols[Math.floor(Math.random() * symbols.length)];

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-30px";
        confetti.style.fontSize = "22px";
        confetti.style.zIndex = "150";
        confetti.style.pointerEvents = "none";
        confetti.style.transition = "transform 3s linear, opacity 3s";

        document.body.appendChild(confetti);

        requestAnimationFrame(() => {
            confetti.style.transform =
                `translateY(${window.innerHeight + 60}px) rotate(360deg)`;
            confetti.style.opacity = "0";
        });

        setTimeout(() => confetti.remove(), 3200);
    }
}



// ======================================
// 8. HIDDEN SURPRISE
// ======================================

function revealSecret() {
    const secret = document.getElementById("secretMessage");
    const button = document.querySelector(".secret-btn");

    if (!secret || !button) return;

    secret.classList.toggle("show");

    if (secret.classList.contains("show")) {
        button.innerText = "Your little surprise is open 💗";
        createConfetti();
    } else {
        button.innerText = "Open Your Little Surprise 🎁";
    }
}

// ======================================
// 9. FLOATING FLOWER PETALS
// ======================================

function createPetal() {
    const petal = document.createElement("div");

    petal.classList.add("petal");

    const flowers = ["🌸", "✿", "❀", "♡"];

    petal.innerText =
        flowers[Math.floor(Math.random() * flowers.length)];

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = (12 + Math.random() * 15) + "px";
    petal.style.opacity = 0.3 + Math.random() * 0.5;
    petal.style.animationDuration = (5 + Math.random() * 6) + "s";

    document.body.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 11000);
}

setInterval(createPetal, 900);


// ======================================
// 10. KEYBOARD SUPPORT
// ======================================

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closePhoto();
        closeLetter();
    }
});


/* GALLERY SLIDER */

let currentGalleryIndex = 0;
let galleryTimer;

function initializeGallery() {
    const grid = document.getElementById("photoGrid");
    const dotsContainer = document.getElementById("galleryDots");

    if (!grid || !dotsContainer) return;

    const cards = Array.from(grid.querySelectorAll(".photo-card"));

    dotsContainer.innerHTML = "";

    cards.forEach((card, index) => {
        const dot = document.createElement("button");

        dot.className = "gallery-dot";
        dot.type = "button";
        dot.setAttribute("aria-label", "Show photo " + (index + 1));

        dot.addEventListener("click", () => {
            goToGalleryPhoto(index);
        });

        dotsContainer.appendChild(dot);
    });

    updateGalleryDots();
    startGalleryAutoSlide();

    grid.addEventListener("scroll", updateGalleryDots);
}

function goToGalleryPhoto(index) {
    const grid = document.getElementById("photoGrid");
    const cards = grid.querySelectorAll(".photo-card");

    if (!cards.length) return;

    currentGalleryIndex = (index + cards.length) % cards.length;

    const card = cards[currentGalleryIndex];

    const scrollPosition =
        card.getBoundingClientRect().left -
        grid.getBoundingClientRect().left +
        grid.scrollLeft;

    grid.scrollTo({
        left: scrollPosition,
        behavior: "smooth"
    });

    updateGalleryDots();
}

function moveGallery(direction) {
    goToGalleryPhoto(currentGalleryIndex + direction);
}

function updateGalleryDots() {
    const grid = document.getElementById("photoGrid");
    const dots = document.querySelectorAll(".gallery-dot");
    const cards = grid.querySelectorAll(".photo-card");

    if (!cards.length) return;

    const gridCenter =
        grid.getBoundingClientRect().left + grid.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
        const cardCenter =
            card.getBoundingClientRect().left + card.clientWidth / 2;

        const distance = Math.abs(gridCenter - cardCenter);

        if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
        }
    });

    currentGalleryIndex = closestIndex;

    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === closestIndex);
    });
}

function startGalleryAutoSlide() {
    stopGalleryAutoSlide();

    galleryTimer = setInterval(() => {
        moveGallery(1);
    }, 4000);
}

function stopGalleryAutoSlide() {
    clearInterval(galleryTimer);
}

// Pause while someone interacts with the gallery
const galleryCarousel = document.querySelector(".gallery-carousel");

if (galleryCarousel) {
    galleryCarousel.addEventListener("mouseenter", stopGalleryAutoSlide);
    galleryCarousel.addEventListener("mouseleave", startGalleryAutoSlide);
    galleryCarousel.addEventListener("focusin", stopGalleryAutoSlide);
    galleryCarousel.addEventListener("focusout", startGalleryAutoSlide);
    galleryCarousel.addEventListener("touchstart", stopGalleryAutoSlide);
    galleryCarousel.addEventListener("touchend", startGalleryAutoSlide);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeGallery);
} else {
    initializeGallery();
}
