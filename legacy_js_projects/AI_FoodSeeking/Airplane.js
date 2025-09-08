function Airplane(startLocation){
  this.location = startLocation;
  this.velocity = new p5.Vector(0, 0);
  this.acceleration = new p5.Vector(0, 0);


  this.r = 7; //For displaying the airplane
  this.stopped = false;     //true if it's stuck

  this.dna = [];
  // this.dna[0] = 4;
  // this.dna[1] = -4;
  this.dna[0] = random(-5,5); //Weight food
  this.dna[1] = random(-5,5); //Weight poison
  this.dna[2] = random (5, 400);  //Vision food
  this.dna[3] = random (5, 400);  //Vision poison
  this.health = 1;


  //Update stats function (motion)
  this.update = function(){
      this.acceleration.mult(maxforce);
      this.velocity.add(this.acceleration);
      this.velocity.limit(maxspeed);
      this.location.add(this.velocity);
      this.acceleration.mult(0); //Reset the acceleration
  };

  //Display function of the individual (It depends on this.shape (shape of the individuals))
  this.display = function(){
    //Draw the airplane shape
    var angleHeading = this.velocity.heading() - PI/2;

    var red = color(255, 0, 0);
    var green = color(0, 255, 0);
    var col = lerpColor(red, green, this.health);

    fill(col);
    stroke(0);
    push();
    translate(this.location.x, this.location.y);
    rotate(angleHeading);
    beginShape();
    vertex(0, this.r * 3);
    vertex(-this.r, 0);
    vertex(this.r, 0);
    endShape(CLOSE);
    pop();

    //Draw the representation of dna for food
    push();
    translate(this.location.x - 1, this.location.y);
    noFill();
    rotate(angleHeading + PI/2);
    stroke(0, 255, 0);
    line(0,0, this.dna[0] * 15, 0); //Weight food
    ellipse(0,0, this.dna[2]);  //Vision food
    pop();

    //Draw the representation of dna for poison
    push();
    translate(this.location.x + 1, this.location.y);
    noFill();
    rotate(angleHeading + PI/2);
    stroke(255, 0, 0);
    line(0,0, this.dna[1] * 15, 0); //Weight poison
    ellipse(0,0, this.dna[3]);  //Vision poison
    pop();
  };

  //Behaves because of food and poison
  this.behaviour = function() {
    var recordDistanceFood = this.dna[2];
    var indexFood = -1
    var recordDistancePoison = this.dna[3];
    var indexPoison = -1



    //Seek food
    //Finds the closest item in the list
    for (var i = 0; i < food.length; i++) {
      var d1 = this.location.dist(food[i]); //The distance to each item food
      if (d1 < recordDistanceFood){
        recordDistanceFood = d1;
        indexFood = i;
      }
    }

    //Either swallow it or seek it
    if (indexFood >= 0) {
      // console.log(indexFood);
      // console.log(food[indexFood]);
      if (recordDistanceFood < 5){
        //Eat it
        food.splice(indexFood, 1);
        this.health += foodNutrition;
      } else {
        this.seek(food[indexFood].x, food[indexFood].y, this.dna[0]);
      }
    }

    //Seek poison
    //Finds the closest item in the list
    for (var j = 0; j < poison.length; j++) {
      var d2 = this.location.dist(poison[j]); //The distance to each item food
      if (d2 < recordDistancePoison){
        recordDistancePoison = d2;
        indexPoison = j;
      }
    }

    //Either swallow it or seek it
    if (indexPoison != -1) {
      if (recordDistancePoison < 5){
        //Eat it!
        poison.splice(indexPoison, 1);
        this.health += poisonNutrition;
      } else {
        this.seek(poison[indexPoison].x, poison[indexPoison].y, this.dna[1]);
      }
    }

    //HEALTH control
    if (this.health >= 1.5){
      this.health = 1;
      this.reproduction();
    } else if (this.health <= 0) {
      //Dead
      return false;
    } else {
      this.health -= 0.0015;
    }
    return true;
  }

  //Seek function that applies a force to steer toward a point P(x, y) with a weight of w
  this.seek = function(x, y, w){
    //Steers to the position determined by v
    var point = new p5.Vector(x, y);
    var desired = point.sub(this.location)//Target - location (forces)
    var steeringForce = desired.sub(this.velocity);
    steeringForce.mult(w);
    steeringForce.normalize();
    this.applyForce(steeringForce);
  }

  this.applyForce = function(f){
    // var a = f / 1;  //Assuming mass = 1
    this.acceleration.add(f);
  };

  this.borders = function(){
    var x, y;
    x = this.location.x;
    y = this.location.y;
    var desired = new p5.Vector(0, 0);

    if (x < 0) {
      desired = new p5.Vector(maxspeed, this.velocity.y);
    } else if (x > width) {
      desired = new p5.Vector(-maxspeed, this.velocity.y);
    } else if (y < 0) {
      desired = new p5.Vector(this.velocity.x, maxspeed);
    } else if (y > height) {
      desired = new p5.Vector(this.velocity.x, -maxspeed);
    }

    this.applyForce(desired);

  };

  this.reproduction = function(){

    // var child = new Airplane(this.location);
    var child;
    var start = new p5.Vector(this.location.x, this.location.y);

    child = new Airplane(start);

    child.dna = this.dna;
    child.dna[0] += random(-1,1); //Weight food
    child.dna[1] += random(-1,1); //Weight poison
    child.dna[2] += random (-5, 5);  //Vision food
    child.dna[3] += random (-5, 5);  //Vision poison

    if (child.dna[2] <= 0){
      child.dna[2] = random(5, 400);
    }
    if (child.dna[3] <= 0){
      child.dna[3] = random(5, 400);
    }
    console.log(child);
    console.log(this);
    // console.log(population.population.length);

    // child.dna = this.dna;

    population.add(child);
  };
}
