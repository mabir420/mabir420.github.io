

// ===============================
// Header Background on Scroll
// ===============================
const header = document.querySelector("header");
if (header) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.style.background = "rgba(0,0,0,.85)";
            header.style.backdropFilter = "blur(18px)";
        } else {
            header.style.background = "rgba(255,255,255,.05)";
            header.style.backdropFilter = "blur(10px)";
        }
    });
}

// ===============================
// Scroll Reveal Animation (AOS alternative or manual)
// ===============================
const revealItems = document.querySelectorAll(".heroText, .heroImage, .about, .card, .contact");
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.1
});
            
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && "IntersectionObserver" in window) {
    revealItems.forEach(item => {
        item.style.opacity = "0";
        item.style.transform = "translateY(40px)";
        item.style.transition = ".8s ease-out";
        observer.observe(item);
    });
}

// ===============================
// Typing Effect
// ===============================
const texts = [
    "Businessman",
    "Photographer",
    "Entrepreneur"
];
let textIndex = 0;
let charIndex = 0;
const typingSpan = document.getElementById("typing");

function typeEffect() {
    if (!typingSpan) return;
    
    if (charIndex < texts[textIndex].length) {
        typingSpan.textContent += texts[textIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    } else {
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {
    if (charIndex > 0) {
        typingSpan.textContent = texts[textIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseEffect, 50);
    } else {
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(typeEffect, 300);
    }
}

if (typingSpan) {
    typeEffect();
}

// ===============================
// Gallery Lightbox
// ===============================
const galleryImages = document.querySelectorAll(".project-card img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");

if (galleryImages.length && lightbox && lightboxImg && closeBtn) {
    galleryImages.forEach(img => {
        img.addEventListener("click", () => {
            lightbox.style.display = "flex";
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt || "";
        });
    });

    closeBtn.addEventListener("click", () => {
        lightbox.style.display = "none";
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = "none";
        }
    });
}

// ===============================
// EmailJS Form Integration (with mailto / WhatsApp fallback)
// ===============================
const contactForm = document.getElementById("contact-form");
const statusDiv = document.getElementById("status");
const CONTACT_EMAIL = "Mdahshanulhoq@gmail.com";

if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const honeypot = document.getElementById("website");
        if (honeypot && honeypot.value) return;
        if (statusDiv) statusDiv.innerHTML = "Sending...";

        const subject = encodeURIComponent("Website message from " + name);
        const body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);
        const mailto = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
        const whatsapp = "https://wa.me/8801705289798?text=" + encodeURIComponent("Assalamualaikum, I am " + name + " (" + email + "). " + message);

        function showFallback() {
            if (statusDiv) statusDiv.innerHTML =
                "Message ready — tap to send: " +
                '<a href="' + mailto + '" style="color:#f5b82e;text-decoration:underline">Send via Email</a>' +
                ' &nbsp;|&nbsp; <a href="' + whatsapp + '" target="_blank" rel="noopener noreferrer" style="color:#25D366;text-decoration:underline">Send via WhatsApp</a>';
        }

        try {
            if (typeof emailjs === "undefined") throw new Error("EmailJS not loaded");
            emailjs.init({ publicKey: "NJ3L7oc4K72PMYC0e" });
            await emailjs.send("service_0c4p277", "template_prx0bjq", {
                name: name, from_name: name, email: email, from_email: email,
                reply_to: email, message: message, to_email: CONTACT_EMAIL
            });
            if (statusDiv) statusDiv.innerHTML = "✅ Message Sent Successfully!";
            contactForm.reset();
        } catch (error) {
            console.error("EmailJS Error:", error);
            showFallback();
        }
    });
}

// ===============================
// AOS & Preloader Initialization
// ===============================
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(function() {
            preloader.style.display = 'none';
        }, 600);
    }
    
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 120
        });
    }
});

// Active Navigation Highlight
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {

        const href = this.getAttribute("href") || "";

        // Same page section scroll
        if (href.startsWith("#")) {
            e.preventDefault();

            const target = document.querySelector(href);

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }

        // Other pages (about.html, gallery.html etc.)
        // browser normally follows the link

    });
});
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        const open = navLinks.classList.toggle("show");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuBtn.setAttribute("aria-expanded", "false");
    }));
}

// Footer year, back-to-top (golden), service worker — all pages
document.querySelectorAll(".year").forEach(el => { el.textContent = new Date().getFullYear(); });
const backTop = document.getElementById("backTop");
if (backTop) {
    window.addEventListener("scroll", () => {
        backTop.style.display = window.scrollY > 400 ? "block" : "none";
    }, { passive: true });
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
}
