// Menu buttons
let adventureSelectBus = document.getElementById("adventureSelectBus");
let adventureSelectHide = document.getElementById("adventureSelectHide");
let adventureSelectOtherMafu = document.getElementById("adventureSelectOtherMafu");
let adventureSelectCalm = document.getElementById("adventureSelectCalm");
let adventureSelectDone = document.getElementById("adventureSelectDone");

// Button action to transition to this section from the last section
function adventureTransitionAction() {
    sfxSnap.play();
    setTimeout(function() {bgmPostMafu.pause();}, 200);
    hintOriginMafu3.hidden = true;
}

originsPostMafuNextBtn.onclick = adventureTransitionAction;
