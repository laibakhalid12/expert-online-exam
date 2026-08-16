//=========================================
// CONTACT PAGE JAVASCRIPT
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
// Smooth Scroll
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
// Progress Bar
//=========================================

window.addEventListener("scroll", () => {

    const progress = document.getElementById("progressBar");

    let scrollTop = document.documentElement.scrollTop;

    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    let percent = (scrollTop / height) * 100;

    if (progress) {

        progress.style.width = percent + "%";

    }

});

//=========================================
// Contact Card Hover
//=========================================

document.querySelectorAll(".contact-card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-12px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});

//=========================================
// Support Card Hover
//=========================================

document.querySelectorAll(".support-card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-12px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});

//=========================================
// Scroll Reveal Animation
//=========================================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach(section => {

    observer.observe(section);

});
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
// BUTTON RIPPLE EFFECT
//=========================================

document.querySelectorAll(".btn-main").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const diameter = Math.max(this.clientWidth, this.clientHeight);

        const radius = diameter / 2;

        ripple.style.width = ripple.style.height = `${diameter}px`;

        ripple.style.left = `${e.clientX - this.getBoundingClientRect().left - radius}px`;

        ripple.style.top = `${e.clientY - this.getBoundingClientRect().top - radius}px`;

        ripple.classList.add("ripple");

        const oldRipple = this.querySelector(".ripple");

        if (oldRipple) {

            oldRipple.remove();

        }

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

//=========================================
// CONTACT FORM VALIDATION
//=========================================

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const inputs = form.querySelectorAll("input, textarea");

        let valid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {

                input.style.border = "2px solid red";

                valid = false;

            } else {

                input.style.border = "2px solid #28a745";

            }

        });

        if (valid) {

            alert("✅ Thank you! Your message has been sent successfully.");

            form.reset();

        }

    });

}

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
// SOCIAL ICON EFFECT
//=========================================

document.querySelectorAll(".social-icons a").forEach(icon => {

    icon.addEventListener("mouseenter", () => {

        icon.style.transform = "translateY(-8px) rotate(10deg)";

    });

    icon.addEventListener("mouseleave", () => {

        icon.style.transform = "translateY(0) rotate(0deg)";

    });

});

//=========================================
// PAGE LOADED
//=========================================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

    console.log("Contact Page Loaded Successfully");

});
