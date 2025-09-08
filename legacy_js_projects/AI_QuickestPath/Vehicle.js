function Vehicle(size){
  this.size = size;
  this.dna;
  this.f = 0;

  this.generate = function(){
    //Dna will contain the order of the points to follow
    var dna = [];
    for (var i = 0; i < this.size; i++) {
      dna[i] = i;
    }
    //Scramble the dna
    for (var i = 1; i < dna.length - 1; i++) {
      var r = floor(random(1, dna.length - 1))  //Random point
      //Swap points i-r
      var temp = dna[r];
      dna[r] = dna[i];
      dna[i] = temp;
    }

    this.dna = dna;
  };

  this.fitness = function(){
    var dist = 0; //Distance of the path
    for (var i = 0; i < this.dna.length - 1; i++) {
      dist += p5.Vector.dist(points[this.dna[i]], points[this.dna[i + 1]]);
    }

    this.f = dist;
    return dist;
  };

  this.mutate = function(m){  //Mutation function
    var dna = this.dna;
    for (var i = 0; i < this.size; i++) {  //With probability m it mutates
      if (Math.random() < m) {
        var r1 = floor(random(1, dna.length - 1))  //Random point 1
        var r2 = floor(random(1, dna.length - 1))  //Random point 2

        //Swap points i-r
        var temp = dna[r1];
        dna[r1] = dna[r2];
        dna[r2] = temp;


      }
    }
    this.dna = dna;
  };

}
