let referencesBtn = document.getElementById("referencesBtn");

let volSlider = document.getElementById("volSlider");
let setVolButton = document.getElementById("setVolBtn");

let startBtn = document.getElementById("startBtn");

let laBody = document.getElementById("laBody");

let started = false;
let hintOnScrn = false;
let abgkClickCount = 0; // Click 20 times = secret section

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