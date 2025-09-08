function Obstacle(x, y, w, h){
  this.x = x; //X position
  this.y = y; //Y position
  this.w = w; //Width
  this.h = h; //Height

  //Display function of the obstacle
  this.display = function(){
    stroke(0);
    fill(175);
    rectMode(CORNER);
    rect(this.x,this.y,this.w,this.h);
  };

  this.contains = function(v){  //True if the rectangle contains the vector
    if ((v.x >= this.x && v.x <= this.x + this.w) && (v.y >= this.y && v.y <= this.y + this.h)) {
      return true;
    } else {
      return false;
    }
  };
}
