var canvas; //The canvas object of the html
var start;  //An onstacle object the airplanes start from
var target; //An obstacle object the airplanes have to reach
var dnasize;  //The size of the dna: the dna contains genes that are vectors representing acceleration
var gridscale;  //Scale of the grid (gridscale = 1 will have many rows and columns, gridscale = height will have just 1 row and column)
var lifetime; //How many cycles the airplanes live for
var maxspeed; //The maximum speed of an airplane
var maxforce; //The maximum force that can apply on an airplane
var population; //A population object that contains a population variable(array) that contains all the airplanes
var lifecycle;  //The number of life cycle between 0 and lifetime
var recordTime; //The least number of cycles that airplane took to reach the target
var diam;   //The diameter of the start and target obstacles
var populationMax;  //Number of individuals of the population
var mutationRate; //Mutation factor (Percentage)
var obstacles = []; //The array that contains all the obstacles objects
var shape;  //Which shape the airplanes have
var mouseControlState;  //It changes the mode for performing different actions when the mouse is clicked
var running; //Is the intelligence running?
var toRegenerate = false;

var startstopbutton;  //Html startstopbutton object (Got by element id)
var resetbutton; //Html reset button object (Got by element id)

//Setup function of the program
function setup() {
  canvas = createCanvas(640, 480);
  canvas.parent("canvasContainer");


  gridscale = 24;
  diam = 24;
  maxspeed = 4;
  maxforce = 1;

  shape = 2;  //Which kind of shape is a general airplane
  mouseControlState = 0 //Which mode is the mode controlling?

  dnasize = (width / gridscale) * (height / gridscale);
  lifetime = width/2;

  lifecycle = 0;  //Starting from lifecycle 0 to lifetime
  recordTime = lifetime;  //recordTime is the maximum

  //Initialize the start and target obstacles
  start = new Obstacle(diam/2,height/2-diam/2,diam,diam);
  target = new Obstacle(width-diam-diam/2,height/2-diam/2,diam,diam);

  //Initialize the population with mutationRate and size (populationMax)
  populationMax = 1000;
  mutationRate = 0.05;
  population = new Population(mutationRate, populationMax);
  population.generate();
  //creation of the obstacle array
  obstacles.push(new Obstacle(width/4,40,10,height-80));
  obstacles.push(new Obstacle(width/2,0,10,height/2-10));
  obstacles.push(new Obstacle(width/2,height-height/2+10,10,height/2-10));
  obstacles.push(new Obstacle(2*width/3,height/2-height/8,10,height/4));

  startstopbutton = document.getElementById("startstopbutton");
  resetbutton = document.getElementById("resetbutton");

  running = true;
}

//Program loop: executed again and again
function draw() {
  if (running){
    background(240);

    //Display start and target
    start.display();
    target.display();

    //Displays all the obstacles
    for (var i = 0; i < obstacles.length; i++){
      obstacles[i].display();
    }


    if (lifecycle < lifetime){
      //Life
      population.live(obstacles);
      if ((population.targetReached()) && (lifecycle < recordTime)){
        recordTime = lifecycle;
      }
      lifecycle++;
    } else {  //Else a new generation is created
      //Death
      lifecycle = 0;
      //Evolution -> reproduction
      population.calculateFitness();
      population.naturalSelection();
      population.reproduction();
    }

     //I display some information about the evolution process
     textAlign(RIGHT);
     fill(0);
     text("Generation #:" + population.getGenerations(),width-10,18);
     text("Cycles left:" + ((lifetime-lifecycle)),width-10,36);
     text("Record cycles: " + recordTime,width-10,54);
   }
}


function mousePressed(){
  //When the mouse is pressed -> it does something depending on the mode (mouseControlState)
  switch(mouseControlState) {
    case 0:
        //Do nothing
        break;
    case 1:
        //Move start position
        if (mouseX < 640 && mouseY < 480){
          start = new Obstacle(mouseX,mouseY,diam,diam);
          recordTime = lifetime;
          lifecycle = lifetime;
        }
        displayObstacles();
        break;
    case 2:
        //Move target position
        if (mouseX < 640 && mouseY < 480){
          target = new Obstacle(mouseX,mouseY,diam,diam);
          recordTime = lifetime;
        }
        displayObstacles();
        break;
    case 4:
        //Remove obstacle
        for (var i = 0; i < obstacles.length; i++) {
          if (obstacles[i].contains(new p5.Vector(mouseX, mouseY))){
            var index = obstacles.indexOf(obstacles[i]);
            if (index > -1) {
              obstacles.splice(index, 1);
              i--;
            }
          }
        }
        displayObstacles();
        break;
  }
}

var initialXdrag = 0;
var initialYdrag = 0;

function mouseDragged(){
  //When the mouse is dragged
  switch(mouseControlState) {
    case 0:
        //Do nothing
        break;
    case 3:
        //Add obstacle when the mouse is dragged  (Start creation of the obstacle)
        if (mouseX > 640 || mouseY > 480){break;} //Does not execute anything if the mouse is outside the canvas

        //Set the top left corner of the new obstacle
        if (initialXdrag == 0) {
          if (initialYdrag == 0) {
            initialXdrag = mouseX;
            initialYdrag = mouseY;
          }
        }
        break;
  }
}

function mouseReleased() {
  switch (mouseControlState) {
    case 0:
      //Do nothing
      break;
    case 3: //Add new obstacle  (End creation of the obstacle)
      if (initialXdrag != 0) {
        if (initialYdrag != 0) {
          var x1;
          var y1;
          var x2;
          var y2;
          x2 = mouseX;
          y2 = mouseY;
          x1 = initialXdrag;
          y1 = initialYdrag;
          //Creates the new obstacle
          obstacles.push(new Obstacle(x1,y1,x2-x1,y2-y1));
          initialXdrag = 0;
          initialYdrag = 0;
          displayObstacles();
        }
      }
      break;
  }
}


//Functions
function changeShape(s){
    shape = s;  //Set global variable shape
    //Changes shape for the actual generation
    for (var i = 0; i<population.population.length; i++){
      population.population[i].shape = s;
    }
}

//It defines the mode to use the mouse with
function mouseControl(m){
  mouseControlState = m;  //Set mousemode to m
}

function startstopIntelligence(){
  if (running){
    startstopbutton.value = "Start";
    if(toRegenerate){
      running = true;
    }
  } else {
    startstopbutton.value = "Stop";
  }
  running = !running;
}

function resetIntelligence(){
  startstopIntelligence();
  setup();
  draw();
  running = false;
  toRegenerate = true;
}

function removeAllObstacles(){
  obstacles = [];
  displayObstacles();
}

function displayObstacles(){
  //Display start and target
  background(240);
  start.display();
  target.display();

  //Displays all the obstacles
  for (var i = 0; i < obstacles.length; i++){
    obstacles[i].display();
  }

  for (var i = 0; i < population.population.length; i++) {
    population.population[i].display();
  }
}
