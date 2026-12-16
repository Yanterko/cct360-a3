let hintEnd = document.getElementById("hintEnd");
let endPlayCountText = document.getElementById("endPlayCountText");
let endRestartBtn = document.getElementById("endRestartBtn");
let endBackBtn = document.getElementById("endBackBtn");
let bgmEnd = document.getElementById("bgmEnd");
let sectionEnd = document.getElementById("sectionEnd");

// Two endings
let imgEnd1 = document.getElementById("imgEnd1");
let imgEnd2 = document.getElementById("imgEnd2");

function endAction() {
    if (adventureCount == 1 || adventureCount == -1) {
        endPlayCountText.textContent = adventureCount + " adventure.";
    }
    else {
        endPlayCountText.textContent = adventureCount + " adventures.";
    }
    

    hintAdventureSelect.hidden = true;
    sfxSnap.currentTime = 0;
    sfxSnap.play();

    bgmEnd.currentTime = 0;
    bgmEnd.play();

    // Fade in ending 1, if other Mafuyu wasn't discovered,
    // Otherwise ending 2
    if (adventureSelectOtherMafu.style.display == "none") { // Ending 2
        imgEnd1.hidden = true;
        imgEnd2.hidden = false;
    }
    else { // Ending 1
        imgEnd1.hidden = false;
        imgEnd2.hidden = true;
    }

    sectionEnd.style.opacity = 0;
    sectionEnd.classList.add("fadeIn");
    sectionEnd.hidden = false;
    setTimeout(function() {sectionEnd.style.opacity = 1;
                           sectionEnd.classList.remove("fadeIn");}, 1000);


    // Slide in the "Thanks for coming" part
    hintEnd.hidden = false;
    hintEnd.classList.add("moveUpHintBottom");
    endRestartBtn.hidden = true;
    endBackBtn.hidden = true;
    setTimeout(function() {endRestartBtn.hidden = false;
                           endBackBtn.hidden = false;
                           hintEnd.classList.remove("moveUpHintBottom");}, 3000);
}

function endBackAction() {
    bgmEnd.pause();
    bgmEnd.currentTime = 0;

    sfxSnap.currentTime = 0;
    sfxSnap.play();

    sectionEnd.hidden = true;
    hintEnd.hidden = true;

    hintAdventureSelect.style.opacity = 0;
    hintAdventureSelect.hidden = false;
    hintAdventureSelect.classList.add("fadeIn");
    setTimeout(function() {hintAdventureSelect.style.opacity = 1;
                           hintAdventureSelect.classList.remove("fadeIn");}, 3000);
}

function endRestartAction() {
    window.location.reload();
}

adventureSelectDone.addEventListener("click", endAction);
endBackBtn.addEventListener("click", endBackAction);
endRestartBtn.addEventListener("click", endRestartAction);
