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
//   25  ||  425 (+ 25 on can implementation pre-highway)
//-----------------------
// #### SetBack (BB)
// speed || timer
//   25  ||  440 (-50 on can implementation)
//-----------------------
// #### Highway (FF)
// speed || timer
//   25  ||  2400 (4.5 estimated chunks)
//-----------------------
// #### Highway (BB)
// speed || timer
//   25  ||  2400 (4.2 estimated chunks)
//-----------------------
// #### Chopsticks (FF)
// speed || timer
//   20  ||  3100
//-----------------------


void Operation(){
  Mission_1();
  Mission_2();
  Mission_3();
  Mission_4();
}
void Mission_1(){  
  setAngleOffset();
  current_degree = 0;

  sb(440,'L');
  FowardChunkAt40Speed(0.9,'R');
  FowardChunkAt40Speed(1,'L');
  sb(440);
  FowardChunkAt40Speed(1,'R');
  sf(425);
  delay(300);
  sf(425,'L');
  delay(300);
  motorTimeDegree(15,200);
  pickCanRehydrated(0);
  stabilizeArm();
  motorTimeDegree(-15,200);
  spinDegree(-90);
  sb(440);
  FowardChunkAt40Speed(2.12,'R');
  delay(300);
  BackwardChunkAt40Speed(1.6);
  sb(440,'L');
  sb(440);
  FF(20,3100);
  delay(500);
  sf(400 + 55);
  delay(300);
  sf(400 + 65,'R');
  FowardChunkAt40Speed(3);
  delay(500);
  sfw(400,'R');
  lift(3);
  FowardChunkAt40Speed(2);
  placeCan2_J(5);

  KeepArm();

}
void Mission_2(){
  BackwardChunkAt40Speed(1.85);
  sb(440,'R');
  sb(440 - 25);
  FowardChunkAt40Speed(1,'L');
  pickCanRehydrated(5);
  stabilizeArm();
  spinDegree(90);
  FowardChunkAt40Speed(1,'R');
  FowardChunkAt40Speed(1,'R');
  BackwardChunkAt40Speed(1);
  sb(440 + 15,'L');
  placeCan1_J(10,'l','c');
  stabilizeArm();
  spinDegree(90);
  sb(440);
  FowardChunkAt40Speed(1,'R');
  FowardChunkAt40Speed(1,'L');
  BackwardChunkAt40Speed(1,'R');
  sb(440);
  FF(20,3100);
  sf(400,'L');
  FowardChunkAt40Speed(2.1,'R');
  FowardChunkAt40Speed(1.4);
  sf(400,'R');
  FowardChunkAt40Speed(1,'L');
  BackwardChunkAt40Speed(0.92,'R');
  FowardChunkAt40Speed(1,'L');
  lift(4);
  FowardChunkAt40Speed(2);
  sfw(400,'L');
  lift(4);
  FowardChunkAt40Speed(2);
  placeCan1_J(15,'r','c');

  KeepArm();

}
void Mission_3(){
  BackwardChunkAt40Speed(1.9);
  sb(440 + 25,'L');
  FowardChunkAt40Speed(2,'L');
  BackwardChunkAt40Speed(0.9,'L');
  FowardChunkAt40Speed(1);
  sf(400,'L');
  sb(440 - 25);
  FowardChunkAt40Speed(1,'L');
  sb(440);
  FowardChunkAt40Speed(2.2,'R');
  delay(500);
  BackwardChunkAt40Speed(1.5);
  delay(500);
  sb(440,'L');
  sb(440);
  FF(20,3100);
  sf(400,'R');
  FowardChunkAt40Speed(2,'L');
  FowardChunkAt40Speed(0.85,'R');
  // get checkpoint
  FowardChunkAt40Speed(1);
  BackwardChunkAt40Speed(1);
  //
  sb(440 + 25, 'R');
  BackwardChunkAt40Speed(1);
  delay(300);
  sb(440,'L');
  pickCanRehydrated(5);
  stabilizeArm();
  spinDegree(90);
  sb(440);
  FowardChunkAt40Speed(2,'R');
  FowardChunkAt40Speed(1,'R');
  FowardChunkAt40Speed(1,'R');
  BackwardChunkAt40Speed(1);
  sb(440 - 15,'L');
  placeCan1_J(10,'l','l');
  stabilizeArm();
  // template
  spinDegree(90);
  sb(440);
  FowardChunkAt40Speed(1,'R');
  FowardChunkAt40Speed(1,'L');
  BackwardChunkAt40Speed(1,'R');
  sb(440);
  FF(20,3100);
  sf(400,'L');
  FowardChunkAt40Speed(2.1,'R');
  FowardChunkAt40Speed(1.4);
  sf(400,'R');
  FowardChunkAt40Speed(1,'L');
  BackwardChunkAt40Speed(0.92,'R');
  FowardChunkAt40Speed(1,'L');
  lift(4);
  FowardChunkAt40Speed(2);
  sfw(400,'L');
  lift(4);
  FowardChunkAt40Speed(2);
  placeCan1_J(15,'r','r');
  //

  KeepArm();
}
void Mission_4(){
  BackwardChunkAt40Speed(1.9);
  sb(440 + 25,'L');
  FowardChunkAt40Speed(2);

  KeepArm();
  lift(0);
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