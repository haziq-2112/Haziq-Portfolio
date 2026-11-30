"use strict";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function scrollBehavior() {
    return reducedMotion.matches ? "instant" : "smooth";
}


// 1. Cursor tangan
function setupCursor() {
    const page = document.documentElement;

    function releaseHand() {
        page.classList.remove("hand-pressed");
    }

    window.addEventListener("pointerdown", function (event) {
        if (event.pointerType === "mouse" && event.button === 0) {
            page.classList.add("hand-pressed");
        }
    });

    window.addEventListener("pointerup", releaseHand);
    window.addEventListener("pointercancel", releaseHand);
    window.addEventListener("blur", releaseHand);
    document.addEventListener("pointerleave", releaseHand);
}


// 2. Cover e-book
function setupBookCover() {
    const cover = document.getElementById("ebook-cover");
    if (!cover) return;

    function useOriginalFilename() {
        if (cover.dataset.fallbackUsed) return;

        cover.dataset.fallbackUsed = "true";
        cover.src = "assets/images/cover depan.png";
    }

    cover.addEventListener("error", useOriginalFilename);

    if (cover.complete && cover.naturalWidth === 0) {
        useOriginalFilename();
    }
}


// 3. Butang galeri dan swipe
function setupGallery() {
    const gallery = document.getElementById("project-strip");
    const previous = document.getElementById("gallery-prev");
    const next = document.getElementById("gallery-next");

    if (!gallery || !previous || !next) return;

    function updateButtons() {
        const maximum = gallery.scrollWidth - gallery.clientWidth;

        previous.disabled = gallery.scrollLeft <= 2;
        next.disabled = gallery.scrollLeft >= maximum - 2;
    }

    function moveGallery(direction) {
        const card = gallery.firstElementChild;
        if (!card) return;

        const width = card.getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(gallery).columnGap) || 0;

        gallery.scrollBy({
            left: direction * (width + gap),
            behavior: scrollBehavior()
        });
    }

    previous.addEventListener("click", () => moveGallery(-1));
    next.addEventListener("click", () => moveGallery(1));

    gallery.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);

    updateButtons();
}


// 4. Pilih model GLB
function setupModelViewer() {
    const choice = document.getElementById("model-choice");
    const stage = document.getElementById("model-stage");
    const status = document.getElementById("model-status");
    const viewerBox = document.getElementById("model-viewer-box");
    const gallery = document.getElementById("project-strip");

    if (!choice || !stage || !status || !viewerBox || !gallery) return;

    let requestNumber = 0;
    let activeViewer = null;

    async function loadSelectedModel() {
        const currentRequest = ++requestNumber;
        const path = choice.value;

        if (!path) {
            activeViewer = null;
            stage.replaceChildren();
            status.textContent = "";
            return;
        }

        if (activeViewer && activeViewer.getAttribute("src") === path) {
            return;
        }

        const name = choice.selectedOptions[0].textContent.trim();

        activeViewer = null;
        stage.replaceChildren();
        status.textContent = "Loading " + name + "…";

        try {
            // Library 3D dimuatkan selepas model pertama dipilih.
            await import(
                "https://cdn.jsdelivr.net/npm/@google/model-viewer@4.0.0/dist/model-viewer.min.js"
            );

            // Jika pengguna sudah memilih model lain, ikut pilihan terkini.
            if (currentRequest !== requestNumber) return;

            const viewer = document.createElement("model-viewer");
            viewer.setAttribute("alt", "3D model of " + name);
            viewer.setAttribute("aria-describedby", "model-controls");
            viewer.setAttribute("camera-controls", "");
            viewer.setAttribute("touch-action", "pan-y");
            viewer.setAttribute("loading", "eager");

            viewer.addEventListener("load", function () {
                if (viewer === activeViewer) {
                    status.textContent = name + " is ready to explore.";
                }
            });

            viewer.addEventListener("error", function () {
                if (viewer === activeViewer) {
                    activeViewer = null;
                    stage.replaceChildren();
                    status.textContent =
                        "Unable to load " + name + ". Select its card to try again.";
                }
            });

            activeViewer = viewer;
            viewer.setAttribute("src", path);
            stage.replaceChildren(viewer);
        } catch {
            if (currentRequest === requestNumber) {
                status.textContent =
                    "The 3D viewer could not load. Check your connection and select the model again.";
            }
        }
    }

    choice.addEventListener("change", loadSelectedModel);

    gallery.querySelectorAll("[data-model]").forEach(function (card) {
        card.addEventListener("click", function () {
            choice.value = card.dataset.model;
            loadSelectedModel();

            viewerBox.focus({ preventScroll: true });
            viewerBox.scrollIntoView({
                behavior: scrollBehavior(),
                block: "start"
            });
        });
    });
}


// 5. Pemain video
function setupVideo() {
    const video = document.querySelector(".portfolio-video");
    const status = document.querySelector(".video-status");

    if (!video || !status) return;

    function showVideoError() {
        status.textContent = "The portfolio video is currently unavailable.";
    }

    video.addEventListener("error", showVideoError);

    video.addEventListener("loadedmetadata", function () {
        status.textContent = "";
    });

    if (video.error) showVideoError();
}


// 6. Paparkan kandungan empat halaman dalam Homepage
async function loadHomeSection(section) {
    const filename = section.dataset.pageFile;
    const fallbackLink = section.querySelector("a");

    try {
        const response = await fetch(filename);

        if (!response.ok) {
            throw new Error("Page unavailable");
        }

        const html = await response.text();
        const source = new DOMParser().parseFromString(html, "text/html");
        const content = source.querySelector("[data-section-content]");

        if (!content) {
            throw new Error("Section content missing");
        }

        const copy = document.importNode(content, true);

        // Pada Homepage, nama Haziq ialah h1.
        // Tajuk setiap bahagian menjadi h2 dan subtajuk menjadi h3.
        copy.querySelectorAll("h1, h2").forEach(function (heading) {
            const tag = heading.tagName === "H1" ? "h2" : "h3";
            const replacement = document.createElement(tag);

            for (const attribute of heading.attributes) {
                replacement.setAttribute(attribute.name, attribute.value);
            }

            replacement.append(...heading.childNodes);
            heading.replaceWith(replacement);
        });

        const title = copy.querySelector(".section-title");

        if (title && title.id) {
            section.setAttribute("aria-labelledby", title.id);
        }

        if (fallbackLink) {
            fallbackLink.className = "project-link";
            copy.append(fallbackLink);
        }

        section.replaceChildren(copy);
    } catch {
        // Pautan asal kekal tersedia jika kandungan gagal dimuatkan.
    }
}


// 7. Mulakan halaman
async function startPortfolio() {
    setupCursor();

    if (document.body.dataset.page === "home") {
        const initialHash = window.location.hash;
        const sections = document.querySelectorAll("[data-page-file]");

        await Promise.all(Array.from(sections, loadHomeSection));

        // Pastikan pautan seperti index.html#comments sampai ke bahagian betul.
        if (initialHash && window.location.hash === initialHash) {
            const target = document.getElementById(initialHash.slice(1));
            target?.scrollIntoView({ behavior: "instant", block: "start" });
        }
    }

    setupBookCover();
    setupGallery();
    setupModelViewer();
    setupVideo();
}

startPortfolio();
