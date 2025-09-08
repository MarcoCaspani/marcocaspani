var m = 1;
var b = 0;
// y = mx + b

var learningRate = 0.05;

var data = [];

function setup() {
  createCanvas(500, 500);
  background(0);
}

function draw() {
  background(0);
  drawPoints();

  if (data.length > 1) {
    calculateGradient();
  }

  drawLine();
}

function calculateGradient(){
  for (var i = 0; i < data.length; i++) {
    var x = data[i][0];
    var y = data[i][1];

    // y = map(y, 0, 1, 1, 0);

    // y = height - y;
    // console.log("guessBefore:"+guess);
    // console.log("mBefore:"+m);
    // console.log("bBefore:"+b);

    //Feed
    // console.log("Feed x: " + x + " y: " + y);
    var guess = m * x + b;
    // console.log("guessFirst: " + guess);
    var error = y - guess;  //Desired - actual
    // console.log("error" + error);
    //Adjusting weights
    m = m + (error * x) * learningRate;
    b = b + (error) * learningRate;

    // console.log("guessAfter:"+guess);
    // console.log("mAfter:"+m);
    // console.log("bAfter:"+b);
    // console.log("--");
  }
  // console.log("-------");
}

function drawLine(){
  stroke(255);
  var x1 = 0;
  var y1 = m * x1 + b;
  var x2 = 1;
  var y2 = m * x2 + b;

  x1 = map(x1, 0, 1, 0, width);
  y1 = map(y1, 0, 1, height, 0);
  x2 = map(x2, 0, 1, 0, width);
  y2 = map(y2, 0, 1, height, 0);


  line(x1, y1, x2, y2);
}

function drawPoints(){
  for (var i = 0; i < data.length; i++) {
    var x = map(data[i][0], 0, 1, 0, width);
    var y = map(data[i][1], 0, 1, height, 0);
    ellipse(x, y, 6);
  }
}


function mousePressed(){
  var x = map(mouseX, 0, width, 0, 1);
  var y = map(mouseY, 0, height, 1, 0);

  data.push([x, y]);
}
