

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");


    if (navLinks.classList.contains("show")) {
        menuBtn.innerHTML = "&#10005;";
    } else {
        menuBtn.innerHTML = "&#9776;";
    }
});


const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuBtn.innerHTML = "&#9776;";
    });
});


const themeBtn = document.getElementById("themeBtn");
const themeTip = document.getElementById("themeTip");
const themeTipText = document.getElementById("themeTipText");
const themeWrap = document.getElementById("themeWrap");
const themeNoMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let themeChanging = false;

function setTheme(mode) {
    const dark = mode === "dark";
    document.body.classList.toggle("dark", dark);
   
    document.documentElement.setAttribute("data-bs-theme", dark ? "dark" : "light");

    const label = dark ? "Switch to light mode" : "Switch to dark mode";
    themeBtn.title = label;
    themeBtn.setAttribute("aria-label", label);
    themeTipText.innerHTML = dark ? "Try light mode &#9728;&#65039;" : "Try dark mode &#127769;";

   
    try {
        localStorage.setItem("theme", mode);
    } catch (error) {
        // some browsers block saving, the switch still works on this page
    }
}

// hint bubble above the switch
function hideThemeTip() {
    themeTip.classList.remove("show");
    themeWrap.classList.remove("pulse");
}

// SIMPLE FADE: for a moment every colour on the page gets a smooth
// transition (class "theme-fade", see the CSS), so the page fades
// gently into dark or light mode instead of changing all at once
let themeFadeTimer;

function fadeToTheme(mode) {
    document.body.classList.add("theme-fade");
    setTheme(mode);
    clearTimeout(themeFadeTimer);
    themeFadeTimer = setTimeout(function () {
        document.body.classList.remove("theme-fade");
        themeChanging = false;
    }, 650);
}

if (themeBtn) {
    let savedTheme = "light";
    try {
        savedTheme = localStorage.getItem("theme") || "light";
    } catch (error) {
        savedTheme = "light";
    }
    setTheme(savedTheme);

    themeBtn.addEventListener("click", function () {
        if (themeChanging) {
            return; // wait for the current animation to finish
        }
        hideThemeTip();
        const goDark = !document.body.classList.contains("dark");

        if (themeNoMotion) {
            setTheme(goDark ? "dark" : "light");
            return;
        }
        themeChanging = true;
        fadeToTheme(goDark ? "dark" : "light");
    });

    // show the hint a moment after the loading screen, then hide it after a few seconds
    setTimeout(function () {
        themeTip.classList.add("show");
        themeWrap.classList.add("pulse");
        setTimeout(hideThemeTip, 5500);
    }, 1700);

    document.getElementById("themeTipClose").addEventListener("click", hideThemeTip);
}

// Navbar: make it darker after the user scrolls down a little
const navbar = document.querySelector(".navbar");

function updateNavbar() {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
}

window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar(); // also check once when the page loads

// Logo popup: click the logo to open it big with heavy animations
// (all the animations are in the CSS, this code only adds / removes classes)
const logoImg = document.querySelector(".logo-img");
const logoPopup = document.getElementById("logoPopup");
const logoClose = document.getElementById("logoClose");

if (logoImg && logoPopup) {
    logoImg.addEventListener("click", function (event) {
        event.preventDefault(); // stop the logo link from opening the Home page
        logoPopup.classList.remove("closing");
        logoPopup.classList.add("open"); // starts flash, spin-in, rings and glow
    });

    function closeLogoPopup() {
        if (!logoPopup.classList.contains("open")) {
            return;
        }
        logoPopup.classList.add("closing"); // logo spins away

        // hide the popup after the closing animation finishes
        setTimeout(function () {
            logoPopup.classList.remove("open", "closing");
        }, 700);
    }

    // close with the X button, by clicking outside the logo, or with the Esc key
    logoClose.addEventListener("click", closeLogoPopup);

    logoPopup.addEventListener("click", function (event) {
        if (event.target === logoPopup) {
            closeLogoPopup();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeLogoPopup();
        }
    });
}

// =========================================
// SCROLL ANIMATIONS + SMOOTH SCROLLING (every page)
// =========================================
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. give each element its animation type
//    stagger = delay between items, groupSize = restart the delay every N items (one row)
function addAnim(selector, type, stagger, groupSize) {
    document.querySelectorAll(selector).forEach(function (el, index) {
        el.classList.add("anim");
        if (type) {
            el.classList.add(type);
        }
        if (stagger) {
            const position = groupSize ? index % groupSize : index;
            el.dataset.delay = (position * stagger) + "s";
        }
    });
}

let animObserver = null; // also used by the gallery opening animation

if (!reduceMotion && "IntersectionObserver" in window) {
    // all pages
    addAnim(".section-title", "zoom");
    addAnim(".section-intro", "");
    addAnim(".footer-about, .footer-links", "", 0.2);
    addAnim(".footer-small", "");

    // Home page
    // (Home uses a plain soft fade-up for everything, see index.css)
    addAnim(".welcome-text", "");
    addAnim(".welcome-img", "", 0.15);
    addAnim("#explore .explore-controls", ""); // the Gallery's filters have their own opening animation
    addAnim(".card", "", 0.08, 4);
    addAnim(".toggle-box", "");

    // About page
    addAnim(".mission-box", "zoom");
    addAnim(".core-card", "flip", 0.12, 4);
    addAnim(".team-buttons", "zoom");
    addAnim(".team-card", "flip", 0.12, 4);

    // Gallery page (the photo cards get theirs after the opening animation, see GALLERY PAGE)
    addAnim(".video-card:nth-child(odd)", "from-left");
    addAnim(".video-card:nth-child(even)", "from-right");

    // Contact page
    // (the contact box has its own opening animation, see CONTACT PAGE OPENING ANIMATION)
    // (the FAQ button box on the Contact page has its own opening animation)

    // FAQ page
    addAnim(".faq-tools", "zoom");
    addAnim(".faq-card:nth-child(odd)", "from-left", 0.08, 5);
    addAnim(".faq-card:nth-child(even)", "from-right", 0.08, 5);
    addAnim(".faq-help", "flip");

    // 2. play the animation when an element comes onto the screen,
    //    and reverse it when it leaves, so it works scrolling down AND up
    animObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            const el = entry.target;
            if (entry.isIntersecting) {
                el.style.transitionDelay = el.dataset.delay || "0s";
                el.classList.add("in-view");
                el.classList.remove("above");
            } else {
                el.style.transitionDelay = "0s";
                el.classList.remove("in-view");
                // left through the top of the screen? then come back down from above
                if (entry.boundingClientRect.top < 0) {
                    el.classList.add("above");
                } else {
                    el.classList.remove("above");
                }
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });

    document.querySelectorAll(".anim").forEach(function (el) {
        animObserver.observe(el);
    });
}

// HOME HERO CAROUSEL: 5 pictures (2 seconds each) and 1 video (3 seconds),
// or the visitor can go back / forward with the arrow buttons
// (the fade + slow zoom is done in index.css, the "active" class picks the slide)
const heroSlides = document.querySelectorAll(".hero-slide");
const heroDots = document.querySelectorAll(".hero-dot");
let heroIndex = 0;
let heroTimer;

// how long the current slide stays: data-time on the slide (the video), otherwise 2 seconds
function heroSlideTime() {
    return Number(heroSlides[heroIndex].dataset.time) || 2000;
}

function showHeroSlide(number) {
    const oldSlide = heroSlides[heroIndex];
    oldSlide.classList.remove("active");
    heroDots[heroIndex].classList.remove("active");
    heroIndex = (number + heroSlides.length) % heroSlides.length; // after the last one, go back to the first
    const newSlide = heroSlides[heroIndex];
    newSlide.classList.add("active");
    heroDots[heroIndex].classList.add("active");

    // the video starts from the beginning every time its slide comes in...
    const newVideo = newSlide.querySelector("video");
    if (newVideo) {
        newVideo.currentTime = 0;
        newVideo.play().catch(function () {
            // if the browser blocks playing, the poster picture is shown instead
        });
    }
    // ...and stops once its slide has faded out
    const oldVideo = oldSlide.querySelector("video");
    if (oldVideo) {
        setTimeout(function () {
            if (!oldSlide.classList.contains("active")) {
                oldVideo.pause();
            }
        }, 1200);
    }
}

function startHeroTimer() {
    clearTimeout(heroTimer);
    // restart the copper fill of the active bar so it matches the slide's time
    const dot = heroDots[heroIndex];
    dot.classList.remove("active");
    void dot.offsetWidth;
    dot.classList.add("active");

    heroTimer = setTimeout(function () {
        showHeroSlide(heroIndex + 1);
        startHeroTimer();
    }, heroSlideTime());
}

if (heroSlides.length > 1) {
    heroDots.forEach(function (dot, number) {
        dot.addEventListener("click", function () {
            showHeroSlide(number);
            startHeroTimer(); // start counting the slide's time again
        });
    });

    // arrow buttons: previous / next picture
    document.getElementById("heroPrev").addEventListener("click", function () {
        showHeroSlide(heroIndex - 1);
        startHeroTimer();
    });
    document.getElementById("heroNext").addEventListener("click", function () {
        showHeroSlide(heroIndex + 1);
        startHeroTimer();
    });
    // start after the loading screen has gone
    setTimeout(startHeroTimer, 1000);
}

// 3. while scrolling: progress bar + photo parallax + hero text fade
//    (requestAnimationFrame = at most one update per screen frame, light for slow PCs)
const scrollBar = document.getElementById("scrollBar");
const banner = document.querySelector(".hero, .page-banner");
const heroContent = document.querySelector(".hero-content");
let scrollTicking = false;

function updateOnScroll() {
    const scrolled = window.scrollY;
    const pageHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (scrollBar) {
        scrollBar.style.transform = "scaleX(" + Math.min(1, scrolled / pageHeight) + ")";
    }

    if (banner && !reduceMotion && scrolled < banner.offsetHeight) {
        // the photo layer moves slower than the page (parallax)
        banner.style.setProperty("--parallax", (scrolled * 0.4) + "px");

        if (heroContent) {
            // hero text moves down a little and fades away
            heroContent.style.transform = "translateY(" + (scrolled * 0.35) + "px)";
            heroContent.style.opacity = 1 - scrolled / (banner.offsetHeight * 0.8);
        }
    }
    scrollTicking = false;
}

window.addEventListener("scroll", function () {
    if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateOnScroll);
    }
}, { passive: true });
updateOnScroll();

// 4. smooth mouse-wheel scrolling: the page glides to where the wheel says
//    (touch screens and keyboard keep the normal browser scrolling)
if (!reduceMotion) {
    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let gliding = false;
    let lastTime = 0;

    function glide(time) {
        // same speed on fast and slow computers (based on time, not frames)
        const frameTime = lastTime ? Math.min(time - lastTime, 50) : 16.7;
        lastTime = time;
        const ease = 1 - Math.pow(1 - 0.12, frameTime / 16.7);

        currentY += (targetY - currentY) * ease;
        if (Math.abs(targetY - currentY) < 0.5) {
            currentY = targetY;
            gliding = false;
        }
        window.scrollTo({ top: currentY, behavior: "instant" });

        if (gliding) {
            requestAnimationFrame(glide);
        } else {
            lastTime = 0;
        }
    }

    window.addEventListener("wheel", function (event) {
        // let the browser handle zoom (Ctrl + wheel), sideways scrolling and the popups
        if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
            return;
        }
        if (document.querySelector(".logo-popup.open, .explore-modal.open")) {
            return;
        }
        event.preventDefault();

        if (!gliding) {
            targetY = window.scrollY; // start from where the page is now
            currentY = window.scrollY;
        }

        let amount = event.deltaY;
        if (event.deltaMode === 1) {
            amount *= 40;                   // wheel reported in lines
        } else if (event.deltaMode === 2) {
            amount *= window.innerHeight;   // wheel reported in pages
        }

        const maxY = document.documentElement.scrollHeight - window.innerHeight;
        targetY = Math.max(0, Math.min(maxY, targetY + amount));

        if (!gliding) {
            gliding = true;
            requestAnimationFrame(glide);
        }
    }, { passive: false });
}

// =========================================
// FILTERS, SEARCH AND MODAL (Home: Explore Mountaineering, Gallery: photos)
// Works for every grid with the class "filter-grid".
// =========================================
const modal = document.getElementById("exploreModal");
const filterGrids = document.querySelectorAll(".filter-grid");

// ---------- 1. FILTERS + SEARCH (one set for each grid) ----------
filterGrids.forEach(function (grid) {
    const section = grid.closest("section");
    const cards = Array.from(grid.querySelectorAll("[data-category]"));
    const filterButtons = section.querySelectorAll(".filter-btn");
    const filterIndicator = section.querySelector(".filter-indicator");
    const searchBox = section.querySelector(".explore-search-input");
    const emptyMessage = section.querySelector(".explore-empty");
    let activeFilter = "all";

    // show how many cards are in each filter
    filterButtons.forEach(function (button) {
        const filter = button.dataset.filter;
        const total = filter === "all" ? cards.length : cards.filter(function (card) {
            return card.dataset.category === filter;
        }).length;
        button.querySelector(".count").textContent = total;
    });

    // move the copper pill behind the active button
    function moveIndicator(button) {
        filterIndicator.style.width = button.offsetWidth + "px";
        filterIndicator.style.height = button.offsetHeight + "px";
        filterIndicator.style.transform = "translate(" + button.offsetLeft + "px, " + button.offsetTop + "px)";
    }

    function placeIndicatorNow() {
        filterIndicator.style.transition = "none";   // no slide on first placement
        moveIndicator(section.querySelector(".filter-btn.active"));
        filterIndicator.offsetWidth;                 // let the browser apply it
        filterIndicator.style.transition = "";
    }

    placeIndicatorNow();
    window.addEventListener("load", placeIndicatorNow);    // after the font has loaded
    window.addEventListener("resize", placeIndicatorNow);

    // does this card match the chosen filter and the search words?
    function cardMatches(card) {
        const inFilter = activeFilter === "all" || card.dataset.category === activeFilter;
        const words = searchBox.value.trim().toLowerCase();
        return inFilter && (words === "" || card.textContent.toLowerCase().includes(words));
    }

    function applyFilter() {
        // remember where every visible card is now (for the smooth "move" animation)
        const oldPositions = new Map();
        cards.forEach(function (card) {
            if (!card.classList.contains("is-hidden")) {
                oldPositions.set(card, card.getBoundingClientRect());
            }
        });

        // 1) cards that must go: fade away
        const outTime = reduceMotion ? 0 : 250;
        cards.forEach(function (card) {
            if (!card.classList.contains("is-hidden") && !cardMatches(card) && !reduceMotion) {
                card.animate([
                    { opacity: 1, transform: "scale(1)" },
                    { opacity: 0, transform: "scale(0.96)" }
                ], { duration: outTime, easing: "ease-in", fill: "forwards" });
            }
        });

        setTimeout(function () {
            // 2) show / hide the cards for real (worked out again, so fast clicks stay correct)
            const newlyShown = [];
            cards.forEach(function (card) {
                card.getAnimations().forEach(function (animation) {
                    animation.cancel();
                });
                if (cardMatches(card)) {
                    if (card.classList.contains("is-hidden")) {
                        newlyShown.push(card);
                    }
                    card.classList.remove("is-hidden");
                    card.classList.add("in-view");
                    card.classList.remove("above");
                } else {
                    card.classList.add("is-hidden");
                }
            });

            if (!reduceMotion) {
                // 3) cards that stayed glide from their old place to the new one
                oldPositions.forEach(function (oldBox, card) {
                    if (card.classList.contains("is-hidden") || newlyShown.includes(card)) {
                        return;
                    }
                    const newBox = card.getBoundingClientRect();
                    const moveX = oldBox.left - newBox.left;
                    const moveY = oldBox.top - newBox.top;
                    if (moveX || moveY) {
                        card.animate([
                            { transform: "translate(" + moveX + "px, " + moveY + "px)" },
                            { transform: "translate(0, 0)" }
                        ], { duration: 550, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
                    }
                });

                // 4) new cards pop in one after another
                newlyShown.forEach(function (card, index) {
                    card.animate([
                        { opacity: 0, transform: "translateY(20px)" },
                        { opacity: 1, transform: "translateY(0)" }
                    ], { duration: 450, delay: index * 70, easing: "ease-out", fill: "backwards" });
                });
            }

            // nothing left? show the "nothing found" message
            emptyMessage.hidden = cards.some(function (card) {
                return !card.classList.contains("is-hidden");
            });
        }, outTime);
    }

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            if (button.classList.contains("active")) {
                return;
            }
            filterButtons.forEach(function (b) {
                b.classList.remove("active");
            });
            button.classList.add("active");
            moveIndicator(button);
            activeFilter = button.dataset.filter;
            applyFilter();
        });
    });

    // search: wait until the user stops typing for a moment
    let searchTimer;
    searchBox.addEventListener("input", function () {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(applyFilter, 250);
    });

    // open the modal when a card is clicked (or Enter / Space is pressed on it)
    cards.forEach(function (card) {
        card.addEventListener("click", function () {
            openModal(card);
        });
        card.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openModal(card);
            }
        });
    });
});

// ---------- 2. THE MODAL (one per page, shared by the cards) ----------
const modalBox = document.getElementById("modalBox");
const modalImg = document.getElementById("modalImg");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalCount = document.getElementById("modalCount");
const modalClose = document.getElementById("modalClose");
let currentCard = null;
let modalClosing = false;

// the cards in the same grid that are not hidden by the filter
function visibleCards(card) {
    return Array.from(card.closest(".filter-grid").querySelectorAll("[data-category]")).filter(function (c) {
        return !c.classList.contains("is-hidden");
    });
}

// copy the card's details into the modal and replay the content animations
function fillModal(card) {
    const img = card.querySelector("img");
    modalImg.src = img.src.replace(/w=\d+/, "w=1200"); // bigger photo for the modal
    modalImg.alt = img.alt;
    const tag = card.querySelector(".card-tag");
    modalTag.textContent = tag ? tag.textContent : card.dataset.label;
    modalTitle.textContent = card.querySelector("h3").textContent;
    modalText.innerHTML = card.querySelector(".card-details").innerHTML;

    // each paragraph / point comes in a little after the one before
    modalText.querySelectorAll("p, li").forEach(function (item, index) {
        item.style.animationDelay = (0.4 + index * 0.08) + "s";
    });

    const list = visibleCards(card);
    modalCount.textContent = (list.indexOf(card) + 1) + " / " + list.length;

    modal.classList.remove("content-in");
    modal.offsetWidth; // restart the CSS animations
    modal.classList.add("content-in");
    modalBox.querySelector(".modal-content").scrollTop = 0;
    currentCard = card;
}

// the transform that makes the modal box sit exactly on top of the card
function cardTransform(card) {
    const from = card.getBoundingClientRect();
    const to = modalBox.getBoundingClientRect();
    const moveX = (from.left + from.width / 2) - (to.left + to.width / 2);
    const moveY = (from.top + from.height / 2) - (to.top + to.height / 2);
    return "translate(" + moveX + "px, " + moveY + "px) scale(" + (from.width / to.width) + ", " + (from.height / to.height) + ")";
}

function openModal(card) {
    fillModal(card);
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // stop the page behind from scrolling

    requestAnimationFrame(function () {
        modal.classList.add("show"); // backdrop fades in
    });

    if (!reduceMotion) {
        // the box grows out of the clicked card, overshoots a little, then settles
        modalBox.animate([
            { transform: cardTransform(card), opacity: 0.3, borderRadius: "12px" },
            { transform: "translate(0, 0) scale(1.04) rotate(0.5deg)", opacity: 1, offset: 0.7 },
            { transform: "none", opacity: 1 }
        ], { duration: 750, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
    }
    modalClose.focus({ preventScroll: true });
}

function closeModal() {
    if (!modal.classList.contains("open") || modalClosing) {
        return;
    }
    modalClosing = true;
    modal.classList.add("closing");
    modal.classList.remove("show");

    function finish() {
        modal.classList.remove("open", "closing", "content-in");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        modalClosing = false;
        if (currentCard) {
            currentCard.focus({ preventScroll: true });
        }
    }

    if (reduceMotion || !currentCard || currentCard.classList.contains("is-hidden")) {
        finish();
        return;
    }

    // the box shrinks back into its card while spinning slightly
    const shrink = modalBox.animate([
        { transform: "none", opacity: 1 },
        { transform: "scale(1.03)", opacity: 1, offset: 0.2 },
        { transform: cardTransform(currentCard) + " rotate(-3deg)", opacity: 0 }
    ], { duration: 550, easing: "cubic-bezier(0.6, 0, 0.4, 1)", fill: "forwards" });

    shrink.onfinish = function () {
        shrink.cancel();
        finish();
    };
}

// previous / next card inside the modal
function showSibling(step) {
    const list = visibleCards(currentCard);
    const index = list.indexOf(currentCard);
    fillModal(list[(index + step + list.length) % list.length]);
}

if (modal) {
    // close: X button, click on the dark background, or Esc
    modalClose.addEventListener("click", closeModal);
    document.getElementById("modalBackdrop").addEventListener("click", closeModal);

    document.getElementById("modalPrev").addEventListener("click", function () {
        showSibling(-1);
    });
    document.getElementById("modalNext").addEventListener("click", function () {
        showSibling(1);
    });

    document.addEventListener("keydown", function (event) {
        if (!modal.classList.contains("open")) {
            return;
        }
        if (event.key === "Escape") {
            closeModal();
        } else if (event.key === "ArrowRight") {
            showSibling(1);
        } else if (event.key === "ArrowLeft") {
            showSibling(-1);
        }
    });
}

// =========================================
// SHOW / HIDE BUTTONS WITH A SIMPLE FADE
// used by "Show Mountains" (Home page) and "Show Videos" (Gallery page)
// SHOW: the cards fade in and rise a little, one after another
// HIDE: the cards fade out together, then the space closes
// =========================================
const burstNoMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// t = { btn, grid, showText, hideText, onHide (optional) }
function setupBurstToggle(t) {
    if (!t.btn || !t.grid) {
        return;
    }
    t.busy = false;

    t.btn.addEventListener("click", function () {
        const showing = t.grid.classList.contains("hidden");

        if (burstNoMotion) {
            t.grid.classList.toggle("hidden");
            t.btn.textContent = showing ? t.hideText : t.showText;
            if (!showing && t.onHide) {
                t.onHide();
            }
            return;
        }
        if (t.busy) {
            return; // wait until the current animation is done
        }
        t.busy = true;

        if (showing) {
            simpleShowCards(t);
        } else {
            simpleHideCards(t);
        }
    });
}

// the cards just fade in one after another, and fade out together when hidden
function simpleShowCards(t) {
    const cards = Array.from(t.grid.children);
    t.grid.classList.remove("hidden");
    t.btn.textContent = t.hideText;

    cards.forEach(function (card, i) {
        card.animate([
            { opacity: 0, transform: "translateY(25px)" },
            { opacity: 1, transform: "translateY(0)" }
        ], { duration: 500, delay: i * 120, easing: "ease-out", fill: "backwards" });
    });

    setTimeout(function () {
        t.busy = false;
    }, 500 + (cards.length - 1) * 120);
}

function simpleHideCards(t) {
    if (t.onHide) {
        t.onHide();
    }
    t.btn.textContent = t.showText;
    t.grid.animate([
        { opacity: 1 },
        { opacity: 0 }
    ], { duration: 300, easing: "ease-in", fill: "forwards" });

    setTimeout(function () {
        t.grid.classList.add("hidden");
        t.grid.getAnimations().forEach(function (anim) {
            anim.cancel();
        });
        t.busy = false;
    }, 300);
}

// Famous Mountains: Show / Hide button (only on the Home page), simple fade
setupBurstToggle({
    btn: document.getElementById("mountainBtn"),
    grid: document.getElementById("mountainGrid"),
    showText: "Show Mountains",
    hideText: "Hide Mountains"
});

// =========================================
// ABOUT PAGE OPENING ANIMATION ("About Alpine Ascents" section)
// plays right after the banner text, or when the visitor scrolls to it:
// the title wipes in, the paragraphs rise out of a blur, and a copper
// block sweeps over the photo and uncovers it while the photo zooms out
// =========================================
const aboutIntro = document.querySelector(".about-intro");

function playAboutIntro() {
    const smooth = "cubic-bezier(0.2, 0.8, 0.2, 1)";
    const photoBox = aboutIntro.querySelector(".welcome-img");
    const photo = photoBox.querySelector("img");
    aboutIntro.classList.remove("intro-wait");

    // 1) title wipes in from the left (its copper underline comes with it)
    aboutIntro.querySelector(".section-title").animate([
        { clipPath: "inset(0 100% 0 0)", transform: "translateX(-30px)" },
        { clipPath: "inset(0 0% 0 0)", transform: "translateX(0)" }
    ], { duration: 900, easing: "cubic-bezier(0.7, 0, 0.2, 1)", fill: "backwards" });

    // 2) paragraphs rise out of a soft blur, one after the other
    aboutIntro.querySelectorAll(".welcome-text p").forEach(function (paragraph, i) {
        paragraph.animate([
            { opacity: 0, transform: "translateY(30px)", filter: "blur(6px)" },
            { opacity: 1, transform: "translateY(0)", filter: "blur(0)" }
        ], { duration: 800, delay: 300 + i * 160, easing: smooth, fill: "backwards" });
    });

    // 3) copper block grows over the photo from the left, then shrinks away to the right
    const block = document.createElement("span");
    block.className = "reveal-block";
    photoBox.appendChild(block);
    block.animate([
        { transform: "scaleX(0)", transformOrigin: "left center" },
        { transform: "scaleX(1)", transformOrigin: "left center", offset: 0.5 },
        { transform: "scaleX(1)", transformOrigin: "right center", offset: 0.5 },
        { transform: "scaleX(0)", transformOrigin: "right center" }
    ], { duration: 1100, delay: 200, easing: "cubic-bezier(0.7, 0, 0.3, 1)", fill: "both" });

    // 4) while the block covers it, the photo appears and starts zooming out
    setTimeout(function () {
        aboutIntro.classList.remove("photo-wait");
        photo.animate([
            { transform: "scale(1.35)" },
            { transform: "scale(1)" }
        ], { duration: 1400, easing: smooth });
    }, 750);

    setTimeout(function () {
        block.remove();
    }, 1400);
}

if (aboutIntro && !reduceMotion && "IntersectionObserver" in window) {
    // take these elements away from the normal scroll animations
    aboutIntro.querySelectorAll(".anim").forEach(function (el) {
        if (animObserver) {
            animObserver.unobserve(el);
        }
        el.classList.remove("anim", "from-left", "from-right", "zoom", "in-view", "above");
    });
    aboutIntro.classList.add("intro-wait", "photo-wait"); // hidden until it plays

    let aboutReady = false;   // the banner text has come in
    let aboutSeen = false;    // the section is on the screen
    let aboutPlayed = false;

    function tryAboutIntro() {
        if (aboutReady && aboutSeen && !aboutPlayed) {
            aboutPlayed = true;
            playAboutIntro();
        }
    }

    setTimeout(function () {
        aboutReady = true;
        tryAboutIntro();
    }, 1600);

    const aboutWatcher = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
            aboutSeen = true;
            aboutWatcher.disconnect();
            tryAboutIntro();
        }
    }, { threshold: 0.15 });
    aboutWatcher.observe(aboutIntro);
}

// About page: Show Team / Hide Team buttons for the technical team
const showTeamBtn = document.getElementById("showTeamBtn");
const hideTeamBtn = document.getElementById("hideTeamBtn");
const techTeam = document.getElementById("techTeam");

if (showTeamBtn && hideTeamBtn && techTeam) {
    showTeamBtn.addEventListener("click", function () {
        techTeam.classList.remove("hidden");
    });

    hideTeamBtn.addEventListener("click", function () {
        techTeam.classList.add("hidden");
    });
}

// =========================================
// BOTTOM TICKER (every page): today's date and the time
// =========================================
const ticker = document.createElement("div");
ticker.className = "ticker";
ticker.setAttribute("role", "status");

const tickerItems =
    '<span class="ticker-item">&#128197; <span class="tk-date"></span></span>' +
    '<span class="ticker-item">&#128339; <span class="tk-time"></span></span>' +
    '<span class="ticker-item">&#9968;&#65039; Alpine Ascents &middot; climb safe, come home</span>';
const tickerText = tickerItems + tickerItems + tickerItems; // repeated so it fills wide screens

// two identical groups so the loop never shows a gap
ticker.innerHTML =
    '<div class="ticker-track">' +
        '<div class="ticker-group">' + tickerText + '</div>' +
        '<div class="ticker-group" aria-hidden="true">' + tickerText + '</div>' +
    '</div>';
document.body.appendChild(ticker);

// the date and time update every second
function updateTickerClock() {
    const now = new Date();
    const date = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const time = now.toLocaleTimeString("en-US");
    ticker.querySelectorAll(".tk-date").forEach(function (el) { el.textContent = date; });
    ticker.querySelectorAll(".tk-time").forEach(function (el) { el.textContent = time; });
}

updateTickerClock();
setInterval(updateTickerClock, 1000);

// =========================================
// GUIDE PAGE: clubs list + Google Map
// The map starts at our main location; clicking a club shows that club instead.
// =========================================
const clubMap = document.getElementById("clubMap");

if (clubMap) {
    const clubButtons = document.querySelectorAll("#clubList .list-group-item");

    // put a place on the Google Map (the place name goes into the map's web address)
    function showOnMap(place, zoom) {
        clubMap.src = "https://maps.google.com/maps?q=" + encodeURIComponent(place) + "&z=" + zoom + "&output=embed";
    }

    // click a place: highlight it (Bootstrap "active" class) and show it on the map
    clubButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            clubButtons.forEach(function (other) {
                other.classList.remove("active");
            });
            button.classList.add("active");
            showOnMap(button.dataset.map, button.dataset.zoom || 12);
        });
    });
}

// Demo visitor counter (only on the Home page)
// This is a sample number for our student project, not real visitors
const visitorCount = document.getElementById("visitorCount");

if (visitorCount) {
    let visitors = 1250;     // demo starting number
    const duration = 1500;   // counting animation time in milliseconds
    const startTime = Date.now();

    // count up from 0 to the demo number when the page loads
    const counter = setInterval(function () {
        const progress = Math.min((Date.now() - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // slows down near the end
        visitorCount.textContent = Math.floor(eased * visitors).toLocaleString("en-US");

        if (progress === 1) {
            clearInterval(counter);
            setTimeout(addVisitor, 5000);
        }
    }, 30);

    // every few seconds add one more "visitor" for the demo
    function addVisitor() {
        visitors = visitors + 1;
        visitorCount.textContent = visitors.toLocaleString("en-US");
        visitorCount.classList.add("bump");

        setTimeout(function () {
            visitorCount.classList.remove("bump");
        }, 400);

        // wait between 5 and 10 seconds before the next one
        setTimeout(addVisitor, 5000 + Math.random() * 5000);
    }
}

// =========================================
// GALLERY PAGE (videos)
// (the photo animations are in the shared scroll animations above)
// =========================================

// 1. Videos: when one video starts playing, pause the other one
const videos = document.querySelectorAll(".video-card video");

videos.forEach(function (video) {
    video.addEventListener("play", function () {
        videos.forEach(function (other) {
            if (other !== video) {
                other.pause();
            }
        });
    });
});

// 2. Opening animation: when the page opens, the photo cards simply fade in
//    and rise a little, one after another. After that the normal scroll
//    animations take over.
const galleryCards = Array.from(document.querySelectorAll(".gallery-item"));

function galleryIntro() {
    const fadeTime = 550;   // how long one card takes to fade in
    const gap = 80;         // time between two cards

    galleryCards.forEach(function (card, i) {
        card.animate([
            { opacity: 0, transform: "translateY(20px)" },
            { opacity: 1, transform: "translateY(0)" }
        ], { duration: fadeTime, delay: i * gap, easing: "ease-out", fill: "backwards" });
    });

    // every card is now hidden by its own animation, so the grid can be shown
    galleryCards[0].parentElement.classList.remove("intro-wait");

    // when all cards are in, hand them over to the scroll animations
    setTimeout(function () {
        galleryCards.forEach(function (card, i) {
            if (!animObserver) {
                return;
            }
            const box = card.getBoundingClientRect();
            card.classList.add("anim");
            card.dataset.delay = ((i % 4) * 0.1) + "s";
            if (box.top < window.innerHeight && box.bottom > 0) {
                card.classList.add("in-view"); // already on screen: no second animation
            }
            animObserver.observe(card);
        });
    }, (galleryCards.length - 1) * gap + fadeTime + 50);
}

if (galleryCards.length && !reduceMotion) {
    galleryCards[0].parentElement.classList.add("intro-wait"); // keep the cards hidden until the show starts
    setTimeout(galleryIntro, 1300); // after the loading screen and the filters' entrance (below)
}

// Opening animation for the filters + search box (plays right before the cards):
// the white bar stretches open, the buttons flip down one by one, the number
// badges pop, the copper pill grows and the search box slides in from the right
const galleryControls = document.querySelector(".gallery .explore-controls");

if (galleryControls && !reduceMotion) {
    const filterBar = galleryControls.querySelector(".filter-bar");
    const filterPill = filterBar.querySelector(".filter-indicator");
    const searchLabel = galleryControls.querySelector(".explore-search");
    const start = 950; // right after the loading screen lifts away

    filterBar.animate([
        { opacity: 0, transform: "scaleX(0.15)" },
        { opacity: 1, transform: "scaleX(1.04)", offset: 0.7 },
        { opacity: 1, transform: "scaleX(1)" }
    ], { duration: 700, delay: start, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "backwards" });

    filterBar.querySelectorAll(".filter-btn").forEach(function (button, i) {
        button.animate([
            { opacity: 0, transform: "perspective(400px) translateY(-24px) rotateX(-90deg)" },
            { opacity: 1, transform: "perspective(400px) translateY(0) rotateX(0)" }
        ], { duration: 600, delay: start + 300 + i * 90, easing: "cubic-bezier(0.2, 0.8, 0.2, 1.3)", fill: "backwards" });

        button.querySelector(".count").animate([
            { transform: "scale(0)" },
            { transform: "scale(1.4)", offset: 0.6 },
            { transform: "scale(1)" }
        ], { duration: 450, delay: start + 650 + i * 90, fill: "backwards" });
    });

    // "scale" (not "transform") so the pill keeps its position set by the filter code
    filterPill.animate([
        { opacity: 0, scale: "0.2" },
        { opacity: 1, scale: "1" }
    ], { duration: 600, delay: start + 350, easing: "cubic-bezier(0.2, 0.8, 0.2, 1.4)", fill: "backwards" });

    searchLabel.animate([
        { opacity: 0, transform: "translateX(80px) scale(0.9)" },
        { opacity: 1, transform: "translateX(0) scale(1)" }
    ], { duration: 750, delay: start + 400, easing: "cubic-bezier(0.2, 0.8, 0.2, 1.2)", fill: "backwards" });

    searchLabel.querySelector("svg").animate([
        { transform: "rotate(-200deg) scale(0)" },
        { transform: "rotate(0deg) scale(1)" }
    ], { duration: 700, delay: start + 700, easing: "cubic-bezier(0.2, 0.8, 0.2, 1.3)", fill: "backwards" });
}

// 3. Show / Hide button for the videos (same simple fade as "Show Mountains")
setupBurstToggle({
    btn: document.getElementById("videoBtn"),
    grid: document.getElementById("videoGrid"),
    showText: "Show Videos",
    hideText: "Hide Videos",
    onHide: function () {
        // stop any video that is playing
        videos.forEach(function (video) {
            video.pause();
        });
    }
});

// =========================================
// FAQ PAGE (faq.html)
// =========================================
const faqNoMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. Banner heading: wrap every letter in a span so they can drop in one by one
const splitTitle = document.querySelector(".split-title");

if (splitTitle && !faqNoMotion) {
    const words = splitTitle.textContent.trim().split(" ");
    let letterNumber = 0;
    splitTitle.setAttribute("aria-label", splitTitle.textContent.trim()); // screen readers read the whole title
    splitTitle.innerHTML = words.map(function (word) {
        const letters = word.split("").map(function (letter) {
            letterNumber++;
            return '<span class="char" aria-hidden="true" style="--i: ' + letterNumber + '">' + letter + "</span>";
        }).join("");
        return '<span class="word">' + letters + "</span>";
    }).join(" ");
}

// 2. Banner snow: little snowflakes with random size, speed and drift
const bannerSnow = document.getElementById("bannerSnow");

if (bannerSnow && !faqNoMotion) {
    const flakes = window.innerWidth < 600 ? 25 : 45;
    for (let i = 0; i < flakes; i++) {
        const flake = document.createElement("span");
        const size = 2 + Math.random() * 4;
        const time = 6 + Math.random() * 8;
        flake.style.left = (Math.random() * 100) + "%";
        flake.style.width = size + "px";
        flake.style.height = size + "px";
        flake.style.opacity = 0.35 + Math.random() * 0.55;
        flake.style.animationDuration = time + "s";
        flake.style.animationDelay = (-Math.random() * time) + "s"; // already falling when the page opens
        flake.style.setProperty("--x", ((Math.random() - 0.5) * 120) + "px");
        bannerSnow.appendChild(flake);
    }
}

// 3. Accordion: click a question to open its answer (only one open at a time)
//    the height grows / shrinks smoothly and the text slides in with a soft blur
const faqCards = Array.from(document.querySelectorAll(".faq-card"));

function openFaqCard(card) {
    const panel = card.querySelector(".faq-a");
    const inner = card.querySelector(".faq-a-inner");
    const from = panel.offsetHeight; // in case it was still closing

    card.classList.add("open");
    card.querySelector(".faq-q").setAttribute("aria-expanded", "true");
    panel.getAnimations().forEach(function (anim) { anim.cancel(); });
    panel.style.height = "auto";

    if (faqNoMotion) {
        return;
    }
    const to = panel.offsetHeight;
    panel.animate([
        { height: from + "px" },
        { height: to + "px" }
    ], { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });

    inner.animate([
        { opacity: 0, transform: "translateY(-14px)", filter: "blur(5px)" },
        { opacity: 1, transform: "translateY(0)", filter: "blur(0)" }
    ], { duration: 650, delay: 120, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" });
}

function closeFaqCard(card) {
    const panel = card.querySelector(".faq-a");
    const inner = card.querySelector(".faq-a-inner");
    const from = panel.offsetHeight;

    card.classList.remove("open");
    card.querySelector(".faq-q").setAttribute("aria-expanded", "false");
    panel.getAnimations().forEach(function (anim) { anim.cancel(); });
    panel.style.height = "0px";

    if (faqNoMotion || from === 0) {
        return;
    }
    panel.animate([
        { height: from + "px" },
        { height: "0px" }
    ], { duration: 480, easing: "cubic-bezier(0.65, 0, 0.35, 1)" });

    inner.animate([
        { opacity: 1, transform: "translateY(0)" },
        { opacity: 0, transform: "translateY(-10px)" }
    ], { duration: 300, easing: "ease-in" });
}

// copper ripple from the spot that was clicked
function faqRipple(button, event) {
    const box = button.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "faq-ripple";
    // keyboard clicks have no mouse position, so use the middle of the button
    const x = event.clientX ? event.clientX - box.left : box.width / 2;
    const y = event.clientY ? event.clientY - box.top : box.height / 2;
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    button.appendChild(ripple);
    setTimeout(function () {
        ripple.remove();
    }, 750);
}

faqCards.forEach(function (card) {
    const button = card.querySelector(".faq-q");

    button.addEventListener("click", function (event) {
        if (!faqNoMotion) {
            faqRipple(button, event);
        }
        const wasOpen = card.classList.contains("open");

        faqCards.forEach(function (other) {
            if (other !== card && other.classList.contains("open")) {
                closeFaqCard(other);
            }
        });

        if (wasOpen) {
            closeFaqCard(card);
        } else {
            openFaqCard(card);
        }
    });
});

// 4. Search: hide the questions that do not match and highlight the matching words
const faqSearch = document.getElementById("faqSearch");
const faqCount = document.getElementById("faqCount");
const faqEmpty = document.getElementById("faqEmpty");

// make text safe to put inside innerHTML
function escapeHtml(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// wraps every place the search word appears in <mark>
function highlightText(text, term) {
    if (!term) {
        return escapeHtml(text);
    }
    const lower = text.toLowerCase();
    let result = "";
    let position = 0;
    let found = lower.indexOf(term);
    while (found !== -1) {
        result += escapeHtml(text.slice(position, found)) + "<mark>" + escapeHtml(text.slice(found, found + term.length)) + "</mark>";
        position = found + term.length;
        found = lower.indexOf(term, position);
    }
    return result + escapeHtml(text.slice(position));
}

function hideFaqCardForSearch(card) {
    if (card.classList.contains("open")) {
        closeFaqCard(card);
    }
    card.classList.add("is-hidden");
    if (faqNoMotion) {
        card.classList.add("gone");
        return;
    }
    card.animate([
        { opacity: 1, transform: "translateX(0) scale(1)" },
        { opacity: 0, transform: "translateX(60px) scale(0.92)" }
    ], { duration: 320, easing: "ease-in", fill: "forwards" });
    card.hideTimer = setTimeout(function () {
        card.classList.add("gone");
        card.getAnimations().forEach(function (anim) { anim.cancel(); });
    }, 320);
}

function showFaqCardForSearch(card, order) {
    clearTimeout(card.hideTimer);
    card.getAnimations().forEach(function (anim) { anim.cancel(); });
    card.classList.remove("is-hidden", "gone");
    if (faqNoMotion) {
        return;
    }
    card.animate([
        { opacity: 0, transform: "translateX(-60px) scale(0.92)" },
        { opacity: 1, transform: "translateX(0) scale(1)" }
    ], { duration: 500, delay: order * 50, easing: "cubic-bezier(0.2, 0.8, 0.2, 1.2)", fill: "backwards" });
}

function runFaqSearch() {
    const term = faqSearch.value.trim().toLowerCase();
    let shown = 0;

    faqCards.forEach(function (card) {
        const questionBox = card.querySelector(".faq-q-text");
        if (!card.dataset.question) {
            card.dataset.question = questionBox.textContent.trim(); // remember the original text
        }
        const question = card.dataset.question;
        const answer = card.querySelector(".faq-a-inner").textContent.toLowerCase();
        const matches = term === "" || question.toLowerCase().includes(term) || answer.includes(term);

        questionBox.innerHTML = highlightText(question, term);

        if (matches) {
            if (card.classList.contains("is-hidden")) {
                showFaqCardForSearch(card, shown);
            }
            shown++;
        } else if (!card.classList.contains("is-hidden")) {
            hideFaqCardForSearch(card);
        }
    });

    // update the counter with a little jump
    if (faqCount.textContent !== String(shown)) {
        faqCount.textContent = shown;
        faqCount.classList.remove("bump");
        void faqCount.offsetWidth; // restart the CSS animation
        faqCount.classList.add("bump");
    }
    faqEmpty.hidden = shown !== 0;
}

if (faqSearch) {
    let faqSearchTimer;
    faqSearch.addEventListener("input", function () {
        clearTimeout(faqSearchTimer);
        faqSearchTimer = setTimeout(runFaqSearch, 200); // wait until the user stops typing
    });
}

// =========================================
// CONTACT PAGE OPENING ANIMATION (plays once, right after the loading screen)
// the box rises up, both halves open like curtains, then the details
// and the form fields come in one by one and the button pops
// =========================================
const contactBox = document.querySelector(".contact-box");

if (contactBox && !reduceMotion) {
    const start = 900; // right after the loading screen lifts away
    const smooth = "cubic-bezier(0.2, 0.8, 0.2, 1)";
    const bouncy = "cubic-bezier(0.2, 0.8, 0.2, 1.4)";

    // fill "backwards" = the element stays hidden until its turn comes
    function play(element, frames, delay, duration, easing) {
        element.animate(frames, { duration: duration, delay: start + delay, easing: easing || smooth, fill: "backwards" });
    }

    // 1) the whole box rises up
    play(contactBox, [
        { opacity: 0, transform: "translateY(60px) scale(0.94)" },
        { opacity: 1, transform: "translateY(0) scale(1)" }
    ], 0, 900);

    // 2) left half opens from the left, right half from the right (curtain wipe)
    play(document.querySelector(".contact-info"), [
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0 0 0)" }
    ], 150, 900, "cubic-bezier(0.7, 0, 0.2, 1)");

    play(document.querySelector(".contact-form"), [
        { clipPath: "inset(0 0 0 100%)" },
        { clipPath: "inset(0 0 0 0)" }
    ], 250, 900, "cubic-bezier(0.7, 0, 0.2, 1)");

    // 3) headings drop in, intro text rises
    document.querySelectorAll(".contact-info h2, .contact-form h2").forEach(function (heading) {
        play(heading, [
            { opacity: 0, transform: "translateY(-30px)", letterSpacing: "8px" },
            { opacity: 1, transform: "translateY(0)", letterSpacing: "0px" }
        ], 650, 800);
    });

    play(document.querySelector(".contact-info > p"), [
        { opacity: 0, transform: "translateY(20px)" },
        { opacity: 1, transform: "translateY(0)" }
    ], 800, 700);

    // 4) contact details slide in one by one, their round icons spin in
    document.querySelectorAll(".info-item").forEach(function (item, i) {
        play(item, [
            { opacity: 0, transform: "translateX(-50px)" },
            { opacity: 1, transform: "translateX(0)" }
        ], 900 + i * 120, 700);

        play(item.querySelector(".icon"), [
            { transform: "scale(0) rotate(-180deg)" },
            { transform: "scale(1.25) rotate(10deg)", offset: 0.7 },
            { transform: "scale(1) rotate(0deg)" }
        ], 950 + i * 120, 700);
    });

    // 5) form fields rise up one by one (label together with its box)
    document.querySelectorAll(".contact-form label").forEach(function (label, i) {
        const field = document.getElementById(label.htmlFor);
        [label, field].forEach(function (element) {
            play(element, [
                { opacity: 0, transform: "translateY(25px)" },
                { opacity: 1, transform: "translateY(0)" }
            ], 850 + i * 110, 650);
        });
    });

    // 6) the send button pops in last
    play(document.querySelector(".contact-form .btn"), [
        { opacity: 0, transform: "scale(0.5)" },
        { opacity: 1, transform: "scale(1.1)", offset: 0.7 },
        { opacity: 1, transform: "scale(1)" }
    ], 1400, 600, bouncy);
}

// FAQ BUTTON BOX (Contact page): plays after the contact box animation,
// or later when the visitor scrolls down to it (so it is never missed)
// the box opens out of a thin line, the texts come in, the button flies in
const faqCtaBox = document.querySelector(".faq-cta-box");

function playFaqCta() {
    const smooth = "cubic-bezier(0.2, 0.8, 0.2, 1)";
    faqCtaBox.classList.remove("cta-wait");

    // 1) the box opens out of a thin copper line in the middle
    faqCtaBox.animate([
        { clipPath: "inset(48% 50% 48% 50% round 18px)", opacity: 0, transform: "scale(0.96)" },
        { clipPath: "inset(48% 0% 48% 0% round 18px)", opacity: 1, offset: 0.35 },
        { clipPath: "inset(0% 0% 0% 0% round 18px)", opacity: 1, transform: "scale(1)" }
    ], { duration: 1000, easing: "cubic-bezier(0.7, 0, 0.2, 1)" });

    // 2) the small heading's letters close up, the title rises out of a blur, then the text
    faqCtaBox.querySelector(".faq-small-heading").animate([
        { opacity: 0, letterSpacing: "14px" },
        { opacity: 1, letterSpacing: "3px" }
    ], { duration: 800, delay: 550, easing: smooth, fill: "backwards" });

    faqCtaBox.querySelector("h2").animate([
        { opacity: 0, transform: "translateY(30px)", filter: "blur(8px)" },
        { opacity: 1, transform: "translateY(0)", filter: "blur(0)" }
    ], { duration: 800, delay: 650, easing: smooth, fill: "backwards" });

    faqCtaBox.querySelector(".faq-cta-text p:last-child").animate([
        { opacity: 0, transform: "translateY(20px)" },
        { opacity: 1, transform: "translateY(0)" }
    ], { duration: 700, delay: 800, easing: smooth, fill: "backwards" });

    // 3) the button flies in from the right with a bounce, then its arrow nudges twice
    faqCtaBox.querySelector(".faq-cta-btn").animate([
        { opacity: 0, transform: "translateX(140px) scale(0.6) rotate(8deg)" },
        { opacity: 1, transform: "translateX(-10px) scale(1.08) rotate(-2deg)", offset: 0.7 },
        { opacity: 1, transform: "translateX(0) scale(1) rotate(0deg)" }
    ], { duration: 900, delay: 900, easing: smooth, fill: "backwards" });

    faqCtaBox.querySelector(".faq-cta-arrow").animate([
        { transform: "translateX(0)" },
        { transform: "translateX(10px)" },
        { transform: "translateX(0)" },
        { transform: "translateX(10px)" },
        { transform: "translateX(0)" }
    ], { duration: 900, delay: 1800, easing: "ease-in-out" });
}

if (faqCtaBox && !reduceMotion && "IntersectionObserver" in window) {
    faqCtaBox.classList.add("cta-wait"); // hidden until it plays
    let ctaReady = false;   // the contact box animation is done
    let ctaSeen = false;    // the box is on the screen
    let ctaPlayed = false;

    function tryFaqCta() {
        if (ctaReady && ctaSeen && !ctaPlayed) {
            ctaPlayed = true;
            playFaqCta();
        }
    }

    setTimeout(function () {
        ctaReady = true;
        tryFaqCta();
    }, 2000);

    const ctaWatcher = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
            ctaSeen = true;
            ctaWatcher.disconnect();
            tryFaqCta();
        }
    }, { threshold: 0.25 });
    ctaWatcher.observe(faqCtaBox);
}

// Contact form (only on the Contact Us page)
// This is a student project, so the message is not really sent anywhere
const contactForm = document.getElementById("contactForm");

// each field and the rule it must follow (returns an error message, or "" if it is fine)
const formRules = {
    name: function (value) {
        if (value === "") return "Please enter your full name.";
        if (!/^[A-Za-z\s.]+$/.test(value)) return "Name can only have letters and spaces.";
        if (value.length < 3) return "Name must be at least 3 letters long.";
        return "";
    },
    email: function (value) {
        if (value === "") return "Please enter your email address.";
        if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(value)) return "Please enter a valid email, like name@example.com";
        return "";
    },
    subject: function (value) {
        if (value === "") return "Please enter a subject.";
        if (value.length < 3) return "Subject must be at least 3 characters long.";
        return "";
    },
    message: function (value) {
        if (value === "") return "Please write your message.";
        if (value.length < 10) return "Message must be at least 10 characters long (" + value.length + "/10).";
        return "";
    }
};

// checks one field and shows or hides its error; returns true if the field is fine
function checkField(id) {
    const field = document.getElementById(id);
    const errorBox = document.getElementById(id + "Error");
    const message = formRules[id](field.value.trim());

    field.classList.remove("invalid");
    if (message) {
        void field.offsetWidth; // restart the shake animation
        field.classList.add("invalid");
        field.classList.remove("valid");
        field.setAttribute("aria-invalid", "true");
        errorBox.textContent = message;
        errorBox.classList.add("show");
        return false;
    }
    field.classList.add("valid");
    field.removeAttribute("aria-invalid");
    errorBox.classList.remove("show");
    return true;
}

if (contactForm) {
    Object.keys(formRules).forEach(function (id) {
        const field = document.getElementById(id);
        // check when the user leaves the field, and live while fixing a wrong field
        field.addEventListener("blur", function () {
            if (field.value.trim() !== "") checkField(id);
        });
        field.addEventListener("input", function () {
            if (field.classList.contains("invalid") || field.classList.contains("valid")) checkField(id);
        });
    });

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let firstWrong = null;
        Object.keys(formRules).forEach(function (id) {
            if (!checkField(id) && !firstWrong) {
                firstWrong = document.getElementById(id);
            }
        });

        if (firstWrong) {
            firstWrong.focus();
            return;
        }

        alert("Thank you for your message! (This is a demo form for our student project.)");
        contactForm.reset();
        contactForm.querySelectorAll(".valid").forEach(function (field) {
            field.classList.remove("valid");
        });
    });
}

// If an image fails to load, show a plain teal box instead
const images = document.querySelectorAll("img");

images.forEach(function (img) {
    img.addEventListener("error", function () {
        img.style.backgroundColor = "#367C80";
        img.alt = "Image could not be loaded";
    });
});
