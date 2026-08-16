// =====================================
// ABOUT PAGE JAVASCRIPT
// =====================================

// Sticky Navbar
window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 80) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


// =====================================
// Counter Animation
// =====================================

const counters = document.querySelectorAll(".counter");

const speed = 120;

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.innerText.replace("+","").replace("%","");

        const count = +counter.getAttribute("data-count") || 0;

        const increment = Math.ceil(target / speed);

        if(count < target){

            counter.setAttribute("data-count",count+increment);

            counter.innerText = count + increment;

            setTimeout(updateCounter,20);

        }

        else{

            if(counter.innerText.includes("%")){

                counter.innerText = target + "%";

            }

            else{

                counter.innerText = target + "+";

            }

        }

    }

    updateCounter();

});


// =====================================
// Scroll Reveal
// =====================================

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll("section").forEach(section=>{

observer.observe(section);

});


// =====================================
// Smooth Scroll
// =====================================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});


// =====================================
// Image Hover
// =====================================

document.querySelectorAll("img").forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.transform="scale(1.05)";

img.style.transition=".4s";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1)";

});

});


// =====================================
// Team Card Hover
// =====================================

document.querySelectorAll(".team-card").forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-12px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});


// =====================================
// Button Animation
// =====================================

document.querySelectorAll(".btn-main").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="translateY(-4px) scale(1.03)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="translateY(0) scale(1)";

});

});


// =====================================
// Active Menu
// =====================================

const links=document.querySelectorAll(".nav-link");

links.forEach(link=>{

link.addEventListener("click",()=>{

links.forEach(item=>item.classList.remove("active"));

link.classList.add("active");

});

});


// =====================================
// Console
// =====================================

console.log("About Page Loaded Successfully");
