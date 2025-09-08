var points = [];
var pointRadius = 7;
var population;
var mutationRate = 0.5;

var dnaToDisplay = [0,1,2,3,4,5,6,7];
var bestFitness = Infinity;

var running = false;
var buttonStart;

function setup() {
  createCanvas(600, 600);
  background(0);
  buttonStart = createButton("Start");
  buttonStart.mousePressed(startIntelligence);
}

function generateRandomPoints(n){
  for (var i = 0; i < n; i++) {
    points[i] = new p5.Vector(random(1, width), random(1, height));
  }
}



function draw() {
  if (running) {
    cycle();
  }
}

//Display points
function displayPoints(){
  for (var i = 0; i < points.length; i++) {
    if (i == 0){
      stroke(51, 102, 255);
      fill(51, 102, 255);  //Blue //First
    } else if (i == points.length - 1) {
      stroke(0, 255, 0);
      fill(0, 255, 0);  //Green //Last
    } else {
      stroke(255);
      fill(255, 255, 255);  //White
    }

    ellipse(points[i].x, points[i].y, pointRadius);
  }
}

//Display best path
function displayBestDna(dna){
  for (var i = 0; i < dna.length - 1; i++) {
    fill(255);
    stroke(255);
    line(points[dna[i]].x, points[dna[i]].y, points[dna[i+1]].x,points[dna[i+1]].y);
  }
}

function display(dna){
  background(0);
  displayPoints();
  displayBestDna(dna);
}

function cycle(){
    population.naturalSelection();
    population.reproduction();
    return population.getBestDNA();
}


function startIntelligence(){
  if (points.length == 0) {
    generateRandomPoints(10);
  }

  //Initialize population
  population = new Population(points.length, mutationRate);
  population.generate();
  population.fitness();

  //Start the intelligence
  running = true;
}

function mousePressed(){
  if (!running) {
    if (mouseX < width && mouseY < height) {
      points.push(new p5.Vector(mouseX, mouseY)); //Add point
      displayPoints();
    }
  }
}
