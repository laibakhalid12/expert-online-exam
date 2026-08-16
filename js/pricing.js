//=========================================
// PRICING PAGE JAVASCRIPT
//=========================================

// Sticky Navbar
window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 80) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});

//=========================================
// Smooth Scrolling
//=========================================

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

//=========================================
// Pricing Card Hover
//=========================================

document.querySelectorAll(".price-card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-15px) scale(1.03)";

    });

    card.addEventListener("mouseleave", () => {

        if (card.classList.contains("popular")) {

            card.style.transform = "scale(1.05)";

        } else {

            card.style.transform = "translateY(0)";

        }

    });

});

//=========================================
// Counter Animation
//=========================================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const target = parseInt(counter.innerText);

    let count = 0;

    const update = () => {

        const increment = Math.ceil(target / 80);

        if (count < target) {

            count += increment;

            counter.innerText = count;

            setTimeout(update, 20);

        } else {

            counter.innerText = target + "+";

        }

    };

    update();

});

//=========================================
// Scroll Reveal
//=========================================

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach(section => {

    revealObserver.observe(section);

});

//=========================================
// Active Menu
//=========================================

const links = document.querySelectorAll(".nav-link");

links.forEach(link => {

    link.addEventListener("click", () => {

        links.forEach(item => item.classList.remove("active"));

        link.classList.add("active");

    });

});

console.log("Pricing Page Loaded");
//=========================================
// BACK TO TOP BUTTON
//=========================================

const topBtn = document.querySelector(".top-btn");

window.addEventListener("scroll", () => {

    if (topBtn) {

        if (window.scrollY > 400) {

            topBtn.style.display = "flex";

        } else {

            topBtn.style.display = "none";

        }

    }

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

//=========================================
// SCROLL PROGRESS BAR
//=========================================

window.addEventListener("scroll", () => {

    const progressBar = document.getElementById("progressBar");

    if (progressBar) {

        let winScroll = document.documentElement.scrollTop;

        let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;

        let progress = (winScroll / height) * 100;

        progressBar.style.width = progress + "%";

    }

});

//=========================================
// BUTTON RIPPLE EFFECT
//=========================================

document.querySelectorAll(".btn-main").forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(this.clientWidth, this.clientHeight);

        const radius = diameter / 2;

        circle.style.width = circle.style.height = `${diameter}px`;

        circle.style.left = `${e.clientX - this.getBoundingClientRect().left - radius}px`;

        circle.style.top = `${e.clientY - this.getBoundingClientRect().top - radius}px`;

        circle.classList.add("ripple");

        const oldRipple = this.querySelector(".ripple");

        if (oldRipple) {

            oldRipple.remove();

        }

        this.appendChild(circle);

    });

});

//=========================================
// IMAGE HOVER EFFECT
//=========================================

document.querySelectorAll("img").forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.transition = ".4s";

        img.style.transform = "scale(1.05)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "scale(1)";

    });

});

//=========================================
// FAQ ICON TOGGLE
//=========================================

document.querySelectorAll(".accordion-button").forEach(btn => {

    btn.addEventListener("click", () => {

        btn.classList.toggle("active");

    });

});

//=========================================
// LOADING ANIMATION
//=========================================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

//=========================================
// CONSOLE
//=========================================

console.log("Pricing Page Fully Loaded Successfully");