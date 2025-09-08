function Population(s){
  this.population = [];
  this.size = s;
  this.matingPool = [];

  //Generates a random population
  this.generate = function(){
    for (var i = 0; i < this.size; i++) {
      var startPosition = new p5.Vector(random(1, width), random(1, height));
      this.population[i] = new Airplane(startPosition);
    }
  };

  this.live = function(){
    //Run the population
    for (var i = 0; i < this.population.length; i++) {
        var alive = this.population[i].behaviour();
        if (!alive){
          this.population.splice(i, 1);
        }
    }
    //Checks the airplanes are inside the canvas
    for (var i = 0; i < this.population.length; i++) {
      this.population[i].borders(); //Apply a force if the airplane is going out of the borders
    }

    //Handle the acceleration
    for (var i = 0; i < this.population.length; i++) {
      this.population[i].update();

    }


  };

  //Displays each member of the population
  this.displayPopulation = function(){
    // console.log(population.length);
    for (var i = 0; i < this.population.length; i++) {
      this.population[i].display();
    }
  };

  this.add = function(individual){
    this.population.push(individual);
    // this.population[this.population.length] = (new Airplane(startPosition));
    // this.population.push(new Airplane(new p5.Vector(width/2, height/2)));
    // food.push(new p5.Vector(width/2 + 30, height/2));



  };
}
