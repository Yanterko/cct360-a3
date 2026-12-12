  let laBody = document.getElementById("laBody");

  // Canvas: Intro
  const canvasStart = document.getElementById("canvasStart");
  const ctxStart = canvasStart.getContext("2d");
  const sfxStar = document.getElementById("sectionStartSFXStar");

  const mafuTitle = document.getElementById("mafuTitle");
  const mafuTitle2 = document.getElementById("mafuTitle2");
  let startBtn = document.getElementById("startBtn");

  const snowflakes = 300;

  let sTitleRunning = true;
  let sTitleStartPressed = false;
  let sTitleRemovingStars = false;


  let sTitleMafuyuSpeed = 2;

  // Inspired by https://github.com/joaomartiniano/snowflakes-on-canvas
  // Almost like nested lists, but cleaner
  class Snowflake {
    constructor(x, y, opacity, fadeSpeed, radius) {
      this.x = x;
      this.y = y;
      this.opacity = 0;
      this.opacityFinal = opacity;
      this.fadeSpeed = fadeSpeed; // Between 0 and 1
      this.radius = radius;
      this.finished = false;
    }
  }

  // A list of snowflakes
  let randomWidths = [];
  for (let i=0; i<snowflakes; i++) {
    let sf = new Snowflake(8 + (Math.random() * (canvasStart.width - 8)), (Math.random() * canvasStart.height) + 8, Math.random() * 0.5, i * 0.00005 + 0.00005, 10);
    randomWidths.push(sf);
  }

  // The Mafuyu(s)
  let mafuyu = new Snowflake(-(canvasStart.width * 2), (Math.random() * (canvasStart.height / 2.5)) + 8, 1, 1, 10);
  let alimafuyu = new Snowflake(-(canvasStart.width * 7.5), (Math.random() * (canvasStart.height / 1.2)) + 8, 1, 1, 10);

  function setcanvasStartSize() {
    canvasStart.height = innerHeight;
    canvasStart.width = innerWidth;
    // Also need to update each of the snowflakes
    for (let i=0; i<snowflakes; i++) {
      randomWidths[i].x = 8 + (Math.random() * (canvasStart.width - 8));
      randomWidths[i].y = (Math.random() * canvasStart.height) + 8;
      randomWidths[i].opacity = 0; // Prevent extreme flashing when resizing the window by a lot
    }
  }
  setcanvasStartSize();
  addEventListener("resize", setcanvasStartSize);


  function animateTitle() { 
    ctxStart.clearRect(0, 0, canvasStart.width, canvasStart.height);
    
    if (sTitleStartPressed) {
      for (let i=0; i<snowflakes; i++) {
          ctxStart.beginPath();
          ctxStart.fillStyle = "rgba(255, 221, 68, " + randomWidths[i].opacity + ")";
          ctxStart.arc(randomWidths[i].x, randomWidths[i].y, randomWidths[i].radius, 0, Math.PI * 2);
          ctxStart.fill();
      }
    }

    // Drawing the Mafuyus
    ctxStart.drawImage(mafuTitle, mafuyu.x, mafuyu.y, (canvasStart.height - 160), canvasStart.height - 352);
    ctxStart.drawImage(mafuTitle2, alimafuyu.x, alimafuyu.y, (canvasStart.height - 160), canvasStart.height - 352);

    // Draw snowflakes over Mafuyu
    if (!sTitleStartPressed) {
      for (let i=0; i<snowflakes; i++) {
          ctxStart.beginPath();
          ctxStart.fillStyle = "rgba(255, 255, 255, " + randomWidths[i].opacity + ")";
          ctxStart.arc(randomWidths[i].x, randomWidths[i].y, 10, 0, Math.PI * 2);
          ctxStart.fill();
      }

      // Updating positions
      for (let i=0; i<snowflakes; i++) {
          if (randomWidths[i].y >= canvasStart.height) {
              if (i % 2 == 0) {
                randomWidths[i].y = (Math.random() * (canvasStart.height / 25));
              }
              else {
                randomWidths[i].y = (Math.random() * canvasStart.height) + 8;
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
      if (mafuyu.x >= canvasStart.width - 128) {
        mafuyu.x = -(canvasStart.width * 1.1);
        mafuyu.y = (Math.random() * (canvasStart.height / 2)) + 8;
      }
      else {
        mafuyu.x += (canvasStart.width / canvasStart.height) / 1.04;
      }

      // Move the other Mafuyu to the left side of the canvas once she's too far to the right
      if (alimafuyu.x >= canvasStart.width - 128) {
        alimafuyu.x = -(canvasStart.width * 1.1);
        alimafuyu.y = (Math.random() * (canvasStart.height / 4)) + 8;
      }
      else {
        alimafuyu.x += (canvasStart.width / canvasStart.height) / 1.04;
      }
    }
    else {
      for (let i=0; i<snowflakes; i++) {
        if (sTitleRemovingStars) {
          randomWidths[i].opacity -= 0.025;
          if (randomWidths[i].opacity <= 0) {
            randomWidths[i].opacity = 0;
            randomWidths[i].finished = true;
          }
        }
        else {
          randomWidths[i].opacity += 0.025;
        }
      }

      if (mafuyu.x >= canvasStart.width) {
        sTitleRemovingStars = true;
      }
      else {
        mafuyu.x += sTitleMafuyuSpeed;
        sTitleMafuyuSpeed *= 1.04;
      }
   }
   if (allSnowflakesFinished(randomWidths)) {
     sTitleRunning = false;
   }
}

  /*
   * Return true if all the snowflakes are finished, or false otherwise
   */
  function allSnowflakesFinished(snowflakeList) {
    for (let i=0; i<snowflakeList.length; i++) {
      if (!snowflakeList[i].finished) {
        return false;
      }
    }
    return true;
  }

  function animateTitleLoop() {
    if (sTitleRunning) {
        requestAnimationFrame(animateTitle);
    }
    else {
        clearInterval(animateTitleInterval);
    }
  }

  function startBtnPressed() {
    sTitleStartPressed = true;
    mafuyu.x = -(canvasStart.width / 2.5);
    mafuyu.y = (canvasStart.height / 12);
    alimafuyu.x = -(canvasStart.width / 2.5);
    for (let i=0; i<snowflakes; i++) {
      randomWidths[i].radius = Math.random() * 3;
      randomWidths[i].x = Math.random() * canvasStart.width;
      randomWidths[i].y = Math.random() * canvasStart.height;
      randomWidths[i].opacityFinal = 1;
    }
    sfxStar.play();
  }

  startBtn.addEventListener("click", startBtnPressed);
  let animateTitleInterval = setInterval(animateTitleLoop, 2);