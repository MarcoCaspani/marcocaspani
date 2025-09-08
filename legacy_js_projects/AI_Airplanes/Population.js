function Population(m, s){
  this.mutationRate = m;
  this.population = [];
  this.size = s;
  this.matingPool = [];
  this.generations = 0;
  this.order = 1; //To see the order the airplanes finish

  //Generates a new random population
  this.generate = function(){
    for(var i = 0; i < this.size; i++){
      var startLocation = new p5.Vector(start.x+start.w/2,start.y+start.h/2);
      this.population[i] = new Airplane(startLocation, new DNA(dnasize), shape);
      this.population[i].dna.generate();
    }
  };


  //Run the population
  this.live = function(o){
    for (var i = 0; i < this.population.length; i++){
      if ((this.population[i].finished()) && (!this.population[i].isStopped())) {
        this.population[i].setFinish(this.order);
        this.order++;
      }
      //Run the airplane if it's not finished or dead
      this.population[i].run(o);
    }
  };

  //true if anything finished
  this.targetReached = function(){
    for (var i = 0; i < this.population.length; i++){
      if(this.population[i].finished()){
        return true;
      }
    }
    return false;
  };

  //Calculate fitness of every individual in population
  this.calculateFitness = function(){
    for (var i = 0; i<this.population.length; i++){
      this.population[i].calculateFitness();
    }
    this.order = 1;
  };

  //Creates the mating pool for the future selection of the parents
  this.naturalSelection = function(){
    this.matingPool = [];
    var c = 0;
    var totalFitness = this.getTotalFitness();

    for (var i = 0; i < this.population.length; i++){
      var fitnessNormalized = this.population[i].getFitness() / totalFitness;
      var numToAdd = Math.round(fitnessNormalized * 50000);
      for (var j = 0; j < numToAdd; j++){
        this.matingPool[c] = this.population[i];
        c++;
      }
    }
  };

  //Reproduction of the parents by selecting them from the mating pool
  this.reproduction = function(){
    for (var i = 0; i < this.population.length; i++){
      var mom;
      var dad;
      var dnaPartnerA;
      var dnaPartnerB;
      var successfull1 = false;
      var successfull2 = false;

      //Tries to get a first parent
      while (!successfull1) {
        try {
          var m = Math.round(Math.random() * this.matingPool.length);
          mom = this.matingPool[m];
          dnaPartnerA = mom.getDNA();
          successfull1 = true;
        } catch (e) { //If it can't find the airplane it gets another airplane from the matingPool
        }
      }

      //Tries to get a second parent
      while (!successfull2) {
        try {
          var d = Math.round(Math.random() * this.matingPool.length);
          dad = this.matingPool[d];
          dnaPartnerB = dad.getDNA();
          successfull2 = true;
        } catch (e) {}
      }


      var childDNA = dnaPartnerA.doCrossover(dnaPartnerB);
      childDNA.mutate(this.mutationRate); //mutates the child by a mutation rate

      var startLocation = new p5.Vector(start.x+start.w/2,start.y+start.h/2);
      this.population[i] = new Airplane(startLocation, childDNA, shape);
    }
    this.generations++;

  };

  //Returns the number of the actual generation
  this.getGenerations = function(){
    return this.generations;
  };

  //Calculates the total fitness of population
  this.getTotalFitness = function(){
    var total = 0;
    for (var i = 0; i < this.population.length; i++){
      total += this.population[i].getFitness();
    }
    return total;
  };
}
