/*
* Title: Dots Homework 5
* Author: Aziz Ayyash
* Date:  Feb 2026
* Simple Description: Code that generates a lot of dots on screen
* Instructions: click the left mouse button to make the dots reappear randomly
*/

function setup() {
  createCanvas(600, 600);
  noLoop();
}

function draw() {
  background(0);

  //let w = (20,40);
  let n = 1000;

  for (let i = 0; i < n; i++) {
    let h = random(0, 60);

    let x = random(-100, 700);
    let y = random(-100, 700);

    fill(random(0, 255), 150, 255);
    stroke(255);
    strokeWeight(2);
    ellipse(x, y, h);
  }
}

function mouseClicked() {
  redraw();
}
