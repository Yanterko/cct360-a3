
// UI overlay elements
let referencesBtn = document.getElementById("referencesBtn");
let volSlider = document.getElementById("volSlider");
let titlePopup = document.getElementById("hint-start");
let volText = document.getElementById("volumeSliderText");
let volBtnPlus = document.getElementById("volumePlusBtn");
let volBtnMinus = document.getElementById("volumeMinusBtn");

// Add elements that should be adjusted by the setVol() function here.
let volElements = [];

// I already defined this in section-title.js, but if it isn't, you should uncomment this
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
volBtnPlus.addEventListener("click", setVolPlus);
volBtnMinus.addEventListener("click", setVolMinus);
