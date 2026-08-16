// ==========================================
// SERVICES PAGE JAVASCRIPT
// ==========================================

// Sticky Navbar
window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 80) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});

// ==========================================
// Counter Animation
// ==========================================

const counters = document.querySelectorAll(".counter");

const speed = 100;

counters.forEach(counter => {

    const updateCounter = () => {

        const target = parseInt(counter.innerText.replace("+", "").replace("%", ""));

        const count = +counter.getAttribute("data-count") || 0;

        const increment = Math.ceil(target / speed);

        if (count < target) {

            counter.setAttribute("data-count", count + increment);

            counter.innerText = count + increment;

            setTimeout(updateCounter, 20);

        }

        else {

            if (counter.innerText.includes("%")) {

                counter.innerText = target + "%";

            } else {

                counter.innerText = target + "+";

            }

        }

    }

    updateCounter();

});

// ==========================================
// Scroll Reveal
// ==========================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach(section => {

    observer.observe(section);

});

// ==========================================
// Smooth Scroll
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ==========================================
// Hero Image Animation
// ==========================================

const hero = document.querySelector(".hero-img");

document.addEventListener("mousemove", (e) => {

    let x = (window.innerWidth / 2 - e.pageX) / 35;

    let y = (window.innerHeight / 2 - e.pageY) / 35;

    hero.style.transform = `translate(${x}px,${y}px)`;

});

// ==========================================
// Service Card Animation
// ==========================================

document.querySelectorAll(".service-card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-15px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});

// ==========================================
// Active Menu
// ==========================================

const links = document.querySelectorAll(".nav-link");

links.forEach(link => {

    link.addEventListener("click", () => {

        links.forEach(item => item.classList.remove("active"));

        link.classList.add("active");

    });

});
// ==========================================
// BUTTON RIPPLE EFFECT
// ==========================================

document.querySelectorAll(".btn-main").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        const size = Math.max(rect.width, rect.height);

        ripple.style.width = size + "px";
        ripple.style.height = size + "px";

        ripple.style.left = e.clientX - rect.left - size / 2 + "px";
        ripple.style.top = e.clientY - rect.top - size / 2 + "px";

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

// ==========================================
// BACK TO TOP BUTTON
// ==========================================

const topBtn = document.querySelector(".top-btn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "flex";

    } else {

        topBtn.style.display = "none";

    }

});

if (topBtn) {

    topBtn.onclick = () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    };

}

// ==========================================
// SCROLL PROGRESS BAR
// ==========================================

window.addEventListener("scroll", () => {

    let scrollTop = document.documentElement.scrollTop;

    let docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    let progress = (scrollTop / docHeight) * 100;

    const progressBar = document.getElementById("progressBar");

    if (progressBar) {

        progressBar.style.width = progress + "%";

    }

});

// ==========================================
// IMAGE HOVER EFFECT
// ==========================================

document.querySelectorAll("img").forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.transition = ".4s";

        img.style.transform = "scale(1.05)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "scale(1)";

    });

});

// ==========================================
// WHATSAPP POPUP
// ==========================================

setTimeout(() => {

    const popup = document.getElementById("whatsapp-popup");

    if (popup) {

        popup.classList.add("show");

    }

}, 5000);

// ==========================================
// CLOSE POPUP
// ==========================================

const closeBtn = document.getElementById("closePopup");

if (closeBtn) {

    closeBtn.onclick = () => {

        document.getElementById("whatsapp-popup").classList.remove("show");

    };

}

// ==========================================
// TYPING EFFECT
// ==========================================

const typing = document.getElementById("typing");

if (typing) {

    const text = "Professional Academic Support";

    let i = 0;

    function type() {

        if (i < text.length) {

            typing.innerHTML += text.charAt(i);

            i++;

            setTimeout(type, 80);

        }

    }

    type();

}

// ==========================================
// PAGE LOADED
// ==========================================

console.log("Services Page Loaded Successfully");
