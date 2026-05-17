console.log("Creative Portfolio Loaded Successfully ✨");


/* Typing Animation */

const roles = [
    "Full Stack Developer",
    "Cyber Security Enthusiast",
    "Cloud Computing Learner",
    "AI Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;

const typingElement = document.createElement("h4");

typingElement.style.marginTop = "15px";
typingElement.style.color = "#c084fc";
typingElement.style.fontSize = "22px";

document.querySelector(".hero-text").appendChild(typingElement);

function typeEffect(){

    if(charIndex < roles[roleIndex].length){

        typingElement.innerHTML += roles[roleIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect,100);

    }

    else{

        setTimeout(eraseEffect,1500);

    }

}

function eraseEffect(){

    if(charIndex > 0){

        typingElement.innerHTML =
        roles[roleIndex].substring(0,charIndex-1);

        charIndex--;

        setTimeout(eraseEffect,50);

    }

    else{

        roleIndex++;

        if(roleIndex >= roles.length){

            roleIndex = 0;

        }

        setTimeout(typeEffect,300);

    }

}

typeEffect();



/* Navbar Shadow on Scroll */

window.addEventListener("scroll",function(){

    const nav = document.querySelector("nav");

    if(window.scrollY > 50){

        nav.style.background = "rgba(5,8,22,0.8)";
        nav.style.backdropFilter = "blur(10px)";
        nav.style.padding = "15px 25px";
        nav.style.borderRadius = "20px";

    }

    else{

        nav.style.background = "transparent";

    }

});