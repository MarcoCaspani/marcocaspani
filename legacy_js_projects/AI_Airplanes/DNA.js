function DNA(size){
  this.genes = [];
  this.size = size;

  this.generate = function(){  //Constructor--> it creates a random dna of size "size"
    for (var i = 0; i < this.size; i++) {
      var angle = Math.random() * TWO_PI;
      this.genes[i] = new p5.Vector(cos(angle),sin(angle)); //All the vectors have module 1
    }
  };

  this.setGenes = function(g){ //Set genes to an already known sequence g (Setter function)
    this.genes = g;
  };

  //Performs the crossover between two DNA objects and returns a DNA object after the crossover
  this.doCrossover = function(partner){   //METHOD: MIDPOINT:
    //AAAAAAAAAAAAAAA*******  partnerA
    //***************BBBBBBB  partnerB
    //----------------------
    //AAAAAAAAAAAAAAABBBBBBB  child

    var child = new DNA();  //The future child

    var midpoint = Math.floor(Math.random() * this.genes.length); //It choses the midpoint to cut the dnas of the parents

    for(var i = 0; i<this.genes.length; i++){
      if(i>midpoint){
        child.genes[i] = this.genes[i];
      } else {
        child.genes[i] = partner.genes[i];
      }
    }
    return child;
  };

  this.mutate = function(m){  //Mutation function
    for (var i = 0; i < this.genes.length; i++) {  //With probability m it mutates a gene to a new p5 vector
      if (Math.random() < m) {
        var angle = Math.random() * TWO_PI;
        this.genes[i] = new p5.Vector(cos(angle),sin(angle));
      }
    }
  };
}
