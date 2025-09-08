var maxacceleration = 1;
var maxspeed = 50;

var p;
var b;

var distance;

var running = false;


var initialVelocityX;
var initialVelocityY;
var startButton;

function setup() {
  createCanvas(800, 800);
  background(51);

  p = new Planet();
  b = new BlackHole();

  initialVelocityX = createInput();
  initialVelocityX.position(width + 20, 0);

  initialVelocityY = createInput();
  initialVelocityY.position(width + 20, 30);

  startButton = createButton("START");
  startButton.position(width + 20, 70);
  startButton.mousePressed(startSimulation);

}

function draw() {
  background(240);
  if (running) {
    cycle();
  }

  p.display();
  b.display();
  displayPhysicsVariables(distance);
}


function Planet(){
  this.location = new p5.Vector(200, height/2);
  this.velocity = new p5.Vector(0, 0);
  this.acceleration = new p5.Vector(0, 0);

  this.mass = 50;

  this.update = function(){
      this.acceleration.mult(maxacceleration);
      this.acceleration.limit(maxacceleration);
      this.velocity.add(this.acceleration);
      this.velocity.limit(maxspeed);
      this.location.add(this.velocity);
      this.acceleration.mult(0); //Reset the acceleration
  };

  this.applyForce = function(f){
    // var a = f.mult(1/this.mass);
    this.acceleration.add(f);
    this.update();
  };

  this.display = function(){
    fill(0,0,255);
    ellipse(this.location.x, this.location.y, 8);
  };
}

function BlackHole(){
  this.location = new p5.Vector(width/2, height/2);

  this.mass = 1000;

  this.display = function(){
    fill(0);
    stroke(0);
    ellipse(width/2, height/2, 10);
  };

  this.setLocation = function(){
    this.location = new p5.Vector(width/2, height/2);
  };
}

function mousePressed(){
  if (mouseX < width && mouseY < height) {
    p.location = new p5.Vector(mouseX, mouseY);
  }
}

function displayGravityForce(g){
  fill(0,255,0);
  stroke(255,0,0);

  push();
  translate(p.location.x, p.location.y);
  line(0,0,g.x * 20, g.y * 20);
  pop();

  // push();
  // translate(g.x, g.y);
  // rotate(PI/4);
  // line(0,0,5,5);
  // pop();
  //
  // push();
  // translate(g.x, g.y);
  // rotate(-PI/4);
  // line(0,0,5,5);
  pop();
}

function displayPhysicsVariables(d){
  //DisplayDistance
  stroke(0);
  var temp = d / (sqrt(2))
  line(0, 2, temp, 2);
}

function startSimulation(){
  p.velocity = new p5.Vector(initialVelocityX.value(), initialVelocityY.value());
  running = true;
  // setInterval(cycle, 1);
}

function cycle(){

      var d = p5.Vector.dist(p.location, b.location);
      distance = d;

      var mag = (1 / 2) * (p.mass * b.mass) / pow(d, 2);
      var gravityForce = b.location.sub(p.location);
      // b.setLocation();

      gravityForce.setMag(mag);
      displayGravityForce(gravityForce);



      //Displays some variables
      console.log("dist: " + d);
      console.log("Fg: " + gravityForce);
      console.log("XYp: " + p.location);
      console.log("Vp: " + p.velocity);
      console.log("mag: " + mag);
      console.log("-");

      p.applyForce(gravityForce); //Apply force of gravity and process it (Because it's the only force)
      b.setLocation();
}
