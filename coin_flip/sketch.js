


function setup() {
  createCanvas(400, 400);
  noLoop();
  
}

function draw() {
  background(220);
  mouseClicked();
  }
  
  
  
  
  


function mouseClicked() {
  let n = int (random(1, 100));
  console.log(n);
    if (n > 50){
      heads();
    }
  else{
    tails();
  }
  
  function heads () {
    background(220);
    fill(0);
    ellipse(width/2, height/2, 100, 100);
    text('you win', 100, 200);
  }
  
  function tails(){
    background(220);
    fill(255);
    ellipse(width/2, height/2, 100, 100);
    text('you lose', 100, 200);
    
  }


  



}