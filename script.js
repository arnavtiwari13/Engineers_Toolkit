/*==================================================
                SMOOTH SCROLL
==================================================*/

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", e => {

        e.preventDefault();

        document.querySelector(link.getAttribute("href")).scrollIntoView({

            behavior: "smooth"

        });

    });

});

/*==================================================
                NAVBAR EFFECT
==================================================*/

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        nav.style.background = "rgba(5,8,22,.80)";

        nav.style.backdropFilter = "blur(25px)";

        nav.style.borderBottom = "1px solid rgba(255,255,255,.12)";

    }

    else {

        nav.style.background = "rgba(0,0,0,.15)";

        nav.style.borderBottom = "1px solid rgba(255,255,255,.08)";

    }

});

/*==================================================
                CURSOR GLOW
==================================================*/

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", e => {

    glow.style.left = e.clientX + "px";

    glow.style.top = e.clientY + "px";

});

/*==================================================
            SCROLL REVEAL
==================================================*/

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: .15

});

document.querySelectorAll("section").forEach(sec => {

    sec.classList.add("hidden");

    observer.observe(sec);

});

/*==================================================
                BUTTON RIPPLE
==================================================*/

document.querySelectorAll(".primary-btn,.secondary-btn,.nav-btn,.developer-buttons a").forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=Math.max(this.clientWidth,this.clientHeight);

circle.style.width=diameter+"px";

circle.style.height=diameter+"px";

circle.style.left=e.offsetX-diameter/2+"px";

circle.style.top=e.offsetY-diameter/2+"px";

circle.classList.add("ripple");

this.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});