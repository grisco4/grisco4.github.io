function setup() {
  createCanvas(600, 600);
}
//mousex=300 mousey=300
function draw() {
  background(170,255,30);
  text("mouseX:"+mouseX,mouseX/7,mouseY-110)
  text("mouseY:"+mouseY,mouseX/7,mouseY-100)
  stroke(0);
  fill(200-mouseX/10);
//cara
ellipse(mouseX,mouseY,200,290);
  //ull dret
  fill(255-mouseY/10);
 ellipse(mouseX-40,mouseY-45,40,20+mouseY/10);
  fill(mouseX,mouseY,mouseX);
  circle(mouseX-35,mouseY-40,10)
  //ull esquerre
  fill(255-mouseX/10);
 ellipse(mouseX+40,mouseY-45,40,20+mouseY/10);
  fill(mouseX,mouseY,mouseY);
  circle(mouseX+35,mouseY-40,10)
  //nas
  line(mouseX,mouseY-46,mouseX-10,mouseY+40);
  line(mouseX-10,mouseY+40,mouseX+10,mouseY+35);
  //boca
  fill(255,100-mouseX,10);
ellipse(mouseX,mouseY+90,150,mouseY-150);
  //poma
  fill(0,200-mouseY/5,0);
  circle(300,500,100);
  stroke(130,110,12);
  line(300,450,350,400);
  fill(130,220,140);
  ellipse(360,415,50,20);
  
}
