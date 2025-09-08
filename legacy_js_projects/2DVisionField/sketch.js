var blindSide = 30;

var black, white, redC, greenC, blueC, borderColor;
var displayFieldLines = false;

function setup() {
  //I initialize the canvas
  var mainCanvas = createCanvas(400, 400);
  pixelDensity(1);
  background(255,255,255);

  //Set colors
  black = color(0,0,0,255);
  white = color(255,255,255,255);
  borderColor = color(0,1,2,255);
  redC = color(255, 0, 0);
  greenC = color(0, 255, 0);
  blueC = color(0, 0, 255);

  var d = pixelDensity();

  stroke(blueC);
  strokeWeight(1);
  //I draw an object to visualize (square)
  push();
  rectMode(CENTER);
  rect(width/2, 60, 30,30);
  pop();


}

var xS = 200;
var yS = 120;

function draw() {
  background(white);

  //I draw the borders
  stroke(borderColor);
  fill(0,0,0,0);
  rect(0, 0, width-1, height-1);

  //I draw an object to visualize (square)
  stroke(blueC);
  strokeWeight(1);
  push();
  rectMode(CENTER);
  rect(xS, yS, 30,30);
  pop();

  var mouse, heading;
  if (mouseX < width && mouseX > 0 && mouseY < height && mouseY > 0) {
    mouse = new p5.Vector(mouseX-width/2, mouseY-height/2);
    heading = -(mouse.heading())-PI/2;  // Heading in radians

    // I draw the character
    push();
    translate(width/2, height/2);
    rotate(-heading);
    stroke(black);
    beginShape();
    vertex(0, -20);
    vertex(+15, 20);
    vertex(-15, +20);
    endShape(CLOSE);
    pop();

    var xEyeT = -20*sin(heading) + cos(heading);
    var yEyeT = -20*cos(heading) - sin(heading);


    see(degrees(heading), xEyeT, yEyeT);
  }




  // xS = 200 + 150 * cos(frameCount/50);  //Move the square
  // yS = 120 + 50 * sin(frameCount/100);
}

function mousePressed(){}

function getPixel(x, y){  //Returns the RGBA color of a pixel given x and y position in the DEFAULT coordinate system
    var colorPixel = [];   //Variable to return;

    var indexPixelArray = (x + y * width) * 4;

    colorPixel[0] = pixels[indexPixelArray];
    colorPixel[1] = pixels[indexPixelArray+1];
    colorPixel[2] = pixels[indexPixelArray+2];
    colorPixel[3] = pixels[indexPixelArray+3];

    return colorPixel;
}

function see(headAngle, xEye, yEye){  //Eye relative to the center of the canvas
  loadPixels();

  var startAngle = headAngle;

  //I will process 100 lines as the vision field (Counterclockwise process);
  for (var i = 0; i < width/4; i++) { //For every line (100 times)
    var angleLine = radians(map(i, 0, width/4, blindSide + startAngle, 180 - blindSide + startAngle)); // I get the angle of that line
    var xProjection = map(i, 1, 100, 350, 40);
    var c;

    //I have to get the first pixel on the lines that is not white and set the color of the projection:
    //USE THE PIXEL ARRAY BECAUSE IT IS FASTER TO BE ACCESSED
    var pixelFound = false; //Did the beam of vision reach an object?
    for (var l = 3; l < 210; l++) { //Iteration along a line
      if (pixelFound) {break;} // If i found the pixel i won't look further

      //Process for every point on the line
      var pointOnTheLineX = l * cos(angleLine); //In a L coordinate system
      var pointOnTheLineY =  -l * sin(angleLine); //In a L coordinate system
      //Translation of the point from a central coordinate system to the corner coordinate system |''
      pointOnTheLineX += width/2;
      pointOnTheLineY += height/2;//+= 3/4*height-40;
      pointOnTheLineX += xEye;
      pointOnTheLineY += yEye;
      //I round the coordinates of the point just to play with integers
      pointOnTheLineX = round(pointOnTheLineX);
      pointOnTheLineY = round(pointOnTheLineY);

      var pxColor = getPixel(pointOnTheLineX, pointOnTheLineY); //The color of the pixel at pointOnTheLineX, pointOnTheLineY
      // // console.log("Line n: " + i + " point(" + pointOnTheLineX + "," + pointOnTheLineY + ")");
      // // console.log("PIXELS: " + pxColor);
      // // console.log("R: " + colorPixel0 + ", G: " + colorPixel1 + ", B: " + colorPixel2 + ", A: " + colorPixel3 + " get: " + c);

      // Draw the field lines
      if (displayFieldLines) {
        stroke(0,0,0,180);
        point(pointOnTheLineX, pointOnTheLineY);
      }

      var alphaDistance = map(l, 3, 210, 255, 50);
      c = color(pxColor[0], pxColor[1], pxColor[2], alphaDistance);  // Color of the projection

      if (pxColor[0] != 255 || pxColor[1] != 255 || pxColor[2] != 255 || pxColor[3] != 255){  //When the beam hits some object
        // stroke(c);
        // fill(c);
        // rectMode(CORNER);
        // rect(xProjection, height - 10, 4, 9);

        vision.loadBufferVision(xProjection, c);  //Displays the projection in the second canvas
        pixelFound = true;
        }
      }
    }
  }


//Vision canvas
var p5_2F = function(p5_2) {

  var bufferView = [];

  p5_2.setup = function() {
    var c2 = p5_2.createCanvas(400, 10);
    c2.position(0, 410);
  };

  p5_2.draw = function() {
    p5_2.background(255);

    //Border of the vision canvas
    p5_2.stroke(0);
    p5_2.fill(0,0,0,0);
    p5_2.rect(42, 0, 316, 9);


    for (var i = 0; i < bufferView.length; i++) {
      if (bufferView.length > 0) {
        p5_2.stroke(bufferView[0][1]);
        p5_2.fill(bufferView[0][1]);
        p5_2.rectMode(CORNER);
        p5_2.rect(bufferView[0][0], 0, 4, 9);
        bufferView.splice(0,1);
      }
    }
  };


  p5_2.loadBufferVision = function(xProjection, col) {
    bufferView.push([xProjection, col]);
  };
};
var vision = new p5(p5_2F);
