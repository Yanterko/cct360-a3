// adventure select menu
let hintAdventureSelect = document.getElementById("hintAdventureSelect");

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
    setTimeout(function() {hintAdventureSelect.hidden = false;}, 500);
}


/* Bus adventure */
let sectionAdventureBus = document.getElementById("sectionAdventureBus");
let adventureBusVideo = document.getElementById("adventureBusVideo");
let adventureBusVideoEnd = document.getElementById("adventureBusVideoEnd");
let hintAdventureBus = document.getElementById("hintAdventureBus");
let sfxBusBrake = document.getElementById("sfxBusBrake");

function adventureActivateBus() {
    hintAdventureSelect.hidden = true;
    sfxSnap.play();
    
    adventureBusVideo.currentTime = 0;
    adventureBusVideoEnd.currentTime = 0;
    
    // Fade in the video for this section
    sectionAdventureBus.style.opacity = 0;
    sectionAdventureBus.classList.add("fadeIn");
    sectionAdventureBus.hidden = false;
    setTimeout(function() {sectionAdventureBus.style.opacity = 1;
                           sectionAdventureBus.classList.remove("fadeIn");}, 1000);

    // Show the control hints for this section
    hintAdventureBus.hidden = false;
}

function adventureBusMove() {
    adventureBusVideo.play();
    sfxBusBrake.pause();
    sfxBusBrake.currentTime = 0;
    clearTimeout(busHintTimeout);
    busHintTimeout = setTimeout(function() {hintAdventureBus.hidden = true;}, 2500);
}

function adventureBusStop() {
    adventureBusVideo.pause();
    sfxBusBrake.play();
    clearTimeout(busHintTimeout);
    busHintTimeout = setTimeout(function() {hintAdventureBus.hidden = false;}, 3000);
}

function adventureBusEnd() {
    adventureBusVideo.hidden = true;
    adventureBusVideoEnd.hidden = false;
    adventureBusVideoEnd.play();
}

function adventureBusEnd2() {
    // Resetting the video positions so they can be replayed
    adventureBusVideoEnd.hidden = true;
    sectionAdventureBus.hidden = true;
    adventureBusVideo.hidden = false;
    
    adventureSelectDone.style.display = "inline-block";
    hintAdventureSelect.style.opacity = 0;
    hintAdventureSelect.hidden = false;
    hintAdventureSelect.classList.add("fadeIn");
    setTimeout(function() {hintAdventureSelect.style.opacity = 1;
                           hintAdventureSelect.classList.remove("fadeIn");}, 3000);
}

let busHintTimeout = 0;

adventureSelectBus.addEventListener("click", adventureActivateBus);
adventureBusVideo.addEventListener("mousedown", adventureBusMove);
adventureBusVideo.addEventListener("mouseup", adventureBusStop);

// Start the end sequence when we get to the end of the first video
adventureBusVideo.addEventListener("ended", adventureBusEnd);

// Prepare to return back to the adventure selection when the end video ends
adventureBusVideoEnd.addEventListener("ended", adventureBusEnd2);

originsPostMafuNextBtn.addEventListener("click", adventureTransitionAction);
