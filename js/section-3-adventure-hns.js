/* Hide and Seek adventure */
let sectionAdventureHns1 = document.getElementById("sectionAdventureHns1");
let sectionAdventureHns2 = document.getElementById("sectionAdventureHns2");
let bgmHideAndSeek = document.getElementById("bgmHideAndSeek");
let sfxFanfare = document.getElementById("sfxFanfare");
let hintAdventureHnsFound = document.getElementById("hintAdventureHnsFound");


/* Variation 1 picture */
let imgHns1 = document.getElementById("imgHns1");

/* Variation 2 picture(s) */
let imgHns2 = document.getElementById("imgHns2");
let imgHns2Found = document.getElementById("imgHns2Found");

function adventureActivateHns() {
    hintAdventureSelect.hidden = true;
    sfxSnap.currentTime = 0;
    sfxSnap.play();
    
    let adventureHnsRandomChoice = Math.floor(Math.random() * 2);

    if (adventureHnsRandomChoice == 0) {
        imgHns1.classList.remove("hideAndSeekFind1");
        bgmHideAndSeek.currentTime = 0;
        sectionAdventureHns1.style.opacity = 0;
        sectionAdventureHns1.classList.add("fadeIn");
        sectionAdventureHns1.hidden = false;
        bgmHideAndSeek.play();
        setTimeout(function() {sectionAdventureHns1.style.opacity = 1;
                               sectionAdventureHns1.classList.remove("fadeIn");}, 1000);
    }
    else {
        imgHns2Found.hidden = true;
        imgHns2Found.classList.remove("hideAndSeekFind2");
        bgmHideAndSeek.currentTime = 0;
        sectionAdventureHns2.style.opacity = 0;
        sectionAdventureHns2.classList.add("fadeIn");
        sectionAdventureHns2.hidden = false;
        bgmHideAndSeek.play();
        setTimeout(function() {sectionAdventureHns2.style.opacity = 1;
                               sectionAdventureHns2.classList.remove("fadeIn");}, 1000);
    }
    
}

function adventureHnsVariant1(event) {
    // Found the mafuyu(s)!
    if (shouldActivateMouse(event, 907, 1015, 590, 658, 1920, 1080)) {
        sfxFanfare.currentTime = 0;
        sfxFanfare.play();
        bgmHideAndSeek.pause();
        bgmHideAndSeek.currentTime = 0;
        imgHns1.classList.add("hideAndSeekFind1");
        hintAdventureHnsFound.hidden = false;
        hintAdventureHnsFound.classList.add("moveUpHintBottom");
        hnsNextBtn.hidden = true;
        setTimeout(function() {hnsNextBtn.hidden = false;
                               hintAdventureHnsFound.classList.remove("moveUpHintBottom");}, 2750);
    }
}

function adventureHnsVariant2(event) {
    // Found the mafuyu(s)!
    if (shouldActivateMouse(event, 984, 1125, 145, 343, 1920, 1080)) {
        sfxFanfare.currentTime = 0;
        sfxFanfare.play();
        bgmHideAndSeek.pause();
        bgmHideAndSeek.currentTime = 0;

        imgHns2.hidden = true;
        imgHns2Found.hidden = false;
        imgHns2Found.classList.add("hideAndSeekFind2");
        hintAdventureHnsFound.hidden = false;
        hintAdventureHnsFound.classList.add("moveUpHintBottom");
        hnsNextBtn.hidden = true;
        setTimeout(function() {hnsNextBtn.hidden = false;
                               hintAdventureHnsFound.classList.remove("moveUpHintBottom");}, 2750);
    }
}

function adventureHnsEnd() {
    sfxSnap.currentTime = 0;
    sfxSnap.play();
    sectionAdventureHns1.hidden = true;
    sectionAdventureHns2.hidden = true;
    hintAdventureHnsFound.hidden = true;

    adventureSelectDone.style.display = "inline-block";
    hintAdventureSelect.style.opacity = 0;
    hintAdventureSelect.hidden = false;
    hintAdventureSelect.classList.add("fadeIn");
    setTimeout(function() {hintAdventureSelect.style.opacity = 1;
                           hintAdventureSelect.classList.remove("fadeIn");}, 3000);
}

adventureSelectHide.addEventListener("click", adventureActivateHns);
sectionAdventureHns1.addEventListener("click", adventureHnsVariant1);
sectionAdventureHns2.addEventListener("click", adventureHnsVariant2);

hnsNextBtn.addEventListener("click", adventureHnsEnd);
