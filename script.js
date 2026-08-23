const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let currentIndex = 0;


// Open Lightbox

galleryImages.forEach((image, index) => {

    image.addEventListener("click", function () {

        currentIndex = index;

        lightboxImg.src = image.src;

        lightbox.style.display = "flex";

    });

});


// Next Image

nextBtn.addEventListener("click", function () {

    currentIndex++;

    if (currentIndex >= galleryImages.length) {
        currentIndex = 0;
    }

    lightboxImg.src = galleryImages[currentIndex].src;

});


// Previous Image

prevBtn.addEventListener("click", function () {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = galleryImages.length - 1;
    }

    lightboxImg.src = galleryImages[currentIndex].src;

});


// Close Lightbox

closeBtn.addEventListener("click", function () {

    lightbox.style.display = "none";

});


// Close when clicking outside image

lightbox.addEventListener("click", function (event) {

    if (event.target === lightbox) {
        lightbox.style.display = "none";
    }

});


const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Remove active class
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class
        button.classList.add("active");

        const filter = button.dataset.filter;

        galleryItems.forEach(item => {

            const category = item.dataset.category;

            if (filter === "all" || category === filter) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }

        });

    });

});