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

  FowardChunkAt40Speed(0.95,'L');
  sb(440 - 25);
  FowardChunkAt40Speed(1,'L');
  sb(440);
  pickCanRehydrated(5);
  stabilizeArm();
  sb(440,'R');
  FowardChunkAt40Speed(1,'R');
  FowardChunkAt40Speed(1,'R');
  FowardChunkAt40Speed(1,'R');
  BackwardChunkAt40Speed(1);
  sb(440,'L');
  placeCan1_J(10,'r','c');
  stabilizeArm();
  sb(440,'R');
  FowardChunkAt40Speed(1,'L');
  BackwardChunkAt40Speed(1,'R');
  BackwardChunkAt40Speed(1);
  sb(440 + 25,'R');
  sb(440);
  FF(20,3100);
  sf(400,'L');
  FowardChunkAt40Speed(2,'R');
  FowardChunkAt40Speed(1);
  sf(400,'R');
  FowardChunkAt40Speed(1,'L');
  BackwardChunkAt40Speed(0.9,'R');
  FowardChunkAt40Speed(0.9,'L');
  sb(440);
  FowardChunkAt40Speed(2);
  sfw(400,'L');
  FowardChunkAt40Speed(2);
  placeCan1_J(15,'l','l');

  SetArm();
}
void Mission_2(){
  BackwardChunkAt40Speed(2);
  sb(440,'R');
  BackwardChunkAt40Speed(1.95,'R');
  BackwardChunkAt40Speed(0.9,'L');
  FowardChunkAt40Speed(1,'L');
  // FowardChunkAt40Speed(1,'L');
  // sb(440);
  //get checkpoint
  FowardChunkAt40Speed(2);
  BackwardChunkAt40Speed(1,'L');
  //
  sb(440);
  FowardChunkAt40Speed(2,'R');
  BackwardChunkAt40Speed(1);
  sb(440 + 25,'L');
  sb(440);
  FF(20,3100);
  sf(400,'R');
  FowardChunkAt40Speed(1,'L');
  FowardChunkAt40Speed(1,'R');
  sf(400,'L');
  pickCanRehydrated(5);
  stabilizeArm();
  spinDegree(90);
  sf(400);
  BackwardChunkAt40Speed(1);
  sb(440,'L');
  placeCan1_J(10,'r','r');
  stabilizeArm();
  sb(440,'R');
  FowardChunkAt40Speed(1,'R');
  FowardChunkAt40Speed(1);
  sf(400 - 25,'R');
  BackwardChunkAt40Speed(1,'L');
  placeCan1_J(5,'l','c');

  KeepArm();



}
void Mission_3(){
  spinDegree(90);
  BackwardChunkAt40Speed(1);
  sb(440,'L');
  FowardChunkAt40Speed(2);
  pickCanRehydrated(0);
  motorTimeDegree(15,300);
  stabilizeArm();
  motorTimeDegree(-15,300);
  BackwardChunkAt40Speed(2,'R');
  sb(440);
  FowardChunkAt40Speed(1,'L');
  placeCan1_J(5,'l','l');
  stabilizeArm();
  spinDegree(-90);
  BackwardChunkAt40Speed(2);
  sb(440 + 25, 'R');
  sb(440);
  FF(20,3100);
  sf(400,'L');
  FowardChunkAt40Speed(2,'R');
  FowardChunkAt40Speed(1);
  sf(400,'R');
  FowardChunkAt40Speed(1,'L');
  BackwardChunkAt40Speed(0.9,'R');
  FowardChunkAt40Speed(0.9,'L');
  sb(440);
  FowardChunkAt40Speed(2);
  sfw(400,'L');
  FowardChunkAt40Speed(2);
  placeCan1_J(15,'r','r');

  KeepArm();
}
void Mission_4(){
  BackwardChunkAt40Speed(2);
  sb(440,'R');
  BackwardChunkAt40Speed(1.95,'R');
  BackwardChunkAt40Speed(0.9,'L');
  FowardChunkAt40Speed(1,'L');
  FowardChunkAt40Speed(1,'L');
  sb(440);
  FowardChunkAt40Speed(2,'R');
  BackwardChunkAt40Speed(1);
  sb(440 + 25,'L');
  sb(440);
  FF(20,3100);
  sf(400,'R');
  FowardChunkAt40Speed(2,'L');
  FowardChunkAt40Speed(1.9,'R');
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