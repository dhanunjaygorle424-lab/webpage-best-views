
let current = 0;

const slides = document.querySelectorAll(".carousel-slide");
const track = document.getElementById("track");
const dotsContainer = document.getElementById("dots");
const total = slides.length;

slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "dot" + (i === 0 ? " active" : "");
    dot.addEventListener("click", () => goTo(i));
    dotsContainer.appendChild(dot);
});

function getDots() {
    return dotsContainer.querySelectorAll(".dot");
}

function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;

    getDots().forEach((dot, i) => {
        dot.classList.toggle("active", i === current);
    });
}

function move(dir) {
    goTo(current + dir);
}

let timer = setInterval(() => {
    move(1);
}, 4000);

document.getElementById("carousel").addEventListener("mouseenter", () => {
    clearInterval(timer);
});

document.getElementById("carousel").addEventListener("mouseleave", () => {
    timer = setInterval(() => {
        move(1);
    }, 1000);
});

// FIXED: Created a proper working showCarousel
function display(event) {
    // event.preventDefault(); // Prevents the link from reloading the page
    document.getElementById("carousel").style.display = "block";
    document.getElementById("dots").style.display = "flex";
}

function Addtoslot(id) {
    document.getElementById("csk-card").addEventListener('Addtoslot');
    alert("you have seccessfully add to slot");
}

