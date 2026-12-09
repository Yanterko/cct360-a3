  let laBody = document.getElementById("laBody");

  // Canvas: Intro
  const canvas = document.getElementById("canvasStart");
  const ctx = canvas.getContext("2d");

  const mafuTitle = document.getElementById("mafuTitle");
  let startBtn = document.getElementById("startBtn");

  const snowflakes = 300;

  let sTitleRunning = true;
  let sTitleStartPressed = false;


  let sTitleMafuyuSpeed = 7;

  // Inspired by https://github.com/joaomartiniano/snowflakes-on-canvas
  // Almost like nested lists, but cleaner
  class Snowflake {
    constructor(x, y, opacity, fadeSpeed) {
      this.x = x;
      this.y = y;
      this.opacity = 0;
      this.opacityFinal = opacity;
      this.fadeSpeed = fadeSpeed; // Between 0 and 1
    }
  }

  // A list of snowflakes
  let randomWidths = [];
  for (let i=0; i<snowflakes; i++) {
    let sf = new Snowflake(8 + (Math.random() * (canvas.width - 8)), (Math.random() * canvas.height) + 8, Math.random() * 0.5, i * 0.00005 + 0.00005);
    randomWidths.push(sf);
  }

  // The Mafuyu
  let mafuyu = new Snowflake(-(canvas.width * 2), (Math.random() * (canvas.height / 2.5)) + 8, 1, 1);

  function setCanvasSize() {
    canvas.height = innerHeight;
    canvas.width = innerWidth;
    // Also need to update each of the snowflakes
    for (let i=0; i<snowflakes; i++) {
      randomWidths[i].x = 8 + (Math.random() * (canvas.width - 8));
      randomWidths[i].y = (Math.random() * canvas.height) + 8;
      randomWidths[i].opacity = 0; // Prevent extreme flashing when resizing the window by a lot
    }
  }
  setCanvasSize();
  addEventListener("resize", setCanvasSize);


  function animateTitle() { 
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ctx.drawImage(mafuTitle, mafuyu.x, mafuyu.y, (canvas.height - 128) * 1.3, canvas.height - 128);

    for (let i=0; i<snowflakes; i++) {
      ctx.beginPath();
      ctx.fillStyle = "rgba(255, 255, 255, " + randomWidths[i].opacity + ")";
      ctx.arc(randomWidths[i].x, randomWidths[i].y, 10, 0, Math.PI * 2);
      ctx.fill();
    }
    
    if (!sTitleStartPressed) {
      // Updating positions
      for (let i=0; i<snowflakes; i++) {
          if (randomWidths[i].y >= canvas.height) {
              if (i % 2 == 0) {
                randomWidths[i].y = (Math.random() * (canvas.height / 25));
              }
              else {
                randomWidths[i].y = (Math.random() * canvas.height) + 8;
              }
              randomWidths[i].opacityFinal = Math.random() * 0.5;
              randomWidths[i].opacity = 0;
          }
          else {
              randomWidths[i].y += Math.round(Math.random() * 2);
              if(randomWidths[i].opacity <= randomWidths[i].opacityFinal) {
                randomWidths[i].opacity += randomWidths[i].fadeSpeed;
              }
          }
      }

      // Move Mafuyu to the left side of the canvas once she's too far to the right
      if (mafuyu.x >= canvas.width - 128) {
        mafuyu.x = -(canvas.width * 1.1);
        mafuyu.y = (Math.random() * (canvas.height / 2)) + 8;
      }
      else {
        mafuyu.x += (canvas.width / canvas.height) / 1.04;
      }
    }
    else {
      for (let i=0; i<snowflakes; i++) {
        randomWidths[i].opacityFinal = 0;
        if (randomWidths[i].opacity != randomWidths[i].opacityFinal) {
          randomWidths[i].opacity -= 0.0125;
        }
      }
      if (mafuyu.x >= canvas.width) {
        sTitleRunning = false;
      }
      else {
        mafuyu.x += sTitleMafuyuSpeed;
        sTitleMafuyuSpeed *= 1.04;
      }
      
    }

    if (sTitleRunning) {
      requestAnimationFrame(animateTitle);
    }
  }

  function startBtnPressed() {
    sTitleStartPressed = true;
    mafuyu.x = -(canvas.width / 2.5);
    mafuyu.y = (canvas.height / 12);
  }

  startBtn.addEventListener("click", startBtnPressed);
  animateTitle();