function Airplane(startLocation, genotype, shape){
  this.location = startLocation;
  this.velocity = new p5.Vector(0, 0);
  this.acceleration = new p5.Vector(0, 0);

  this.r = 2; //For displaying the airplane
  this.recordDist = width;
  this.fitness = 0;
  this.dna = genotype;
  this.stopped = false;     //true if it's stuck
  this.finishOrder = 100000; //Position of the airplane that got to the target.

  this.shape = shape;//Which shape is it?

  //Calculates the fitness of the single individual
  this.calculateFitness = function(){
    var d = this.recordDist;
    if (d < diam/2) { //diam is the diameter of the target
      d = 1.0;
    }
    this.fitness = ((1 / pow(this.finishOrder,1.5)) * (1 / (pow(d,6))));
  };

  this.setFinish = function(f){
    this.finishOrder = f;
  };

  //Runs the single individual and if it's not dead updates its stats
  this.run = function(o){
    if (!this.isStopped()){
       this.update();
       if (this.borders() || this.obstacles(o)){
         this.stopped = true;
       }
    }
    this.display();
  };

  //True if it's out of borders
  this.borders = function(){
    if ((this.location.x < 0) || (this.location.y < 0) || (this.location.x > width) || (this.location.y > height)) {
      return true;
    } else {
      return false;
    }
  };

  //True if the individual got to the target
  this.finished = function(){
    // Did I make it to the target?
    var targetPosition = createVector(target.x,target.y);
    var d = p5.Vector.dist(this.location, targetPosition);

    if (d < this.recordDist) {
      this.recordDist = d;
    }

    if (target.contains(this.location)) {
      this.stopped = true;
      return true;
    }
    return false;
  };

  //True if the individual hit an obstacle
  this.obstacles = function(o){
    for (var i = 0; i < o.length; i++) {
      if (o[i].contains(this.location)) {
        return true;
      }
    }
    return false;
  };

  //Update stats function (motion)
  this.update = function(){
    if (!this.finished()) {
      var x = Math.round(this.location.x/gridscale);
      var y = Math.round(this.location.y/gridscale);
      x = constrain(x,0,width/gridscale-1);  // Make sure we are not off the edge
      y = constrain(y,0,height/gridscale-1); // Make sure we are not off the edge

      this.acceleration.add(this.dna.genes[Math.round(x+y*width/gridscale)]);
      this.acceleration.mult(maxforce);
      this.velocity.add(this.acceleration);
      this.velocity.limit(maxspeed);
      this.location.add(this.velocity);
      this.acceleration.mult(0);
    }
  };

  //Display function of the individual (It depends on this.shape (shape of the individuals))
  this.display = function(){
    if (this.shape==0){
      //Display nothing
    }
    if (this.shape==1){ //Shape: circles
      fill(200, 100);
      stroke(0);
      ellipse(this.location.x, this.location.y, this.r, this.r);
    }
    if (this.shape==2){ //Shape: airplanes
      var angleHeading = this.velocity.heading() - PI/2;
      fill(200, 100);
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
    }
  };

  this.getFitness = function(){
    return this.fitness;
  };

  this.getDNA = function(){
     return this.dna;
  };

  this.isStopped = function(){
     return this.stopped;
  };
}
