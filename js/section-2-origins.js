// origins pt.1
const canvasOrigins1 = document.getElementById("sectionOrigins1");
const ctxOrigins1 = canvasOrigins1.getContext("2d");

let currPart = 0;

function animateOriginsWaitForStartLoop() {
    if (!sTitleRunning) {
        clearInterval(animateOriginsWaitForStartInterval);
        sectionStart.style.display = "none";
        setInterval(animateOrigins1, 2);
    }
}

function animateOrigins1() {
    
}

function animateOrigins1Loop() {
    switch(currPart) {
        case 0:
            requestAnimationFrame(animateOrigins1);
            break;
        default:
            requestAnimationFrame(animateOrigins1);
            break;
    }
}

let animateOriginsWaitForStartInterval = setInterval(animateOriginsWaitForStartLoop, 2);
let animateOrigins1Interval = -1;