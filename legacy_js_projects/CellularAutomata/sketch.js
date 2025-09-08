var ruleNumber = 30;
var ruleNumberBinary = [1, 1, 1, 1, 1, 1, 1, 1];

var grid;
var length = 101;
var side;
var generation = 0;

var rule = [
  {
    id: "111",
    r: "0"
  },
  {
    id: "110",
    r: "0"
  },
  {
    id: "101",
    r: "0"
  },
  {
    id: "100",
    r: "0"
  },
  {
    id: "011",
    r: "0"
  },
  {
    id: "010",
    r: "0"
  },
  {
    id: "001",
    r: "0"
  },
  {
    id: "000",
    r: "0"
  }
];
var inputRule;
var startButton;

function setup() {
  //I create the canvas
  createCanvas(401, 400);
  side = (width - 1) / length;

  inputRule = createInput();
  inputRule.position(width + 20, 30);

  startButton = createButton("COMPUTE");
  startButton.position(width + 20, 70);
  startButton.mousePressed(computeRule);

  background(200);

  //Initialize the grid
  grid = new Array(101);
  for (var i = 0; i < grid.length; i++) {
    grid[i] = new Array(length);
  }

  //I initialize the rule
  ruleNumberBinary = binary(ruleNumber);
  createRule(ruleNumberBinary);

  //I create a grid of cells
  var t = 0;
  for (var i = 0; i < length; i++) {
    grid[generation][i] = new Cell(t, 0);
    t += side;
  }

  grid[0][floor(length/2)].state = "1";

  for (var i = 0; i < grid[0].length; i++) {
    grid[0][i].show();
  }

  for (var i = 0; i < grid.length - 1 ; i++) {
    cycle();
  }
}




function cycle(){
  for (var i = 0; i < length; i++) {
    var l, c, r; //Left, central and right

    //Gets the neighbourhood for every possible case
    if (i==0) {
      l = "0";
      c = grid[generation][i].state;
      r = grid[generation][i+1].state;
    } else if (i==length-1) {
      l = grid[generation][i-1].state;
      c = grid[generation][i].state;
      r = "0";
    } else{
      l = grid[generation][i-1].state;
      c = grid[generation][i].state;
      r = grid[generation][i+1].state;
    }

    //Create the neighbourhood combination
    var combination = "" + l + c + r;

    //I apply the rule
    for (var j = 0; j < rule.length; j++) {
      if (rule[j].id == combination) {  //If the rule is equal to the combination
        grid[generation+1][i] = new Cell(grid[generation][i].x, grid[generation][i].y + side);
        grid[generation+1][i].state = rule[j].r;
      }
    }



  }

  for (var i = 0; i < grid[1].length; i++) {
    grid[generation+1][i].show();
  }

  generation++;
}

function binary(n){
  var out = [0, 0, 0, 0, 0, 0, 0, 0];

  for (var i = 7; i >= 0; i--) {
    if (n >= pow(2, i)) {
      n -= pow(2, i);
      out[7 - i] = 1;
    }
  }

  return out;
} //It converts a number into a binary array

function createRule(b){
  for (var i = 0; i <= 7; i++) {
    rule[i].r = b[i];
  }
} //It creates the rule variable based on an input binary array b

function Cell(x, y){
  this.x = x;
  this.y = y;
  this.s = side;

  this.state = "0";

  this.show = function(){
    push();
    translate(this.x, this.y);
    if (this.state == "1") {
      fill(0);
    }
    stroke(0, 0, 0, 50);
    rect(0, 0, this.s, this.s);
    pop();
  };
}

function computeRule(){

  ruleNumber = parseInt(inputRule.value());
  try {
    if (ruleNumber > 0 && ruleNumber < 256) {
      generation = 0;
      console.log("Rule " + ruleNumber);
      setup();
    }
  } catch (e) {

  }
}
