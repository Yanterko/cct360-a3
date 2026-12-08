// UI overlay elements
let referencesBtn = document.getElementById("referencesBtn");
let volSlider = document.getElementById("volSlider");

let startBtn = document.getElementById("startBtn");

let started = false;

function start() {
    started = true;
    startBtn.hidden = true;
    hintPrompt.hidden = true;
    hintBtnSection.hidden = false;
}

function setVol() {
    let vol = volSlider.value / 100
    // TODO: Insert volume adjustment
}

function showReferences() {
    window.open("references.html", "References", "width=750, height=750, top=100, left=100, resizable=yes");
}

startBtn.addEventListener("click", start);
referencesBtn.addEventListener("click", showReferences);
