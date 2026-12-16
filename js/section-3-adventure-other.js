let sectionAdventureOtherMafu = document.getElementById("sectionAdventureOtherMafu");
let adventureOtherMafuVideo = document.getElementById("adventureOtherMafuVid");
let hintAdventureOtherMafuFound = document.getElementById("hintAdventureOtherMafuFound");


function adventureActivateOtherMafu() {
    hintAdventureSelect.hidden = true;
    sfxSnap.currentTime = 0;
    sfxSnap.play();
    
    adventureOtherMafuVideo.currentTime = 0;
    
    // Fade in the video for this section
    sectionAdventureOtherMafu.hidden = false;
    adventureOtherMafuVideo.play();

    // Mafuyu get!
    setTimeout(function() {hintAdventureOtherMafuFound.hidden = false;
                           hintAdventureOtherMafuFound.classList.add("moveUpHintBottom");
                           otherMafuNextBtn.hidden = true;}, 13500);
    setTimeout(function() {otherMafuNextBtn.hidden = false;
                           hintAdventureOtherMafuFound.classList.remove("moveUpHintBottom");}, 16500);
}

function adventureOtherMafuEnd() {
    adventureCount++;
    sfxSnap.currentTime = 0;
    sfxSnap.play();

    adventureOtherMafuVideo.hidden = true;
    hintAdventureOtherMafuFound.hidden = true;
    
    adventureSelectCalm.style.display = "inline-block";
    adventureSelectOtherMafu.style.display = "none";

    adventureSelectDone.style.display = "inline-block";
    hintAdventureSelect.style.opacity = 0;
    hintAdventureSelect.hidden = false;
    hintAdventureSelect.classList.add("fadeIn");
    setTimeout(function() {hintAdventureSelect.style.opacity = 1;
                           hintAdventureSelect.classList.remove("fadeIn");}, 3000);
}

adventureSelectOtherMafu.addEventListener("click", adventureActivateOtherMafu);
otherMafuNextBtn.addEventListener("click", adventureOtherMafuEnd);