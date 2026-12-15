// Button action to transition to this section from the last section
function adventureTransitionAction() {
    sfxSnap.play();
    setTimeout(function() {bgmPostMafu.pause();}, 200);
    hintOriginMafu3.hidden = true;
}

originsPostMafuNextBtn.onclick = adventureTransitionAction;
