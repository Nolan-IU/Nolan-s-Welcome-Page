// Program 1: Name Spiral
let colors = ["#0D0106", "#3626A7", "#657ED4", "#FF331F", "#82D4BB"];

function setup() {
  let canvas = createCanvas(400, 400);
  canvas.parent("spiral-holder");
  background(240);
  noLoop();
}

function draw() {
  let totalCircles = 75;
  let rotationAmount = 0.3;

  translate(width / 2, height / 2);

  for (let i = 0; i < totalCircles; i++) {
    let angle = i * rotationAmount;
    let radius = i * 2;

    let x = cos(angle) * radius;
    let y = sin(angle) * radius;

    let chosenColor = random(colors);
    fill(chosenColor);

    ellipse(x, y, 20);
  }
}

// Program 2: Random Snowflake (runs separately from Program 1)
new p5(function (p) {
  p.setup = function () {
    p.createCanvas(400, 400);
    p.noLoop();
  };

  p.draw = function () {
    p.background("#0b1a33");
    p.translate(p.width / 2, p.height / 2);

    let totalArms = 6;
    let armLength = p.random(120, 170);

    // Randomly design one arm. All six arms will copy it.
    let branches = [];
    let totalBranches = p.floor(p.random(3, 6));
    for (let i = 0; i < totalBranches; i++) {
      branches.push({
        distance: p.random(0.2, 0.9) * armLength,
        length: p.random(20, 60),
        angle: p.random(30, 70)
      });
    }

    for (let a = 0; a < totalArms; a++) {
      p.push();
      p.rotate((p.TWO_PI / totalArms) * a);

      p.stroke(220, 240, 255);
      p.strokeWeight(3);
      p.line(0, 0, armLength, 0);

      p.strokeWeight(2);
      for (let b of branches) {
        p.push();
        p.translate(b.distance, 0);

        p.push();
        p.rotate(p.radians(b.angle));
        p.line(0, 0, b.length, 0);
        p.pop();

        p.push();
        p.rotate(p.radians(-b.angle));
        p.line(0, 0, b.length, 0);
        p.pop();

        p.pop();
      }

      p.noStroke();
      p.fill(255);
      p.ellipse(armLength, 0, 8);

      p.pop();
    }
  };
}, "snowflake-holder");
