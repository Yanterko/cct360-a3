// adventure select menu
let hintAdventureSelect = document.getElementById("hintAdventureSelect");

// Menu buttons
let adventureSelectBus = document.getElementById("adventureSelectBus");
let adventureSelectHide = document.getElementById("adventureSelectHide");
let adventureSelectHide2 = document.getElementById("adventureSelectHide2");
let adventureSelectOtherMafu = document.getElementById("adventureSelectOtherMafu");
let adventureSelectCalm = document.getElementById("adventureSelectCalm");
let adventureSelectDone = document.getElementById("adventureSelectDone");

// Button action to transition to this section from the last section
function adventureTransitionAction() {
    sfxSnap.currentTime = 0;
    sfxSnap.play();
    setTimeout(function() {bgmPostMafu.pause();}, 200);
    hintOriginMafu3.hidden = true;
    setTimeout(function() {hintAdventureSelect.hidden = false;}, 500);
}

originsPostMafuNextBtn.addEventListener("click", adventureTransitionAction);
