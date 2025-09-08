var maxspeedPaddle = 100;
var maxspeedBall = 10;
var maxBounceAngle = 75;

var keyAcceleration = 1;

var paddle1;
var paddle2;
var ball;

var points = [0, 0];

var running = false;

function setup() {
  createCanvas(800, 800);

  paddle1 = new Paddle(20, height/2);
  paddle2 = new Paddle(width - 20, height/2);
  ball = new Ball(width/2, height/2);


}

function draw() {
  background(0);

  if (running) {
    paddle1.update();
    paddle2.update()
    ball.update();

    paddle1.borders();
    paddle2.borders();
    ball.borders();
  }

  paddle1.display();
  paddle2.display();
  ball.display();
}

function Paddle(x, y){
  this.location = new p5.Vector(x, y);
  this.velocity = new p5.Vector(0, 0);
  this.acceleration = new p5.Vector(0, 0);


  this.w = 20;
  this.h = 100;

  this.update = function(){
    if (this.acceleration.y == 0) {
      this.velocity.y = this.velocity.y * 0.8;
    }

    this.velocity.add(this.acceleration);
    this.velocity.limit(maxspeedPaddle);
    this.location.add(this.velocity);
  };

  this.borders = function(){
    if (this.location.y < this.h/2) {
      this.location.y = this.h/2;
    } else if (this.location.y > height - this.h/2) {
      this.location.y = height - this.h/2;
    }
  };

  this.display = function(){
    fill(255);
    rectMode(CENTER);
    rect(this.location.x, this.location.y, this.w, this.h);
  };
}

function Ball(x, y){
  this.location = new p5.Vector(x, y);
  this.velocity = new p5.Vector(-4, 0);
  this.acceleration = new p5.Vector(0, 0);

  this.r = 10;

  this.update = function(){
    this.velocity.limit(maxspeedBall);
    this.location.add(this.velocity);
  };

  this.borders = function(){
    if (this.location.y < 0 || this.location.y > height) {
      this.velocity.y = -this.velocity.y;
    }

    //If it hits the paddle1
    if (this.location.x < 30 && this.location.x > paddle1.location.x) {
      if (this.location.y > paddle1.location.y - paddle1.h/2 && this.location.y < paddle1.location.y + paddle1.h/2) {
        var distanceFromCenterNormalized = (this.location.y - paddle1.location.y)/(paddle1.h/2);
        var bounceAngle = distanceFromCenterNormalized * maxBounceAngle;

        this.velocity.x = -this.velocity.x;
        this.velocity.y = this.velocity.x * tan(radians(bounceAngle));

        this.velocity.x += 0.4;
        if (paddle1.acceleration.y != 0) {
          this.velocity.x += 0.3;
        }
      }
    }
    //If it hits the paddle2
    if (this.location.x > width - 30 && this.location.x < paddle2.location.x) {
      if (this.location.y > paddle2.location.y - paddle2.h/2 && this.location.y < paddle2.location.y + paddle2.h/2) {
        var distanceFromCenterNormalized = (this.location.y - paddle2.location.y)/(paddle2.h/2);
        var bounceAngle = distanceFromCenterNormalized * maxBounceAngle;

        this.velocity.x = -this.velocity.x;
        this.velocity.y = this.velocity.x * tan(radians(bounceAngle));

        this.velocity.x -= 0.5;
        if (paddle2.acceleration.y != 0) {
          this.velocity.x -= 0.3;
        }
      }
    }

    //If a player does a point
    if (this.location.x < 0) {
      addPoint(2);
    } else if (this.location.x > width) {
      addPoint(1);
    }
  };

  this.display = function(){
    fill(255);
    rectMode(CENTER);
    rect(this.location.x, this.location.y, this.r, this.r);
  };
}

function keyPressed(){
  var k = keyCode;

  if (k == 32) {
    running = true;
  }

  if (k == 87) {
    paddle1.acceleration.y = -keyAcceleration;
  } else if (k == 83) {
    paddle1.acceleration.y = keyAcceleration;
  }

  if (k == 80) {
    paddle2.acceleration.y = -keyAcceleration;
  } else if (k == 76) {
    paddle2.acceleration.y = keyAcceleration;
  }
}

function keyReleased(){
  var k = keyCode;


  if (k == 87) {
    paddle1.acceleration.y = 0;
  } else if (k == 83) {
    paddle1.acceleration.y = 0;
  }

  if (k == 80) {
    paddle2.acceleration.y = 0;
  } else if (k == 76) {
    paddle2.acceleration.y = 0;
  }
}

function addPoint(i){
  points[i-1]++;
  running = false;
  paddle1 = new Paddle(20, height/2);
  paddle2 = new Paddle(width - 20, height/2);
  ball = new Ball(width/2, height/2);
  if (i==1) {
    ball.velocity.x = 4;
  } else if (i == 2) {
    ball.velocity.x = -4;
  }


  console.log(points[0] + "-" + points[1]);
};
