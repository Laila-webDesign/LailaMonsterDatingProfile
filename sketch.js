function setup() {
  //width, height
 let canvas= createCanvas(400, 400);
  canvas.parent ("mysketch");
}

function draw() {
  background(154, 237, 204);
  
  //attena left
  strokeWeight(3);
  stroke (189, 10, 209);
  //left top
  line (133,64,150,56);
  //left left 
  line (133,64,153,100);
  //left right
  line (150,56,174,100);
  
  
  //attena right
  strokeWeight (3);
  stroke (189, 10, 209);
  //inside color
  //right top
  line (250,56,266,64);
  //right left
  line (250,56,230,95);
  //right right
  line (266,64,250,95);
  
  //left attena circle
  strokeWeight(0);
  fill (237, 104, 157);
  ellipse (132,42,30,30);
  
  //right attena circe
  strokeWeight(0);
  fill (237, 104, 157);
  ellipse (269,40,30,30);
  

  //body
  //x-position, y-position, width, height
  strokeWeight(0);
  fill (255, 212, 233);
  rect (100,90,200,200,15);
  
  //feet
  strokeWeight(6);
  // point 1 x co-oordinate, point 1 y coordinate, point 2 x coordinate, point 2 y coordinate
  
  stroke (189, 10, 209);
  //foot line left 3
  line (150,292,170,325);
  //foot line left 2
  line (150,292,150,325);
  // foot line left 1
  line (150,292,130,325);
 
  
  stroke (189, 10, 209);
  //foot line right 1
  line (250,292,230,325);
  //foot line right 2
  line (250,292,250,325);
  // foot line right 3
  line (250,292,270,325);
  
  
  
  strokeWeight (2);
  stroke (0,0,0);
  //smile
  arc (200,225,60,35, 0, PI / 1.0);
  
  
  strokeWeight (3);
  stroke (0,0,0);
  //left eye curve
  arc (160,185,40,35, -PI, 0);
  
  strokeWeight (3);
  stroke (0,0,0);
  //right eye curve
  arc (240,185,40,35, -PI,0);
  
  
  //right eyelash bottom
  line (260,180,275,174);
  stroke (0,0,0);
  
  //right eyelash top
  line (257,174,271,167);
  stroke (0,0,0);
  
  //left eyelash bottom
  line (140,180,127,174);
  stroke (0,0,0);
  
  //left eyelash top
  line (142,174,130,167);
  stroke (0,0,0);
  

  //triangle 1 bow "top one" point 1 middle,2 top,3 bottom
  strokeWeight (2);
  fill (45, 62, 250);
  triangle (280,113,310,95,315,115);
  
  //triangle 2 bow "bottom one"point 1 middle, point 2 top, point 3 bottom
  strokeWeight (2);
  fill (45, 62, 250);
  triangle (280,113,245,116,254,136);
  
  
  //bow circle
  //x-position, y-position, width, height
  strokeWeight(2);
  fill (45, 62, 250);
  ellipse (280,113,15,15);
  

  
}