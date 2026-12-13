// origins pt.1
let sectionOrigins1 = document.getElementById("sectionOrigins1");
const canvasOrigins1 = document.getElementById("canvasOrigins1");
const ctxOrigins1 = canvasOrigins1.getContext("2d");

let aliExpressPkg = document.getElementById("aliexpressPkg");

let originCurrPart = 0;

// [Current time, time to change to next scene]
// A delay of 250 is about 1 second
class Delay {
    constructor(currTime, targetTime) {
        this.currTime = currTime;
        this.targetTime = targetTime;
    }
}

let originIntroDelay = new Delay(0, 75);

// The actual text to be displayed.
const originIntroTextContent = "It all started from one fateful AliExpress order...";

class OriginText {
    constructor(opacity, opacityTarget, opacitySpeed) {
        this.opacity = opacity;
        this.opacityTarget = opacityTarget;
        this.opacitySpeed = opacitySpeed;
    }
}

let originIntroText = new OriginText(0, 1, 0.005);
let originPicOpacity = new OriginText(0, 1, 0.001);

function animateOriginsWaitForStartLoop() {
    if (!sTitleRunning) {
        clearInterval(animateOriginsWaitForStartInterval);
        sectionStart.hidden = true;
        sectionOrigins1.hidden = false;
        animateOrigins1Interval = setInterval(animateOrigins1Loop, 2);
    }
}

// A delay between the intro sequence and the next part
function animateOriginsWait() {
    originIntroDelay.currTime += 1;
    if (originIntroDelay.currTime == originIntroDelay.targetTime) {
        originCurrPart += 1;
        if (originCurrPart == 2) {
            originIntroText.opacityTarget = 0;
        }
    }
}


// "It all started from one fateful order from AliExpress..."
function animateOrigins1() {
    ctxOrigins1.clearRect(0, 0, canvasOrigins1.width, canvasOrigins1.height);
    ctxOrigins1.font = "2vw DM Sans";
    ctxOrigins1.fillStyle = "rgba(255,255,255," + originIntroText.opacity + ")";
    ctxOrigins1.textBaseline = "middle"; 
    ctxOrigins1.textAlign = "center";
    ctxOrigins1.fillText(originIntroTextContent, canvasOrigins1.width / 2, canvasOrigins1.height / 2);

    // The text "fade in" and "fade out effect"
    if (originCurrPart == 1) {
        originIntroText.opacity += originIntroText.opacitySpeed;
        if (originIntroText.opacity.toFixed(2) == originIntroText.opacityTarget.toFixed(2)) {
            originIntroDelay.currTime = 0;
            originIntroDelay.targetTime = 500;
            originIntroText.opacityTarget = 0;
            originCurrPart = 2;
        }
    }
    else if (originCurrPart == 3) {
        originIntroText.opacity -= originIntroText.opacitySpeed;
        if (originIntroText.opacity.toFixed(2) == originIntroText.opacityTarget.toFixed(2)) {
            originCurrPart = 4;
            canvasOrigins1.hidden = true;
            aliExpressPkg.style.opacity = originPicOpacity.opacity;
            aliExpressPkg.hidden = false;
        }
    }
}

function animateOrigins2() {
    if (aliExpressPkg.style.opacity == aliExpressPkg.style.opacityTarget) {
        originCurrPart = 5;
    }
    aliExpressPkg.style.opacity = originPicOpacity.opacity;
    originPicOpacity.opacity += originPicOpacity.opacitySpeed;
}

function animateOrigins1Loop() {
    switch (originCurrPart) {
        case 0:
            requestAnimationFrame(animateOriginsWait);
            break;
        case 1:
            requestAnimationFrame(animateOrigins1);
            break;
        case 2:
            requestAnimationFrame(animateOriginsWait);
            break;
        case 3:
            requestAnimationFrame(animateOrigins1);
            break;
        case 4:
            requestAnimationFrame(animateOrigins2);
            break;
        case 5:
            clearInterval(animateOrigins1Interval);
        default:
            requestAnimationFrame(animateOriginsWait);
            break;
    }
    
}

let animateOriginsWaitForStartInterval = setInterval(animateOriginsWaitForStartLoop, 2);
let animateOrigins1Interval;