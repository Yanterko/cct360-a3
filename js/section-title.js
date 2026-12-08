let laBody = document.getElementById("laBody");

// Canvas: Intro
const canvas = document.getElementById("canvasStart");
const ctx = canvas.getContext("2d");

const snowflakes = 300;

let running = true;

// Setting the canvas size
canvas.height = innerHeight;
canvas.width = innerWidth;

// Inspired by https://github.com/joaomartiniano/snowflakes-on-canvas
// Almost like nested lists, but cleaner
class Snowflake {
  constructor(width, height, opacity, fadeSpeed) {
    this.width = width;
    this.height = height;
    this.opacity = 0;
    this.opacityFinal = opacity;
    this.fadeSpeed = fadeSpeed; // Between 0 and 1
  }
}

// A list of snowflakes
let randomWidths = [];
for (let i=0; i<snowflakes; i++) {
  let sf = new Snowflake(8 + (Math.random() * (canvas.width - 8)), Math.random() * canvas.height, Math.random(), 0.001);
  randomWidths.push(sf);
}

function animateTitle() { 
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i=0; i<snowflakes; i++) {
    ctx.beginPath();
    ctx.fillStyle = "rgba(255, 255, 255, " + randomWidths[i].opacity + ")";
    ctx.arc(randomWidths[i].width, randomWidths[i].height, 10, 0, Math.PI * 2);
    ctx.fill();
  }
  

  for (let i=0; i<snowflakes; i++) {
    if (randomWidths[i].height >= canvas.height) {
        randomWidths[i].height = Math.random() * canvas.height;
        randomWidths[i].opacityFinal = Math.random() * 0.75;
        randomWidths[i].opacity = 0;
    }
    else {
        randomWidths[i].height += Math.random() * 4;
        if(randomWidths[i].opacity <= randomWidths[i].opacityFinal) {
          randomWidths[i].opacity += randomWidths[i].fadeSpeed;
        }
    }
  }

  // reverse direction at the edges
  // if (circleY + radius >= canvas.height || circleY - radius <= 0) {
    
  // }
  animationLoop();
}

function animationLoop() {
  requestAnimationFrame(animateTitle);
}

animationLoop();