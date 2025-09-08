function Population(size, m){
  this.size = size;
  this.population = [];
  this.matingPool = [];
  this.mutationRate = m;

  //Generates a random population
  this.generate = function(){
    for (var i = 0; i < this.size; i++) {
      this.population[i] = new Vehicle(points.length);
      this.population[i].generate();
    }
  };

  this.fitness = function(){
    for (var i = 0; i < this.population.length; i++) {
      this.population[i].fitness();
    }
  };

  this.naturalSelection = function(){
    var totalFitness = 0;
    //I calculate the total fitness
    for (var i = 0; i < this.population.length; i++) {
      totalFitness += this.population[i].f;
    }

    //I add individuals to the matingPool
    this.matingPool = [];
    for (var i = 0; i < this.population.length; i++) {
      var normalizedFitness = this.population[i].f / totalFitness;
      var matingPoolNumberToAdd = pow(normalizedFitness, 2) * 10000;

      for (var j = 0; j < matingPoolNumberToAdd; j++) {
        this.matingPool.push(this.population[i]);
      }
    }
  };

  this.reproduction = function(){ //Asexual reproduction
    for (var i = 0; i < this.population.length; i++) {
      //Random position in the matingPool
      var rand = floor(random(0, this.matingPool.length));

      //Pick individual at the random position
      var child = this.matingPool[rand];

      //Mutation
      child.mutate(this.mutationRate);
      child.fitness();

      this.population[i] = child;
    }
  };

  this.getBestDNA = function(){
    var minimum = Infinity;
    var bestDNA;

    for (var i = 0; i < this.population.length; i++) {
      if (this.population[i].f<minimum) {
        minimum = this.population[i].f;
        bestDNA = this.population[i].dna;
      }
    }

    if (minimum < bestFitness) {
      bestFitness = minimum;
      // dnaToDisplay = bestDNA;
      display(bestDNA);
      console.log("new minimum:" + minimum);
      console.log(bestDNA);
    }

    return dnaToDisplay;
  };
}
