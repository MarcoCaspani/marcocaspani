var x = 0;
var t = 0;
var isBehind = false;

var radiusSun = 500;

function setup() {
  createCanvas(800, 800);
}

function draw() {
  background(0);

  if (isBehind) {
    drawPlanet();
    drawSun();
  } else {
    drawSun();
    drawPlanet();
  }
}


function drawSun(){
  //Draw the sun
  push();
  translate(width/2, height/2);
  for (var i = 0; i < radiusSun; i = i + 5) {
    for (var j = 0; j < TWO_PI; j = j + 0.05) {
      fill(255, 255, 0, 255 - 10 * i);
      stroke(255, 255, 0, 255 - 10 * i);

      ellipse(2* i * cos(j), 2* i * sin(j) , 10);
    }
  }
  pop();
}

var lastCosineValue = 0;
var tempState = true;
function drawPlanet(){
  //Draw the planet
  push();
  translate(width/2, 0);

  fill(0, 0, 255);
  stroke(0, 0, 255);
  x = 150 * cos(t);
  if (isBehind) {
    ellipse(x, height/2, 10 + abs(cos(t) * 20));
  }else {
    ellipse(x, height/2, 50 - abs(cos(t) * 20));
  }
  t = t + 0.05;
  pop();

  if (cos(t)>0) {
    if (lastCosineValue>cos(t)) {
      if (tempState) {
        isBehind = !isBehind;
        tempState = false;
      }


    }
  } else if (cos(t)<0) {
    if (lastCosineValue<cos(t)) {
      if (!tempState) {
        isBehind = !isBehind;
        tempState = true;
      }
    }
  }
  lastCosineValue = cos(t);
}
