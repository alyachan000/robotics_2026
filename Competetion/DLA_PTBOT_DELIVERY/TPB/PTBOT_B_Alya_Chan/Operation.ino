// #### Foward (FF) ------------------
// Chunk || speed || timer
//   1   ||   40  ||  750
//   2   ||   40  ||  1250
//   3   ||   40  ||  1750
//-----------------------
// #### Backward (BB) ---------------
// Chunk || speed || timer
//   1   ||   40  ||  700 (old val 850)
//   2   ||   40  ||  1200
//   3   ||   40  ||  1700
//-----------------------
// #### SetFront (FF)
// speed || timer
//   25  ||  425 (+ 125 on can implementation pre-highway)
//-----------------------
// #### SetBack (BB)
// speed || timer
//   25  ||  440 (-50 on can implementation)
//-----------------------
// #### Highway (FF)
// speed || timer
//   25  ||  2350 (BB filler)
//-----------------------
// #### Highway (BB)
// speed || timer
//   25  ||  2300
//-----------------------

void Operation(){
  Mission_1();
  Mission_2();
  Mission_3();
  Mission_4();
}
void Mission_1(){
  // setAngleOffset();
  // current_angle = 0;

  FowardChunkAt40Speed(1);
  sf(400,'L');
  FowardChunkAt40Speed(1);
  sf(400);
  sf(400,'L');
  motorTimeDegree(15,250);
  pickCanRehydrated(0);
  stabilizeArm();
  motorTimeDegree(-15,250);
  BackwardChunkAt40Speed(1,'R');
  BackwardChunkAt40Speed(1);
  sb(440,'R');
  sb(440);
  FowardChunkAt40Speed(1,'L');
  sb(440);
  placeCan1_J(10,'r','c');
  stabilizeArm();
  sb(440,'L');
  FowardChunkAt40Speed(1);
  sf(400,'R');
  FowardChunkAt40Speed(2,'L');
  BackwardChunkAt40Speed(4.2);
  sb(440,'L');
  placeCan1_J(5,'l','c');

  KeepArm();
  // STOP();
}
void Mission_2(){
  spinDegree(90);
  sb(440);
  FowardChunkAt40Speed(4.35);
  FowardChunkAt40Speed(1,'R');
  sb(440);
  pickCanRehydrated(5);
  stabilizeArm();
  sb(440,'R');
  FowardChunkAt40Speed(1);
  FowardChunkAt40Speed(4.2);
  delay(300);
  sf(475,'R');
  placeCan1_J(5,'l','l');
  stabilizeArm();
  spinDegree(90);
  sb(440);
  FowardChunkAt40Speed(4.3,'R');
  BackwardChunkAt40Speed(2);
  sb(440,'R');
  sb(440);
  FowardChunkAt40Speed(1,'L');
  placeCan1_J(10,'r','r');

  KeepArm();
}
void Mission_3(){
  sb(440,'R');
  FowardChunkAt40Speed(1);
  sf(400,'L');
  pickCanRehydrated(5);
  stabilizeArm();
  sb(440,'R');
  BackwardChunkAt40Speed(2);
  lift(4);
  sb(440,'R');
  BackwardChunkAt40Speed(3);
  sb(440,'L');
  placeCan2_J(15);

  KeepArm();

}
void Mission_4(){
  motorTimeDegree(15,200);
  spinDegree(90);
  sb(440);
  FowardChunkAt40Speed(2,'R');
  FowardChunkAt40Speed(1,'R');
  BackwardChunkAt40Speed(1);
  sb(440,'L');
  FowardChunkAt40Speed(1);
}
/* -- Archives
  BB(40,700);
  // SetBack(25,515,'L');
  spinDegree(90);
  BB(40,0);
  SetBack(25,515,'R');
  FF(40,800);


  BB(40,850);
  SetBack(25,515,'L');
  FF(40,1400);
  spinDegree(90);
  BB(40,1250);
  SetBack(25,515,'L');

  // BB(40, 2400);
  // spinDegree(90);
  // FF(40,800);
  // spinDegree(90);
  // FF(40,800);
  // spinDegree(90);
  // BB(40,700);
  // SetBack(25,485, 'L');
  // pickCanRehydrated(0,NO_SWITCH_LR);
  // SetBack(25,475, 'R');
  // FF(40,800);
  // SetFront(25,400,' L');
  // placeCan1_J(5,SonarDis, 'l', 'c');

  // BB(40,700);
  // SetBack(25,485);
  // spinDegree(-90);
  // BB(40,700);
  // spinDegree(-90);
  // BB(40,1250);
  // SetBack(25,515,'L');
  // placeCan1_J(10, SonarDis, 'r', 'c');
  // STOP();

  // FF(15,200);
  // spinDegree(90);
  // FF(40,1400);
  // spinDegree(-90);
  // BB(40,1250);
  // SetBack(25,435,'R');
  // FF(40,800);
  // pickCanRehydrated(5,NO_SWITCH_LR);
  // STOP();
  // BB(40,700);
  // // SetBack(25,515,'L');
  // spinDegree(-90);
  // FF(40,800);
  // spinDegree(-90);
  // FF(40,800);
  // spinDegree(90);
  // SetFront(25,515,'L');
  // placeCan1_J(10,SonarDis, 'r', 'r');
  // BB(40,700);
  // spinDegree(-90);
  // BB(40,700);
  // spinDegree(-90);
  // BB(40,1250);
  // SetBack(25,565,'L');
  // placeCan1_J(10,SonarDis,'l', 'l');
*/