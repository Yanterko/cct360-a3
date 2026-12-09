function animateOriginsLoop() {
    if (!sTitleRunning) {
        alert("This works");
        clearInterval(animateOriginsInterval);
    }
}

let animateOriginsInterval = setInterval(animateOriginsLoop, 2);