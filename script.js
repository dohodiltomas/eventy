document.addEventListener("DOMContentLoaded", function () {
    /* =========================
       NAVBAR SCROLL EFFECT
    ========================= */
    const navShell = document.querySelector(".nav-shell");

    function updateNavbar() {
        if (!navShell) return;
        navShell.classList.toggle("scrolled", window.scrollY > 20);
    }

    window.addEventListener("scroll", updateNavbar, { passive: true });
    updateNavbar();

    /* =========================
       REVEAL ANIMATION
    ========================= */
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach(element => revealObserver.observe(element));
    } else {
        revealElements.forEach(element => element.classList.add("active"));
    }

    /* =========================
       LIQUID GLASS GALLERY
       Fotografie a názvy převzaté
       z portrétní stránky.
    ========================= */
    const photoGalleries = {
        hynek: {
            title: "Vracovské Hody",
            photos: [
                "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/HodyVracov-172.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/HodyVracov-164.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/HodyVracov-162.jpg?ver=0",

              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/HodyVracov-24_2.jpg?ver=0",

              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/HodyVracov-18.jpg?ver=0",

"https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/HodyVracov-169.jpg?ver=0",

"https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/HodyVracov-19.jpg?ver=0",

"https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/HodyVracov-152.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/HodyVracov-108.jpg?ver=0"
            ]
        },
        foceni2: {
            title: "Truhlice Vzpomínek",
            photos: [
                "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/Untitled-33.jpg?ver=0",

"https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/Untitled-47.jpg?ver=0",

"https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/Untitled-8_2.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/Untitled-130.jpg?ver=0",

"https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/Untitled-93.jpg?ver=0",

"https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/Untitled-89.jpg?ver=0"
              

              
              
            ]
        },
        foceni3: {
            title: "Reprezentační ples města Vracov",
            photos: [
                "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/Ples_Vracov-212.jpg?ver=0",

"https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/Ples_Vracov-61.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/Ples_Vracov-204.jpg?ver=0",

              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/Ples_Vracov-60.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/Ples_Vracov-168.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/Ples_Vracov-177.jpg?ver=0",

"https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/Ples_Vracov-157.jpg?ver=0"
              
              
            ]
        },
        foceni4: {
            title: "Den dětí Rohatec",
            photos: [
                "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/IMG_7099.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/IMG_7457.jpg?ver=0",

"https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/IMG_7685.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/IMG_7257.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/IMG_6955.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/IMG_7619.jpg?ver=0"
            ]
        },
        "sport-hynek": {
            title: "Trailový běh Valašský Hrb",
            photos: [
                "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/ValaskHrb-4.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/ValaskHrb-7.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/ValaskHrb-74.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/ValaskHrb-150.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/ValaskHrb-46.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/ValaskHrb-112.jpg?ver=0"
            ]
        },
        "sport-amalka": {
            title: "Volejbal Veselí nad Moravou",
            photos: [
                "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/VVNM-26.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/VVNM-19.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/VVNM-22.jpg?ver=0",
              
              

              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/VVNM-46.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/VVNM-78.jpg?ver=0",
              
              "https://img43.rajce.idnes.cz/d4302/19/19864/19864657_681ea3faf3f983f24a2ae4b5e2a65928/images/VVNM-150.jpg?ver=0",
              
              
            ]
        }
    };

    const gallery = document.getElementById("liquidGallery");
    const panel = gallery?.querySelector(".liquid-gallery-panel");
    const title = document.getElementById("liquidGalleryTitle");
    const mainImage = document.getElementById("liquidMainImage");
    const counter = document.getElementById("liquidCounter");
    const progress = document.getElementById("liquidProgress");
    const closeButton = document.getElementById("liquidClose");
    const prevButton = document.getElementById("liquidPrev");
    const nextButton = document.getElementById("liquidNext");
    const photoStage = document.getElementById("liquidPhotoStage");

    if (!gallery || !panel || !mainImage) return;

    let activePhotos = [];
    let currentPhotoIndex = 0;
    let lastFocusedElement = null;
    let touchStartX = 0;
    let touchEndX = 0;

    function renderPhoto() {
        const total = activePhotos.length;
        if (!total) return;

        mainImage.classList.add("is-changing");

        const nextSrc = activePhotos[currentPhotoIndex];

        const preload = new Image();
        preload.onload = () => {
            mainImage.src = nextSrc;
            mainImage.classList.remove("is-changing");
        };
        preload.onerror = () => {
            mainImage.src = nextSrc;
            mainImage.classList.remove("is-changing");
        };
        preload.src = nextSrc;

        counter.textContent = `${currentPhotoIndex + 1} / ${total}`;
        progress.style.width = `${((currentPhotoIndex + 1) / total) * 100}%`;

        const hasMultiple = total > 1;
        prevButton.hidden = !hasMultiple;
        nextButton.hidden = !hasMultiple;
    }

    function openGallery(galleryKey, trigger) {
        const selectedGallery = photoGalleries[galleryKey];
        if (!selectedGallery || !selectedGallery.photos.length) return;

        activePhotos = selectedGallery.photos;
        currentPhotoIndex = 0;
        lastFocusedElement = trigger || document.activeElement;
        title.textContent = selectedGallery.title;

        gallery.classList.add("is-open");
        gallery.setAttribute("aria-hidden", "false");
        document.body.classList.add("gallery-open");

        renderPhoto();
        closeButton.focus();
    }

    function closeGallery() {
        if (!gallery.classList.contains("is-open")) return;

        gallery.classList.remove("is-open");
        gallery.setAttribute("aria-hidden", "true");
        document.body.classList.remove("gallery-open");
        mainImage.src = "";
        activePhotos = [];

        if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
            lastFocusedElement.focus();
        }
    }

    function showNext() {
        if (activePhotos.length < 2) return;
        currentPhotoIndex = (currentPhotoIndex + 1) % activePhotos.length;
        renderPhoto();
    }

    function showPrevious() {
        if (activePhotos.length < 2) return;
        currentPhotoIndex = (currentPhotoIndex - 1 + activePhotos.length) % activePhotos.length;
        renderPhoto();
    }

    document.querySelectorAll("[data-gallery]").forEach(card => {
        card.addEventListener("click", () => {
            openGallery(card.dataset.gallery, card);
        });
    });

    closeButton.addEventListener("click", closeGallery);
    prevButton.addEventListener("click", showPrevious);
    nextButton.addEventListener("click", showNext);

    gallery.querySelectorAll("[data-gallery-close]").forEach(element => {
        element.addEventListener("click", closeGallery);
    });

    document.addEventListener("keydown", event => {
        if (!gallery.classList.contains("is-open")) return;

        if (event.key === "Escape") {
            closeGallery();
        } else if (event.key === "ArrowRight") {
            showNext();
        } else if (event.key === "ArrowLeft") {
            showPrevious();
        } else if (event.key === "Tab") {
            const focusable = [...panel.querySelectorAll(
                'button:not([disabled]):not([hidden]), [href], [tabindex]:not([tabindex="-1"])'
            )].filter(element => element.offsetParent !== null);

            if (!focusable.length) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    if (photoStage) {
        photoStage.addEventListener("touchstart", event => {
            touchStartX = event.changedTouches[0].screenX;
        }, { passive: true });

        photoStage.addEventListener("touchend", event => {
            touchEndX = event.changedTouches[0].screenX;
            const difference = touchEndX - touchStartX;

            if (Math.abs(difference) < 45) return;
            if (difference < 0) showNext();
            else showPrevious();
        }, { passive: true });
    }
});
