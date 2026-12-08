let hintBtn = document.getElementById("hintBtn");
let hintPrompt = document.getElementById("hint");
let hintText = document.getElementById("hintId");
let hintBtnSection = document.getElementById("hintBtnSection");
const gameTips = ["If you need a change of pace, try holding Shift or G...", 
                  "If you need a distraction, try clicking the keyboard (especially a lot of times)..."];
let currGameTip = 0;

let referencesBtn = document.getElementById("referencesBtn");

let bgAudio = document.getElementById("bgAudio");
let bgVideoSrc = document.getElementById("bgVideoSrc");
let bgVideo = document.getElementById("bgVideo");
let bgVideo2 = document.getElementById("bgVideo2");

let abgkSound0 = document.getElementById("abgKeyboard1");
let abgkSound1 = document.getElementById("abgKeyboard2");
let abgkSound2 = document.getElementById("abgKeyboard3");
let abgkSound3 = document.getElementById("abgKeyboard4");
let abgkSound4 = document.getElementById("abgKeyboard5");
let abgkSound5 = document.getElementById("abgKeyboard6");
let abgkSound6 = document.getElementById("abgKeyboard7");
let abgkSound7 = document.getElementById("abgKeyboard8");
let abgkSound8 = document.getElementById("abgKeyboard9");
let abgkSound9 = document.getElementById("abgKeyboard10");

let volSlider = document.getElementById("volSlider");
let setVolButton = document.getElementById("setVolBtn");

let startBtn = document.getElementById("startBtn");

let laBody = document.getElementById("laBody");

let started = false;
let hintOnScrn = false;
let abgkClickCount = 0; // Click 20 times = secret section

function showHint() {
    if (started && !hintOnScrn && !bgVideo.hidden) {
        hintOnScrn = true;
        hintText.textContent = "Hint: " + gameTips[currGameTip];
        if (currGameTip >= gameTips.length - 1) {
            currGameTip = 0;
        }
        else {
            currGameTip++;
        }
        hintPrompt.hidden = false;
        setTimeout(hideHint, 3000);
    }
}

function hideHint() {
    hintPrompt.hidden = true;
    hintOnScrn = false;
    hintBtn.textContent = "Hint " + (currGameTip + 1);
}

function start() {
    started = true;
    bgVideo.play();
    bgAudio.play();
    startBtn.hidden = true;
    hintPrompt.hidden = true;
    hintBtnSection.hidden = false;
}

function setVol() {
    let vol = volSlider.value / 100
    // TODO: Insert volume adjustment here
}

function showReferences() {
    window.open("references.html", "References", "width=750, height=750, top=100, left=100, resizable=yes");
}

hintBtn.addEventListener("click", showHint);
startBtn.addEventListener("click", start);
setVolButton.addEventListener("click", setVol);
referencesBtn.addEventListener("click", showReferences);