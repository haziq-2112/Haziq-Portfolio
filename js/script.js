"use strict";

const page = document.body.dataset.page;
const isHome = page === "home";

const formUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLSe-uw1j1gTSwt5r9oXI2OBgbfToX2sOvoniStPKL73e6s_oFA/viewform";

const pages = [
    ["home", "Homepage"],
    ["biodata", "My Biodata"],
    ["portfolio", "My Portfolio"],
    ["video", "My Video"],
    ["comments", "Your Comments"]
];

const timetable = [
    ["Monday", "8:00 am to 11:00 am", "IM22503 · Multimedia Web Programming", "Lecture"],
    ["Monday", "2:00 pm to 5:00 pm", "IM22503 · Multimedia Web Programming", "Tutorial"],
    ["Tuesday", "9:00 am to 10:00 am", "IT32603 · Augmented Reality", "Tutorial"],
    ["Wednesday", "8:00 am to 11:00 am", "IM32303 · Computer Graphics", "Lecture"],
    ["Thursday", "9:30 am to 11:00 am", "IM32303 · Computer Graphics", "Tutorial"],
    ["Thursday", "2:00 pm to 5:00 pm", "IT32603 · Augmented Reality", "Lecture"],
    ["Friday", "8:00 am to 11:00 am", "IP00903 · Principles of Accounting", "Lecture"],
    ["Friday", "2:00 pm to 5:00 pm", "IT32503 · Cyber Security", "Lecture"]
];

const contacts = [
    {
        name: "Instagram",
        url: "https://www.instagram.com/mohaziq_21/",
        icon: `
            <rect x="3" y="3" width="18" height="18" rx="5"
                  fill="none" stroke="currentColor" stroke-width="2"/>
            <circle cx="12" cy="12" r="4"
                    fill="none" stroke="currentColor" stroke-width="2"/>
            <circle cx="17.5" cy="6.5" r="1.2"/>`
    },
    {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/muhamad-haziq-nasir-8b0692334",
        icon: `
            <circle cx="5" cy="5" r="2"/>
            <path d="M3 9h4v12H3zm6 0h4v1.7C14 9.4 15.3 9 17 9c3
                     0 4 2 4 5v7h-4v-7c0-1.4-.5-2-1.6-2-1.5 0-2.4
                     1-2.4 3v6H9z"/>`
    },
    {
        name: "Email",
        url: "mailto:haziqallstarz@gmail.com",
        icon: `
            <g fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="5" width="20" height="14" rx="2"/>
                <path d="m3 7 9 7 9-7"/>
            </g>`
    },
    {
        name: "Facebook",
        url: "https://www.facebook.com/share/1DxknMHRUX/",
        icon: `
            <path d="M14 22v-9h3l.5-4H14V7.2c0-1.1.4-1.8
                     1.9-1.8H18V2.2C17.3 2.1 16.1 2 15 2c-3.1
                     0-5 1.9-5 5v2H7v4h3v9z"/>`
    },
    {
        name: "Telegram",
        url: "https://t.me/mohaziq_21",
        icon: `
            <path d="m2 11 19-8c.8-.3 1.3.2 1.1 1.1l-3.2
                     16c-.2 1-1 1.2-1.8.6l-5.3-4-2.5
                     2.4.5-4.6 8.5-8-10.5 6.6-5.4-1.6z"/>`
    }
];

function socialLinks() {
    const links = contacts.map(contact => `
        <a href="${contact.url}" aria-label="${contact.name}" title="${contact.name}">
            <svg viewBox="0 0 24 24" aria-hidden="true">${contact.icon}</svg>
        </a>
    `);

    return `<div class="socials">${links.join("")}</div>`;
}

function navLinks() {
    return pages.map(([id, label]) => {
        let href = `${id}.html`;

        if (isHome) {
            href = `#${id}`;
        } else if (id === "home") {
            href = "index.html#home";
        }

        const current = id === page
            ? ` aria-current="${isHome ? "location" : "page"}"`
            : "";

        return `<a href="${href}" data-nav="${id}"${current}>${label}</a>`;
    }).join("");
}

function setupHeader() {
    const header = document.getElementById("site-header");

    header.innerHTML = `
        <div class="topbar">
            <a class="brand" href="${isHome ? "#home" : "index.html#home"}"
               aria-label="Muhamad Haziq, homepage">MH.</a>

            <nav class="desktop-nav" aria-label="Main navigation">
                ${navLinks()}
            </nav>

            <button class="menu-toggle" type="button" aria-label="Open menu"
                    aria-controls="sidebar" aria-expanded="false">☰</button>
        </div>

        <aside class="sidebar" id="sidebar" hidden>
            <nav aria-label="Sidebar navigation">${navLinks()}</nav>
            ${socialLinks()}
        </aside>
    `;

    const button = header.querySelector(".menu-toggle");
    const sidebar = header.querySelector(".sidebar");

    function setOpen(open) {
        sidebar.hidden = !open;
        button.textContent = open ? "×" : "☰";
        button.setAttribute("aria-expanded", String(open));
        button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    button.addEventListener("click", () => setOpen(sidebar.hidden));

    sidebar.addEventListener("click", event => {
        if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", event => {
        if (!header.contains(event.target)) setOpen(false);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !sidebar.hidden) {
            setOpen(false);
            button.focus();
        }
    });
}

function biodataContent() {
    const rows = timetable.map(row => {
        const cells = row.map(value => `<td>${value}</td>`).join("");
        return `<tr>${cells}</tr>`;
    }).join("");

    return `
        <p>
            I’m Muhamad Haziq, a Multimedia Technology student from Tuaran, Sabah.
            I study at Universiti Malaysia Sabah in Labuan. My work includes
            digital storybooks, Blender characters and group video productions.
        </p>

        <h3>Skills &amp; Interests</h3>
        <p>
            I use Blender for 3D modelling and animation, and HTML, CSS and
            JavaScript for web development. I also enjoy video editing,
            graphic design and augmented reality.
        </p>

        ${socialLinks()}

        <h3>My Class Timetable</h3>
        <div class="table-scroll" role="region"
             aria-label="Class timetable" tabindex="0">
            <table>
                <caption>Semester 1, 2026/2027 · Section 1</caption>
                <thead>
                    <tr>
                        <th scope="col">Day</th>
                        <th scope="col">Time</th>
                        <th scope="col">Course</th>
                        <th scope="col">Class</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        </div>
    `;
}

function imageTile(title, image, alt, url, action) {
    return `
        <a class="gallery-tile" href="${url}" target="_blank" rel="noopener">
            <span class="tile-media">
                <img src="${image}" alt="${alt}" loading="lazy">
            </span>
            <span class="tile-name">${title}</span>
            <span class="tile-action">${action} ↗</span>
        </a>
    `;
}

function characterTile(name) {
    return `
        <button class="gallery-tile" type="button" data-character="${name}"
                aria-controls="character-viewer" aria-pressed="false">
            <span class="tile-media character" aria-hidden="true">
                <span>${name}</span>
            </span>
            <span class="tile-name">${name}</span>
            <span class="tile-action">Explore in 3D</span>
        </button>
    `;
}

function portfolioContent() {
    return `
        <p>
            Read our Labuan folktale, explore its characters in 3D, or
            select a group project to watch a video or open a poster.
        </p>

        <div class="gallery-controls">
            <button type="button" data-direction="-1"
                    aria-label="Previous project" aria-controls="project-gallery">‹</button>
            <button type="button" data-direction="1"
                    aria-label="Next project" aria-controls="project-gallery">›</button>
        </div>

        <div class="gallery" id="project-gallery" tabindex="0"
             role="region" aria-label="Project gallery">
            ${imageTile(
                "Kisah Pulau Mayat Labuan",
                "assets/images/pulau-mayat-cover.png",
                "Illustrated cover of the Labuan folktale",
                "https://heyzine.com/flip-book/20bb2e76b5.html",
                "Read the e-book"
            )}
            ${characterTile("Nilam")}
            ${characterTile("Anding")}
            ${imageTile(
                "Group Animation Project",
                "https://i.ytimg.com/vi/q1wc0GZVgG8/hqdefault.jpg",
                "",
                "https://youtu.be/q1wc0GZVgG8",
                "Watch on YouTube"
            )}
            ${imageTile(
                "Group Video Production Project",
                "https://i.ytimg.com/vi/1yq06rYM4nM/hqdefault.jpg",
                "",
                "https://youtu.be/1yq06rYM4nM",
                "Watch on YouTube"
            )}
            ${imageTile(
                "FloodSense Alert System",
                "assets/images/floodsense-team.jpeg",
                "Our group presenting the flood alert prototype",
                "assets/images/floodsense-poster.jpeg",
                "View prototype poster"
            )}
            ${imageTile(
                "JAKMAS × SPRM",
                "assets/images/integrity-poster.png",
                "Integrity Engagement Visit event poster",
                "assets/images/integrity-poster.png",
                "View event poster"
            )}
        </div>

        <div class="viewer-panel" id="character-viewer"></div>
        <p id="viewer-status" role="status"></p>
    `;
}

function videoContent() {
    return `
        <h3>Meet Muhamad Haziq</h3>
        <p>
            Get to know me and the multimedia skills I’ve learned
            while studying at UMS Labuan.
        </p>

        <video class="intro-video" controls playsinline preload="metadata"
               aria-label="Video introduction by Muhamad Haziq">
            <source src="assets/videos/haziq-introduction.mp4" type="video/mp4">
            <source src="videos/haziq-introduction.mp4" type="video/mp4">
        </video>

        <a class="text-link" data-video-link hidden>Open introduction video ↗</a>
        <p data-video-status role="status"></p>
    `;
}

function setupVideo() {
    const video = document.querySelector(".intro-video");
    if (!video) return;

    const link = document.querySelector("[data-video-link]");
    const status = document.querySelector("[data-video-status]");
    const sources = video.querySelectorAll("source");

    function showLink() {
        if (!video.currentSrc) return;
        link.href = video.currentSrc;
        link.hidden = false;
        link.style.display = "inline-block";
        status.textContent = "";
    }

    function showError() {
        link.hidden = true;
        link.style.display = "none";
        status.textContent = "The introduction video could not be loaded.";
    }

    link.style.display = "none";
    video.addEventListener("loadedmetadata", showLink);
    video.addEventListener("error", showError);
    sources[sources.length - 1].addEventListener("error", showError);

    if (video.readyState >= 1) showLink();
}

function commentsContent() {
    return `
        <p>
            Which part of my portfolio caught your attention?
            I’d love to hear your thoughts on the e-book, characters or videos.
        </p>

        <iframe class="form-frame"
                src="${formUrl}?embedded=true"
                title="Portfolio feedback form"
                loading="lazy"></iframe>

        <a class="text-link" href="${formUrl}" target="_blank" rel="noopener">
            Open form in a new tab ↗
        </a>
    `;
}

function renderSections() {
    const content = {
        biodata: biodataContent,
        portfolio: portfolioContent,
        video: videoContent,
        comments: commentsContent
    };

    const heading = isHome ? "h2" : "h1";

    for (const section of document.querySelectorAll("[data-section]")) {
        const id = section.dataset.section;
        const title = pages.find(([key]) => key === id)[1];
        const pageLink = isHome
            ? `<p><a class="text-link" href="${id}.html">Open ${id} page ↗</a></p>`
            : "";

        section.innerHTML = `
            <div class="chapter-inner">
                <${heading} class="chapter-title" id="${id}-title">${title}</${heading}>
                ${content[id]()}
                ${pageLink}
            </div>
        `;
    }
}

function setupGallery() {
    const gallery = document.querySelector(".gallery");
    if (!gallery) return;

    for (const button of document.querySelectorAll("[data-direction]")) {
        button.addEventListener("click", () => {
            const width = gallery.firstElementChild.getBoundingClientRect().width;
            const gap = parseFloat(getComputedStyle(gallery).columnGap) || 0;
            const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

            gallery.scrollBy({
                left: Number(button.dataset.direction) * (width + gap),
                behavior: reducedMotion ? "auto" : "smooth"
            });
        });
    }

    const panel = document.getElementById("character-viewer");
    const status = document.getElementById("viewer-status");
    let selectedButton;
    let viewerModule;

    gallery.addEventListener("click", async event => {
        const button = event.target.closest("button[data-character]");
        if (!button || button === selectedButton) return;

        selectedButton = button;
        const name = button.dataset.character;

        for (const item of gallery.querySelectorAll("[data-character]")) {
            item.setAttribute("aria-pressed", String(item === button));
        }

        panel.replaceChildren();
        status.textContent = `Loading ${name}…`;

        function showError() {
            if (selectedButton !== button) return;
            selectedButton = undefined;
            button.setAttribute("aria-pressed", "false");
            panel.replaceChildren();
            status.textContent = `Unable to load ${name}. Select the character to try again.`;
        }

        try {
            if (!viewerModule) {
                viewerModule = import(
                    "https://cdn.jsdelivr.net/npm/@google/model-viewer@4.0.0/dist/model-viewer.min.js"
                ).catch(error => {
                    viewerModule = undefined;
                    throw error;
                });
            }

            await viewerModule;
            if (selectedButton !== button) return;

            const viewer = document.createElement("model-viewer");
            viewer.setAttribute("alt", `3D character model of ${name}`);
            viewer.setAttribute("camera-controls", "");
            viewer.setAttribute("touch-action", "pan-y");
            viewer.setAttribute("shadow-intensity", "0.7");

            viewer.addEventListener("load", () => {
                if (panel.firstElementChild === viewer) {
                    status.textContent =
                        `${name} is ready. Drag to rotate and pinch or scroll to zoom.`;
                }
            }, { once: true });

            viewer.addEventListener("error", () => {
                if (panel.firstElementChild === viewer) showError();
            }, { once: true });

            viewer.setAttribute("src", `assets/models/${name}.glb`);
            panel.replaceChildren(viewer);
        } catch {
            showError();
        }
    });
}

function setupActiveSection() {
    if (!isHome) return;

    const sections = document.querySelectorAll("main > section[id]");
    const links = document.querySelectorAll("[data-nav]");
    const header = document.getElementById("site-header");
    let scheduled = false;

    function update() {
        const marker = header.offsetHeight + 24;
        let active = sections[0];

        for (const section of sections) {
            if (section.getBoundingClientRect().top <= marker) {
                active = section;
            }
        }

        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
            active = sections[sections.length - 1];
        }

        for (const link of links) {
            if (link.dataset.nav === active.id) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        }

        scheduled = false;
    }

    function scheduleUpdate() {
        if (!scheduled) {
            scheduled = true;
            requestAnimationFrame(update);
        }
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    update();
}

setupHeader();
renderSections();
setupVideo();
setupGallery();
setupActiveSection();
