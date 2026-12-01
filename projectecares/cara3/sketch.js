// farem una cara utilitzant sinus i cosinus per fer moviments o canvis repetitius
//crearem unes variables: "canvipetit"; que canviara, per exemple, de -8 a 8, "canvimitja"; que canviara, per exempl de -15 a 15, "canvigran"; que canviara, per exemple, de -50 a 50, "cnavillegant"; que canviarà, per exemple, de -127 a 127.
function setup() {
  createCanvas(600, 600);
}

function draw() {
   let canvipetit=sin (frameCount*0.05)*8;
   let canvimitja=sin (frameCount*0.05)*15;
   let canvigran=sin (frameCount*0.05)*50;
   let canvillegant=sin (frameCount*0.05)*127;
  print(canvipetit);
  print(canvimitja);
  //fons
  background(220,240+canvigran/10,250);
   //foco
  fill(canvipetit,190+canvillegant,130)
  triangle(600,600,300,340,400,130)
  stroke(0+canvillegant,0+canvigran,0+canvipetit*10);
  //cara
  fill(250-canvimitja,220+canvipetit,180);
  rect(200,100,200,240);
  //ull dret
  fill(255);
  rect(210,180,60,30);
  fill(50+canvipetit,50+canvillegant,50-canvigran);
  circle(240+canvimitja,195,30);
  noStroke();
  fill(250-canvimitja,220+canvipetit,180);
  triangle(210,179,271,179,271,190);
  stroke(0);
  line(205,179,280,190);
  line(280,190,280,170);
  //ull esquerre
  stroke(0);
  fill(255);
  rect(330,180,60,30);
  fill(50-canvipetit,50+canvillegant,50-canvigran);
  circle(360+canvimitja,195,30);
  noStroke();
  fill(250-canvimitja,220+canvipetit,180)
  triangle(329,179,329,190,395,179);
  stroke(0);
  line(320,190,395,179);
  line(320,190,320,170);
  //nas
  rect(285,200,30,70);
  rect(270,235,60,35);
  noStroke();
   fill(255-canvimitja,225,185+canvipetit);
  square(283,235,35,0);
  //boca
  stroke(0);
  line(240,300,360,290);
  //ombres
  noStroke();
  
  
}
