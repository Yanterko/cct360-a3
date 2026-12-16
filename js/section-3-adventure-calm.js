let sectionAdventureCalm = document.getElementById("sectionAdventureCalm");
let adventureCalmVid = document.getElementById("adventureCalmVid");


function adventureActivateCalm() {
    hintAdventureSelect.hidden = true;
    sfxSnap.currentTime = 0;
    sfxSnap.play();
    
    adventureCalmVid.currentTime = 0;
    
// Fade in the video for this section
    sectionAdventureCalm.style.opacity = 0;
    sectionAdventureCalm.classList.add("fadeIn");
    sectionAdventureCalm.hidden = false;
    setTimeout(function() {sectionAdventureCalm.style.opacity = 1;
                           sectionAdventureCalm.classList.remove("fadeIn");}, 1000);

    adventureCalmVid.play();
}

function adventureCalmEnd() {
    adventureCount++;
    sfxSnap.currentTime = 0;
    sfxSnap.play();

    setTimeout(function () {adventureCalmVid.hidden = true;}, 200);

    adventureSelectDone.style.display = "inline-block";
    hintAdventureSelect.style.opacity = 0;
    hintAdventureSelect.hidden = false;
    hintAdventureSelect.classList.add("fadeIn");
    setTimeout(function() {hintAdventureSelect.style.opacity = 1;
                           hintAdventureSelect.classList.remove("fadeIn");}, 3000);
}

adventureSelectCalm.addEventListener("click", adventureActivateCalm);
adventureCalmVid.addEventListener("ended", adventureCalmEnd);