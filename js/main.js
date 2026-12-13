
// UI overlay elements
let referencesBtn = document.getElementById("referencesBtn");
let volSlider = document.getElementById("volSlider");
let titlePopup = document.getElementById("hint-start");
let volText = document.getElementById("volumeSliderText");
let volBtnPlus = document.getElementById("volumePlusBtn");
let volBtnMinus = document.getElementById("volumeMinusBtn");
let volBtnPrompt = document.getElementById("volumePromptBtn");

// Add elements that should be adjusted by the setVol() function here.
let volElements = [document.getElementById("sectionStartSFXStar")];

let everyCanvas = [canvasStart, canvasOrigins1];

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
    
}

// increment volume by 1 and update all volume elements accordingly
function setVolPlus() {
    let currVal = parseInt(volSlider.value);    // For some stupid reason volSlider.value is a string and if I don't have this
                                                // then pressing the VolUp button brings it all the way up to 100
    if (currVal < 100) {
        for (let i=0; i<(volElements.length); i++) {
            volElements[i].volume = vol + 0.01;
        }
        volSlider.value = currVal + 1;
        volText.textContent = volSlider.value + "%"; 
        if (volText.textContent == "0%") {
            volText.textContent = "Muted";
        }
    }
}

// Same thing as above but decrement by 1
function setVolMinus() {
    if (volSlider.value > 0) {
        for (let i=0; i<(volElements.length); i++) {
            volElements[i].volume = vol - 0.01;
        }
        volSlider.value -= 1;
        volText.textContent = volSlider.value + "%"; 
        if (volText.textContent == "0%") {
            volText.textContent = "Muted";
        }
    }
}

function showReferences() {
    window.open("references.html", "References", "width=750, height=750, top=100, left=100, resizable=yes");
}

startBtn.addEventListener("click", start);
referencesBtn.addEventListener("click", showReferences);
volSlider.addEventListener("change", setVol);
volBtnPrompt.addEventListener("click", setVolPrompt);
