/*
* Title: Project 1 Form Generator
* Author: Aziz Ayyash
* Date: Feb 10, 2026
* Simple Description: Interactive waddle dee and waddle doo with the users mouse depending on where it is on the x-axis
* Instructions: move the mouse to the left and the right to change waddle doo into waddle dee and move the mouse freely to move the moon around
* move the mouse to the left or right to change the size of the trees nose
*/


function setup() {
  createCanvas(600, 600);
}

function draw() {
  background(0, 27, 77);
  
  let mappedSizeX = map(mouseX, 0, width, 0, 300, true);
  let mappedSizeY = map(mouseY, 0, width, 300, 500, true);
  
  moon(mappedSizeX);
  landscape();
  
  nose(mappedSizeX);
  
  if (mouseX < 300) {
    waddleDoo()
  } else {
    waddleDee();
  }
}

function landscape() {
  strokeWeight(0);
  
  //stars
  fill(247, 252, 93) //yellow
  ellipse(120, 100, 15, 15);
  ellipse(220, 90, 15, 15);
  ellipse(520, 120, 15, 15);
  ellipse(20, 200, 15, 15);
  ellipse(500, 200, 15, 15);
  
  
  
  
  //tree base
  fill(107, 71, 0); // brown
  rect(260, 160, 85, 200);
  
  //tree leaves
  fill(0, 89, 15); // darker green
  ellipse(300, 100, 150, 150);
  ellipse(230, 115, 150, 150);
  ellipse(370, 115, 150, 150);
  
  //eyes and mouth
  fill(0); // black
  ellipse(280, 200, 35, 30);
  fill(0);
  ellipse(320, 200, 35, 30);
  fill(0);
  ellipse(300, 260, 35, 30);
  
  
  
  //grass plain
  strokeWeight(0);
  fill(15, 145, 10);
  ellipse( 300, 500, 800, 300);
  
}

function waddleDee() {
  //feet maps
  strokeWeight(0);
  //orange/yellow feet
  fill(255, 217, 0);
  //feet maps for scaling with mouse movement for each individual piece instead of a global variable
  let feetR = map(mouseX, 300, 600, 300, 400, true);
  let feetL = map (mouseX, 300, 600, 300, 200, true)
  let feetW = map(mouseX, 300, 600, 100, 175, true);
  let feetY = map(mouseX, 300, 600, 375, 430, true);
  //feet ellipse
  ellipse(feetL, feetY, feetW, 100);
  ellipse(feetR, feetY, feetW, 100);
  
  
  //body
  strokeWeight(0);
  let bodyW = map(mouseX, 300, 600, 100, 300, true);
  fill(232, 143, 0); //orange
  circle(300, 300, bodyW);
  fill(255, 214, 89); //beige
  //beige inner face
  circle(300, 300, bodyW - 40);
  
  
  //eyes
  strokeWeight(5);
  fill(77, 43, 0);
  let eyeR = map(mouseX, 300, 600, 300, 350, true);
  let eyeL = map(mouseX, 300, 600, 300, 250, true);
  
  ellipse(eyeL, 240, 50, 90);
  ellipse(eyeR, 240, 50, 90);
  //pupils
  strokeWeight(0);
  fill(0)
  let pupilRight = map(mouseX, 300, 600,300, 350, true);
  let pupilLeft = map(mouseX, 300, 600,300, 250, true);
  
  ellipse(pupilLeft, 225, 40, 60);
  ellipse(pupilRight, 225, 40, 60);
  
  //white shine
  strokeWeight(0);
  fill(255);
  let shineRight = map(mouseX, 300, 600, 300, 350, true);
  let shineLeft = map(mouseX, 300, 600, 300, 250, true);
  //white shine of eyes
  ellipse(shineLeft, 215, 20, 30);
  ellipse(shineRight, 215, 20, 30);
  
  //arms
  strokeWeight(0);
  fill(232, 143, 0);
  let leftArm = map(mouseX, 300, 600, 300, 150, true);
  let rightArm = map(mouseX, 300, 600, 300, 450, true);
  let armsX = map(mouseX, 300, 600, 0, 150, true,);
  
  circle(leftArm - 55, 350, armsX);
  circle(rightArm + 55, 280, armsX);
  
  //blush
  fill(255, 128, 0)
  let blushRight = map(mouseX, 300, 600, 300, 200, true);
  let blushLeft = map( mouseX, 300, 600, 300, 400, true);
  
  ellipse(blushRight, 310, 60, 40);
  ellipse(blushLeft, 310, 60, 40);
  
  
}

function waddleDoo() {
  //feet
  strokeWeight(0);
  //orange/yellow feet
  fill(255, 217, 0);
  //feet maps for scaling with mouse movement for each individual piece instead of a global variable
  let leftFootX = map(mouseX, 0, 300, 170, 300, true);
  let leftFootY = map(mouseX, 0, 300, 220, 50, true);
  let rightFootX  = map(mouseX, 0, 300, 420, 300, true);
  let rightFootY = map(mouseX, 0, 300, 220, 50, true);
  
  ellipse(leftFootX, 420, leftFootY - 50, 100);
  ellipse(rightFootX, 420, rightFootY - 50, 100);
  
  //body
  strokeWeight(0);
  let bodyX = map(mouseX, 0, 600, 300, 50, true);
  fill(232, 143, 0); //orange
  circle(300, 300, bodyX);
  fill(240); //beige
  //beige inner face
  circle(300, 300, bodyX - 40);
  
  //eye
  let waddleEye = map(mouseX,300,600,300,300,true);
  strokeWeight(5);
  fill(0)
  ellipse(waddleEye, 250, 150, 150);
  //purple eye
  strokeWeight(5);
  fill(90, 0, 173);
  ellipse(waddleEye, 240, 80, 80);
  //white shine
  strokeWeight(0);
  fill(255);
  ellipse(waddleEye, 220, 40, 40);
  
  //arms
  strokeWeight(0);
  fill(232, 143, 0);
  let leftArmX = map(mouseX,0,300,100,150,true);
  let rightArmX = map(mouseX,0,300,100,150,true);
  let leftArmY = map(mouseX,0,300,150,300,true);
  let rightArmY = map(mouseX,0,300,450,300,true);
  
  ellipse(leftArmY - 30, 300, leftArmX, 150);
  ellipse(rightArmY + 30, 300, rightArmX, 150);
  
  
  
  
  
  
  
  
}

function moon(sizeX){
  strokeWeight(0);
  fill(255, 247, 94);
  circle(mouseX, mouseY, sizeX);
  //fill(214, 203, 0);
  //circle(mouseX, mouseY, 10 + sizeX);
}

function nose(sizeX) {
  strokeWeight(5);//strokeweight on the nose
  fill(107, 71, 0);
  rect(300, 220, sizeX, 10);
}