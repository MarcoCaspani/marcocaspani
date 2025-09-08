var canvas; //The canvas object of the html
var maxspeed; //The maximum speed of an airplane
var maxforce; //The maximum force that can apply on an airplane
var population; //A population object that contains a population variable(array) that contains all the airplanes
var populationMax;  //Number of individuals of the population
var food = [];
var poison = [];
var r;  //The radius of the food and poison
var foodNutrition = 0.2;
var poisonNutrition = -0.5;
var foodSupplement = 15;
var poisonSupplement = 600;

//Setup function of the program
function setup() {
  canvas = createCanvas(640 * 1.5, 480 * 1.5);
  canvas.parent("canvasContainer");

  // set the constants
  maxspeed = 5;
  maxforce = 1;
  r = 5;

  //Let's generate the food
  for (var i = 0; i < 15; i++) {
    food[i] = new p5.Vector(random(1, width), random(1, height));
  }
  for (var i = 0; i < 10; i++) {
    poison[i] = new p5.Vector(random(1, width), random(1, height));
  }

  //Initialize the population with mutationRate and size (populationMax)
  populationMax = 20;
  population = new Population(populationMax);
  population.generate();
}

//Program loop: executed again and again
function draw() {
  background(0);
  population.live();
  //Display environment
  population.displayPopulation();

  //Add random food
  if (foodSupplement==0) {
    food.push(new p5.Vector(random(1, width), random(1, height)));
    foodSupplement = 6;
  } else {
    foodSupplement--;
  }
  //Add random poison
  if (poisonSupplement==0) {
    poison.push(new p5.Vector(random(1, width), random(1, height)));
    poisonSupplement = 75;
  } else {
    poisonSupplement--;
  }
  displayFoodPoison();  //Display the food and the poison
}

//Displays the objects food and poison
function displayFoodPoison(){
  for (var i = 0; i < food.length; i++) {
    fill(0,255,0);
    // if (food[i].x==0 && food[i].y==0){continue;}
    ellipse(food[i].x, food[i].y, r, r);
  }
  for (var i = 0; i < poison.length; i++) {
    fill(255,0,0);
    // if (poison[i].x==0 && poison[i].y==0){continue;}
    ellipse(poison[i].x, poison[i].y, r, r);
  }
}
