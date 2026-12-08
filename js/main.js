
// UI overlay elements
let referencesBtn = document.getElementById("referencesBtn");
let volSlider = document.getElementById("volSlider");
let titlePopup = document.querySelectorAll("#hint-start");

// Add elements that should be adjusted by the setVol() function here.
let volElements = [];

// let startBtn = document.getElementById("startBtn");

let started = false;

function start() {
    started = true;
    startBtn.hidden = true;
    titlePopup.hidden = true;   
    hintBtnSection.hidden = false;
}

function setVol() {
    let vol = volSlider.value / 100
    for (let i=0; i<(volElements.length); i++) {
        volElements[i].volume = vol;
    }
    console.log(vol);
}

function showReferences() {
    window.open("references.html", "References", "width=750, height=750, top=100, left=100, resizable=yes");
}

startBtn.addEventListener("click", start);
referencesBtn.addEventListener("click", showReferences);
volSlider.addEventListener("change", setVol);
