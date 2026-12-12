  let laBody = document.getElementById("laBody");

  // Canvas: Intro
  let sectionStart = document.getElementById("sectionStart");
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
  let snowflakeList = [];
  for (let i=0; i<snowflakes; i++) {
    let sf = new Snowflake(8 + (Math.random() * (canvasStart.width - 8)), (Math.random() * canvasStart.height) + 8, Math.random() * 0.5, i * 0.00005 + 0.00005, 10);
    snowflakeList.push(sf);
  }

  // The Mafuyu(s)
  let mafuyu = new Snowflake(-(canvasStart.width * 2), (Math.random() * (canvasStart.height / 2.5)) + 8, 1, 1, 10);
  let alimafuyu = new Snowflake(-(canvasStart.width * 7.5), (Math.random() * (canvasStart.height / 1.2)) + 8, 1, 1, 10);

  function setcanvasStartSize() {
    canvasStart.height = innerHeight;
    canvasStart.width = innerWidth;
    // Also need to update each of the snowflakes
    for (let i=0; i<snowflakes; i++) {
      snowflakeList[i].x = 8 + (Math.random() * (canvasStart.width - 8));
      snowflakeList[i].y = (Math.random() * canvasStart.height) + 8;
      snowflakeList[i].opacity = 0; // Prevent extreme flashing when resizing the window by a lot
    }
  }
  setcanvasStartSize();
  addEventListener("resize", setcanvasStartSize);


  function animateTitle() { 
    ctxStart.clearRect(0, 0, canvasStart.width, canvasStart.height);
    
    if (sTitleStartPressed) {
      for (let i=0; i<snowflakes; i++) {
          ctxStart.beginPath();
          ctxStart.fillStyle = "rgba(255, 221, 68, " + snowflakeList[i].opacity + ")";
          ctxStart.arc(snowflakeList[i].x, snowflakeList[i].y, snowflakeList[i].radius, 0, Math.PI * 2);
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
          ctxStart.fillStyle = "rgba(255, 255, 255, " + snowflakeList[i].opacity + ")";
          ctxStart.arc(snowflakeList[i].x, snowflakeList[i].y, 10, 0, Math.PI * 2);
          ctxStart.fill();
      }

      // Updating positions
      for (let i=0; i<snowflakes; i++) {
          if (snowflakeList[i].y >= canvasStart.height) {
              if (i % 2 == 0) {
                snowflakeList[i].y = (Math.random() * (canvasStart.height / 25));
              }
              else {
                snowflakeList[i].y = (Math.random() * canvasStart.height) + 8;
              }
              snowflakeList[i].opacityFinal = Math.random() * 0.5;
              snowflakeList[i].opacity = 0;
          }
          else {
              snowflakeList[i].y += Math.round(Math.random() * 2);
              if(snowflakeList[i].opacity <= snowflakeList[i].opacityFinal) {
                snowflakeList[i].opacity += snowflakeList[i].fadeSpeed;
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
          snowflakeList[i].opacity -= 0.025;
          if (snowflakeList[i].opacity <= 0) {
            snowflakeList[i].opacity = 0;
            snowflakeList[i].finished = true;
          }
        }
        else {
          snowflakeList[i].opacity += 0.025;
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
   if (allSnowflakesFinished(snowflakeList)) {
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
      snowflakeList[i].radius = Math.random() * 3;
      snowflakeList[i].x = Math.random() * canvasStart.width;
      snowflakeList[i].y = Math.random() * canvasStart.height;
      snowflakeList[i].opacityFinal = 1;
    }
    sfxStar.play();
  }

  startBtn.addEventListener("click", startBtnPressed);
  let animateTitleInterval = setInterval(animateTitleLoop, 2);