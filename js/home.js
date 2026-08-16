/*=========================================
      HOME PAGE JAVASCRIPT - PART 1
=========================================*/

// ==============================
// Sticky Navbar
// ==============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// ==============================
// Scroll Progress Bar
// ==============================

const progressBar = document.getElementById("progressBar");

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (window.pageYOffset / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});

// ==============================
// Back To Top Button
// ==============================

const topBtn = document.querySelector(".top-btn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "flex";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function (e) {

    e.preventDefault();

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ==============================
// Smooth Scroll
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior: "smooth"

        });

    });

});

// ==============================
// Current Year
// ==============================

document.getElementById("year").innerHTML =
    new Date().getFullYear();
/*=========================================
      HOME PAGE JAVASCRIPT - PART 2
=========================================*/

// ==============================
// Counter Animation
// ==============================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = parseInt(counter.innerText);

            let count = 0;

            const speed = target / 120;

            const updateCounter = () => {

                count += speed;

                if (count < target) {

                    counter.innerText = Math.ceil(count);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.innerText = target + "+";

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});

// ==============================
// Fade In Animation
// ==============================

const revealElements = document.querySelectorAll(

    ".service-card,.why-card,.process-card,.subject-card,.testimonial-card,.offer-box,.newsletter-box,.counter-box"

);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

}, { threshold: .15 });

revealElements.forEach(el => {

    el.style.opacity = "0";

    el.style.transform = "translateY(60px)";

    el.style.transition = ".8s";

    revealObserver.observe(el);

});

// ==============================
// Ripple Effect
// ==============================

document.querySelectorAll(".btn-main").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const x = e.clientX - this.offsetLeft;

        const y = e.clientY - this.offsetTop;

        ripple.style.left = x + "px";

        ripple.style.top = y + "px";

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

// ==============================
// Hero Image Tilt
// ==============================

const hero = document.querySelector(".hero-image");

if (hero) {

    hero.addEventListener("mousemove", (e) => {

        hero.style.transform = "rotateY(8deg) rotateX(5deg) scale(1.03)";

    });

    hero.addEventListener("mouseleave", () => {

        hero.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";

    });

}

// ==============================
// Navbar Active Link
// ==============================

const links = document.querySelectorAll(".nav-link");

links.forEach(link => {

    link.addEventListener("click", () => {

        links.forEach(l => l.classList.remove("active"));

        link.classList.add("active");

    });

});

// ==============================
// Console Welcome
// ==============================

console.log("%cExpert For Online Exams",
    "color:#ff7a00;font-size:24px;font-weight:bold;");

console.log("%cPremium Website Developed Successfully",
    "color:green;font-size:16px;");