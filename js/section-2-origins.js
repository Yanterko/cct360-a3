// origins pt.1
let sectionOrigins1 = document.getElementById("sectionOrigins1");
const canvasOrigins1 = document.getElementById("canvasOrigins1");
const ctxOrigins1 = canvasOrigins1.getContext("2d");

let currPart = 0;

function animateOriginsWaitForStartLoop() {
    if (!sTitleRunning) {
        clearInterval(animateOriginsWaitForStartInterval);
        sectionStart.style.display = "none";
        animateOrigins1Interval = setInterval(animateOrigins1Loop, 2);
    }
}

function animateOrigins1() {
    canvasOrigins1.height = innerHeight;
    canvasOrigins1.width = innerWidth;
    ctxOrigins1.clearRect(0, 0, canvasStart.width, canvasStart.height);
    ctxOrigins1.font = "50px Arial";
    ctxOrigins1.fillStyle = "#FFFFFFFF";
    ctxOrigins1.fillText("Hello World", 10, 80);
}

function animateOrigins1Loop() {
    requestAnimationFrame(animateOrigins1);
}

let animateOriginsWaitForStartInterval = setInterval(animateOriginsWaitForStartLoop, 2);
let animateOrigins1Interval;