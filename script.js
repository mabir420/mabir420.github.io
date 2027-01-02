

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
// Contact Form — direct email via GForms (FormSubmit.co domain is on hold/offline since 30 Dec 2026)
// ===============================
const contactForm = document.getElementById("contact-form");
const statusDiv = document.getElementById("status");

if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const honeypot = document.getElementById("website");
        if (honeypot && honeypot.value) return;
        const button = contactForm.querySelector('button[type="submit"]');
        if (button) { button.disabled = true; button.textContent = "Sending..."; }
        if (statusDiv) statusDiv.innerHTML = "Sending...";
        try {
            const response = await fetch("https://gforms.org/ajax/Mdahshanulhoq@gmail.com", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    message: message,
                    _subject: "Website message from " + name,
                    _template: "table",
                    _url: window.location.href
                })
            });
            const data = await response.json().catch(() => ({}));
            if (data.activation) {
                if (statusDiv) statusDiv.innerHTML = "📧 Activation email sent to Mdahshanulhoq@gmail.com — inbox (spam সহ) থেকে Activate form click করে আবার Send Message দাও।";
                return;
            }
            if (!response.ok || !(data.success === true || data.success === "true")) {
                throw new Error(data.message || "Send failed");
            }
            if (statusDiv) statusDiv.innerHTML = "✅ Message Sent Successfully!";
            contactForm.reset();
        } catch (error) {
            console.error("Contact form error:", error);
            if (statusDiv) statusDiv.innerHTML = /activ/i.test(error.message || "")
                ? "📧 Activation email sent to Mdahshanulhoq@gmail.com — inbox থেকে Activate form click করে আবার Send Message দাও।"
                : "❌ Failed to send. Please try again.";
        } finally {
            if (button) { button.disabled = false; button.textContent = "Send Message"; }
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

// ===== Premium: scroll progress, counters, card tilt =====
(function(){
  var bar=document.createElement('div');bar.id='scroll-progress';document.body.appendChild(bar);
  addEventListener('scroll',function(){var h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';},{passive:true});
  if(!reduceMotion && matchMedia('(hover:hover)').matches){
    document.querySelectorAll('.card,.project-card,.photo-card').forEach(function(c){
      c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(900px) rotateY('+(x*7)+'deg) rotateX('+(-y*7)+'deg) translateY(-8px)';});
      c.addEventListener('mouseleave',function(){c.style.transform='';});
    });
  }
  var stats=document.querySelectorAll('.stat h2');
  if(stats.length && 'IntersectionObserver' in window){
    var so=new IntersectionObserver(function(es){es.forEach(function(en){
      if(!en.isIntersecting)return;so.unobserve(en.target);
      var m=en.target.textContent.match(/^(\d+)(\D*)$/);if(!m)return;
      var end=+m[1],suf=m[2],t0=performance.now();
      (function tick(t){var p=Math.min((t-t0)/1400,1);en.target.textContent=Math.round(end*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(tick);})(t0);
    });},{threshold:.4});
    stats.forEach(function(s){so.observe(s);});
  }
})();
