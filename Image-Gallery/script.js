
const items = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let currentIndex = 0;
let visibleImages = [];

function updateImages() {
    visibleImages = Array.from(items)
        .filter(item => item.style.display !== "none");
}

updateImages();

// Open lightbox
items.forEach(item => {
    item.addEventListener("click", () => {
        updateImages();

        currentIndex = visibleImages.indexOf(item);

        showImage();
        lightbox.classList.add("show");
    });
});

// Display selected image
function showImage() {
    const img = visibleImages[currentIndex]
        .querySelector("img");

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
}

// Next image
nextBtn.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    showImage();
});

// Previous image
prevBtn.addEventListener("click", () => {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    showImage();
});

// Close lightbox
closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("show");
});

// Close by clicking outside image
lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        lightbox.classList.remove("show");
    }
});

// Category filtering
const filterButtons = document.querySelectorAll(".filters button");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.filter;

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        items.forEach(item => {

            if (
                category === "all" ||
                item.dataset.category === category
            ) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }

        });

        updateImages();

    });

});

// Keyboard navigation
document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "ArrowRight") {
        nextBtn.click();
    }

    if (event.key === "ArrowLeft") {
        prevBtn.click();
    }

    if (event.key === "Escape") {
        lightbox.classList.remove("show");
    }

});
