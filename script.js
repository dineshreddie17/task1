// Smooth scrolling for links

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            e.preventDefault();

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});
const cards = document.querySelectorAll(".testimonial-card");

cards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 10;
        const rotateY = (x - centerX) / 10;

        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.05)
        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = `
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
            scale(1)
        `;

    });

});
// ======================================
// 3D Layer Effect for Testimonials
// ======================================

const cards = document.querySelectorAll(".testimonial-card");

cards.forEach(card => {

    const quote = card.querySelector(".quote-icon");
    const image = card.querySelector(".client img");
    const stars = card.querySelector(".stars");
    const text = card.querySelector("p");

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 12;
        const rotateY = (x - centerX) / 12;

        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.05)
        `;

        quote.style.transform =
            "translateZ(70px) rotate(15deg)";

        image.style.transform =
            "translateZ(90px) scale(1.15)";

        stars.style.transform =
            "translateZ(50px) scale(1.1)";

        text.style.transform =
            "translateZ(30px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

        quote.style.transform = "translateZ(0) rotate(0)";
        image.style.transform = "translateZ(0) scale(1)";
        stars.style.transform = "translateZ(0)";
        text.style.transform = "translateZ(0)";

    });

});
const cards = document.querySelectorAll(".testimonial-card");

cards.forEach(card=>{

    card.addEventListener("mousemove",e=>{

        const rect=card.getBoundingClientRect();

        card.style.setProperty("--x",(e.clientX-rect.left)+"px");
        card.style.setProperty("--y",(e.clientY-rect.top)+"px");

    });

});