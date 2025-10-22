
    
      let angle = 0;
      let numCircles = 8;
      let orbitRadius = 200;

  let mySong;

function preload() {
  mySong = loadSound('music.mp3');
}

function mousePressed() {
  mySong.play();
}


      function setup() {
        createCanvas(800, 600);
        rectMode(CENTER);
        noStroke();
      }

      function draw() {
        background(15, 15, 25, 50);

        translate(width / 2, height / 2);

        push();
        rotate(angle);
        fill(120, 200, 255);
        rect(0, 0, 150, 150);
        pop();

        for (let i = 0; i < numCircles; i++) {
          let a = angle + TWO_PI * (i / numCircles);
          let x = cos(a) * orbitRadius;
          let y = sin(a) * orbitRadius;

          let r = map(sin(angle + i), -1, 1, 100, 255);
          let g = map(cos(angle + i), -1, 1, 100, 255);
          let b = 200;

          fill(r, g, b);
          ellipse(x, y, 40, 40);
        }

        angle += 0.02;
      }