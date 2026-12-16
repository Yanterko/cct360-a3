
// UI overlay elements
let referencesBtn = document.getElementById("referencesBtn");
let volSlider = document.getElementById("volSlider");
let titlePopup = document.getElementById("hint-start");
let volText = document.getElementById("volumeSliderText");
let volBtnPlus = document.getElementById("volumePlusBtn");
let volBtnMinus = document.getElementById("volumeMinusBtn");
let volBtnPrompt = document.getElementById("volumePromptBtn");

// Volume icons
let volumeIconMute = document.getElementById("volumeIconMute");
let volumeIconLow = document.getElementById("volumeIconLow");
let volumeIconMed = document.getElementById("volumeIconMed");
let volumeIconHigh = document.getElementById("volumeIconHigh");

// Add elements that should be adjusted by the setVol() function here.
let volElements = [sfxStar, sfxShake1, sfxShake2, originVideo, bgmPostMafu, sfxSnap,
                   sfxBusBrake, adventureBusVideo, adventureBusVideoEnd,
                   bgmHideAndSeek, sfxFanfare, adventureOtherMafuVid, adventureCalmVid,
                   bgmEnd];

let everyCanvas = [canvasStart, canvasOrigins1];

// Adventure count
let adventureCount = 0;

function setcanvasSize() {
  for (let i=0; i<everyCanvas.length; i++) {
    everyCanvas[i].width = innerWidth;
    everyCanvas[i].height = innerHeight;
  }

  // Also need to update each of the snowflakes (canvasStart)
  for (let i=0; i<snowflakes; i++) {
    snowflakeList[i].x = 8 + (Math.random() * (canvasStart.width - 8));
    snowflakeList[i].y = (Math.random() * canvasStart.height) + 8;
    snowflakeList[i].opacity = 0; // Prevent extreme flashing when resizing the window by a lot
  }
}

setcanvasSize();
addEventListener("resize", setcanvasSize);


// I already defined this in section-1-title.js, but if it isn't, you should uncomment this
// let startBtn = document.getElementById("startBtn");
let started = false;

function start() {
    started = true;
    startBtn.hidden = true;
    titlePopup.style.display = "none";
}

function setVol() {
    let vol = volSlider.value / 100
    for (let i=0; i<(volElements.length); i++) {
        volElements[i].volume = vol;
    }
    volText.textContent = volSlider.value + "%"; 
    if (volText.textContent == "0%") {
        volText.textContent = "Muted";
    }
    updateVolIcon();
}

// Set volume with a user prompt
function setVolPrompt() {
    let volumeSet = false;
    while (!volumeSet) {
        let volPrompt = prompt("Enter a volume value from 0-100...");
        if (volPrompt == null) {
            volumeSet = true;
            break;
        }
        let vol = parseInt(volPrompt);
        if (isNaN(vol) || vol < 0 || vol > 100) {
            alert("Couldn't set volume; make sure your input was a number between 0-100.");
        }
        else {
            volumeSet = true;
            for (let i=0; i<(volElements.length); i++) {
                volElements[i].volume = vol/100;
            }
            volSlider.value = vol;
            volText.textContent = volSlider.value + "%"; 
            if (volText.textContent == "0%") {
                volText.textContent = "Muted";
            }
        }
    }
    updateVolIcon();
    
}

// Change the volume icons according to the current volume
function updateVolIcon() {
    const displayMode = "inline-block";
    if (volSlider.value == 0) {
        volumeIconMute.style.display = displayMode;
        volumeIconLow.style.display = "none";
        volumeIconMed.style.display = "none";
        volumeIconHigh.style.display = "none";
    }
    else if (volSlider.value <= 33) {
        volumeIconMute.style.display = "none";
        volumeIconLow.style.display = displayMode;
        volumeIconMed.style.display = "none";
        volumeIconHigh.style.display = "none";
    }
    else if (volSlider.value <= 66) {
        volumeIconMute.style.display = "none";
        volumeIconLow.style.display = "none";
        volumeIconMed.style.display = displayMode;
        volumeIconHigh.style.display = "none";
    }
    else {
        volumeIconMute.style.display = "none";
        volumeIconLow.style.display = "none";
        volumeIconMed.style.display = "none";
        volumeIconHigh.style.display = displayMode;
    }
}
updateVolIcon();

// Return true if the mouse is in the correct position to activate
// an event, or false otherwise.
// Used for the various "click on x" interactions that are in this experience
function shouldActivateMouse(event, x1, x2, y1, y2, wS, hS) {
    let mx = event.offsetX;
    let my = event.offsetY;

    // Relative to resolution of wS x hS
    let wScaleFactor = innerWidth / wS;
    let hScaleFactor = innerHeight / hS;

    // ..Now scaling the coordinates (with a slight buffer) 
    // so that the position of the
    // package matches up with these positions, regardless
    // of screen resolution
    let activationX1 = (x1 * wScaleFactor) / 1.1;
    let activationX2 = (x2 * wScaleFactor) * 1.1;
    let activationY1 = (y1 * hScaleFactor) / 1.1;
    let activationY2 = (y2 * hScaleFactor) * 1.1;
    
    return mx >= activationX1 && mx <= activationX2 && my >= activationY1 && my <= activationY2;
}

function showReferences() {
    window.open("references.html", "References", "width=750, height=750, top=100, left=100, resizable=yes");
}

startBtn.addEventListener("click", start);
referencesBtn.addEventListener("click", showReferences);
volSlider.addEventListener("change", setVol);
volBtnPrompt.addEventListener("click", setVolPrompt);
