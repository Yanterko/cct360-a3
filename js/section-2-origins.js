function animateOriginsWaitForStart() {
    if (!sTitleRunning) {
        alert("This works");
        clearInterval(animateOriginsInterval);
    }
}

let animateOriginsInterval = setInterval(animateOriginsWaitForStart, 2);