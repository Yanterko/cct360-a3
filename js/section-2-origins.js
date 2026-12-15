// origins pt.1
let sectionOrigins1 = document.getElementById("sectionOrigins1");
const canvasOrigins1 = document.getElementById("canvasOrigins1");
const ctxOrigins1 = canvasOrigins1.getContext("2d");

let aliExpressPkg = document.getElementById("aliexpressPkg");
const sfxShake1 = document.getElementById("sfxShake1");
const sfxShake2 = document.getElementById("sfxShake2");

let hintOriginPackage = document.getElementById("hintOriginPackage");
let hintOriginPackageText = document.getElementById("hintOriginPackageText");

let hintOriginMafu = document.getElementById("hintOriginMafu");
let originsNextBtn = document.getElementById("originsNextBtn");

let hintOriginMafu2 = document.getElementById("hintOriginMafu2");
let hintOriginMafu2Text2 = document.getElementById("hintOriginMafu2Text2");

let hintOriginMafu3 = document.getElementById("hintOriginMafu3");
let hintOriginMafu3Image = document.getElementById("hintOriginMafu3Image");
let hintOriginMafu3Text2 = document.getElementById("hintOriginMafu3Text2");

let sectionOrigins2 = document.getElementById("sectionOrigins2");
let originVideo = document.getElementById("originVideo");

let bgmPostMafu = document.getElementById("bgmPostMafu");

let sfxSnap = document.getElementById("sfxSnap");

let originCurrPart = 0;
let originPostCurrPart = 0;
let originShakes = 0;

let getMafuyuOpacity = 0;

// TODO: change to 800 before submit
let startDelay = 50;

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
let originPicOpacity = new OriginText(0, 1, 0.005);
let originHintOpacity = new OriginText(0, 1, 0.01);

let originPostPart1Opacity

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
    ctxOrigins1.font = "3.5vw DM Sans";
    ctxOrigins1.fillStyle = "rgba(255,255,255," + originIntroText.opacity + ")";
    ctxOrigins1.textBaseline = "middle"; 
    ctxOrigins1.textAlign = "center";
    ctxOrigins1.fillText(originIntroTextContent, canvasOrigins1.width / 2, canvasOrigins1.height / 2);

    // The text "fade in" and "fade out effect"
    if (originCurrPart == 1) {
        originIntroText.opacity += originIntroText.opacitySpeed;
        if (originIntroText.opacity.toFixed(2) == originIntroText.opacityTarget.toFixed(2)) {
            originIntroDelay.currTime = 0;
            originIntroDelay.targetTime = startDelay;
            originIntroText.opacityTarget = 0;
            originCurrPart = 2;
        }
    }
    else if (originCurrPart == 3) {
        originIntroText.opacity -= originIntroText.opacitySpeed;
        if (originIntroText.opacity.toFixed(2) == originIntroText.opacityTarget.toFixed(2)) {
            originCurrPart = 4;
            // Setting opacity/hidden-ness for the next part of this section
            canvasOrigins1.hidden = true;
            aliExpressPkg.style.opacity = originPicOpacity.opacity;
            hintOriginPackage.style.opacity = originHintOpacity.opacity;
            aliExpressPkg.hidden = false;
            hintOriginPackage.hidden = false;
        }
    }
}

function animateOrigins2() {
    if (aliExpressPkg.style.opacity >= originPicOpacity.opacityTarget) {
        originCurrPart = 5;
    }
    aliExpressPkg.style.opacity = originPicOpacity.opacity;
    hintOriginPackage.style.opacity = originHintOpacity.opacity;
    originPicOpacity.opacity += originPicOpacity.opacitySpeed;
    originHintOpacity.opacity += originHintOpacity.opacitySpeed;
}

// Return true if the mouse is in the correct position to activate
// an event, or false otherwise
function originPackageShouldActivateMouse(event) {
    let mx = event.offsetX;
    let my = event.offsetY;

    // Relative to resolution of 500x359
    let wScaleFactor = innerWidth / 500;
    let hScaleFactor = innerHeight / 359;

    // ..Now scaling the coordinates so that the position of the
    // package matches up with these positions, regardless
    // of screen resolution
    let activationX1 = 114 * wScaleFactor;
    let activationX2 = 352 * wScaleFactor;
    let activationY1 = 24 * hScaleFactor;
    let activationY2 = 320 * hScaleFactor;
    
    return mx >= activationX1 && mx <= activationX2 && my >= activationY1 && my <= activationY2;
}

// Make a sound when the mouse hovers over the package.
function originPackageShakeAction(event) {
    aliExpressPkg.classList.remove("shake");
    aliExpressPkg.classList.remove("shakeDouble");
    if (originPackageShouldActivateMouse(event) && sfxShake1.paused && sfxShake2.paused) {
        let sfxSelection = Math.round(Math.random() * 2);
        if (originShakes < 3) {
            if (sfxSelection == 0) {
                sfxShake1.play();
            }
            else if (sfxSelection == 1) {
                sfxShake2.play();
            }
            else {
                sfxShake1.play();
            }
        }
        if (originShakes <= 1) {
            aliExpressPkg.classList.add("shake");
        }
        else {
            aliExpressPkg.classList.add("shakeDouble");
        }
        originShakes += 1;
        if (originShakes >= 3) {
            hintOriginPackageText.textContent = "Maybe this package has had enough shakes... (Click to open it up!)";
            hintOriginPackageText.style.fontSize = "2.25vh";
        }
        if (originShakes == 4) {
            sectionOrigins1.hidden = true;
            hintOriginPackage.hidden = true;
            sectionOrigins2.hidden = false;
            originVideo.play();
            setTimeout(function() {hintOriginMafu.hidden = false;
                                   hintOriginMafu.classList.add("moveUpHintBottom");
                                   originsNextBtn.hidden = true;}, 6750);
            setTimeout(function() {originsNextBtn.hidden = false;
                                   hintOriginMafu.classList.remove("moveUpHintBottom");}, 9200);
        }
    }
    
}



function originPackagePostMafuAction() {
    // Fade out the previous section
    originsNextBtn.disabled = true;
    bgmPostMafu.play();
    sectionOrigins2.classList.add("fadeOut");
    hintOriginMafu.classList.add("fadeOut");
    setTimeout(function() {sectionOrigins2.hidden=true; sectionOrigins2.classList.remove("fadeOut");}, 900);
    setTimeout(function() {hintOriginMafu.hidden=true; hintOriginMafu.classList.remove("fadeOut");}, 900);

    // Fade in the next section
    hintOriginMafu2.hidden = false;
    hintOriginMafu2.classList.add("fadeIn");
    setTimeout(function() {hintOriginMafu2.style.opacity=1; hintOriginMafu2.classList.remove("fadeIn");}, 900);
    setTimeout(function() {hintOriginMafu2Text2.hidden=false;}, 3000);

    // After a bit, cut to the next section
    setTimeout(function() {hintOriginMafu2.hidden=true;}, 5100);
    setTimeout(function() {hintOriginMafu3.hidden=false;}, 5500);
    // ...fading in the image
    setTimeout(function() {hintOriginMafu3Image.classList.add("fadeIn2s");}, 6900);
    setTimeout(function() {hintOriginMafu3Image.classList.remove("fadeIn2s");
                           hintOriginMafu3Image.style.opacity=1;}, 6900+1900);
    setTimeout(function() {hintOriginMafu3Text2.style.opacity=1;}, 6900+1900+500);
    setTimeout(function() {originsPostMafuNextBtn.style.opacity=1;
                           originsPostMafuNextBtn.disabled=false;}, 6900+1900+500+1000);
}


aliExpressPkg.onclick = originPackageShakeAction;
originsNextBtn.onclick = originPackagePostMafuAction;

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