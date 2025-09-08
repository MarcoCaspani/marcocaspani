var mutationRate = 0.01;
var totalPopulation = 150;


var population = [];
var matingPool = [];
var target = "To be or not to be";
var possibleGenes = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789,.!£$%&/()=?è+òàùì'-;:_ ";

var bestOne = new DNA();
var running = true;
var generation = 0;

function setup() {
  createCanvas(1000, 100);
  bestOne.calculateFitness();

  //I create a random population (random DNA for each individual)
  for(var i = 0; i<totalPopulation; i++){
    population[i] = new DNA();
    population[i].generateRandomDNA();
  }

}

function draw() {
  if(running){
    generation++;
    matingPool = [];
    //I calculate the fitness for every individual
    for(var i = 0; i<population.length; i++){
      population[i].calculateFitness();
    }

    //Creation of the mating pool
    var p = 0;  //Counter for every individual added
    for(var i = 0; i<population.length; i++){
      for(var j = 0; j<population[i].fitnessAbsoluteExponential; j++){
        matingPool[p] = population[i];
        p++;
      }
    }

    //Reproduction
    for(var i = 0; i<population.length; i++){
      var a = Math.floor(Math.random() * matingPool.length);
      var b = Math.floor(Math.random() * matingPool.length);

      var partnerA = matingPool[a];
      var partnerB = matingPool[b];

      var child = partnerA.doCrossover(partnerB)
      child.mutate(mutationRate);

      population[i] = child;
      child.calculateFitness();

      if(child.fitnessNormalized>bestOne.fitnessNormalized){
        bestOne = child;
      }

    }

    //if(generation%100==0){
    //  console.log(population);
    //}

    background(0);
    fill(255,255,255);
    text(bestOne.getDNA(),20,50);
    if (bestOne.getDNA()==target){alert("Artificial intelligence developed!"); running = false;}
  }
}


//DNA OBject *************************************************************
function DNA(){
  this.exponentialFitnessFactor = 1.50;
  this.genes = [];
  this.fitnessNormalized = 0;
  this.fitnessAbsoluteExponential = 0;

  //Function to create a random DNA code with random genes
  this.generateRandomDNA = function(){
    for(var i = 0; i<target.length; i++){
      this.genes[i] = possibleGenes.charAt(Math.floor(Math.random() * possibleGenes.length));
    }
  };
  //calculateFitness of the DNA
  this.calculateFitness = function(){
    var scoreTemp = 0;
    for(var i = 0; i<this.genes.length; i++){
      if(this.genes[i]==target.charAt(i)){
        scoreTemp++;
      }
    }
    this.fitnessNormalized = scoreTemp/target.length;
    this.calculateFitnessAbsoluteExponential();
  };
  //Calculates the absolute fitness elevated to the fitness exponential factor
  this.calculateFitnessAbsoluteExponential = function(){
    this.fitnessAbsoluteExponential = Math.pow(100 * this.fitnessNormalized, this.exponentialFitnessFactor);
  };
  //Performs the crossover between two DNA objects and returns a DNA object after the crossover
  this.doCrossover = function(partner){   //METHOD: MIDPOINT
    var child = new DNA();
    child.generateRandomDNA();

    var midpoint = Math.floor(Math.random() * this.genes.length);

    for(var i = 0; i<this.genes.length; i++){
      if(i>midpoint){
        child.genes[i] = this.genes[i];
      } else {
        child.genes[i] = partner.genes[i];
      }
    }

    return child;
  };
  //Mutates the dna with a mutation factor equal to m
  this.mutate = function(m){
      for(var i = 0; i<this.genes.length; i++){
        if(Math.random()<m){
          this.genes[i] = possibleGenes.charAt(Math.floor(Math.random() * possibleGenes.length));
        }
      }
  };
  //Returns a continue DNA string by joining all the genes
  this.getDNA = function(){
    return this.genes.join("");
  };
}
