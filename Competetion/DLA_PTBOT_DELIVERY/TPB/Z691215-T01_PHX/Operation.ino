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

  sb(440);
  FF(20,3100);
  sf(400,'R');
  FowardChunkAt40Speed(2,'R');
  pickCanRehydrated(5);
  stabilizeArm();
  spinDegree(90);
  FowardChunkAt40Speed(1,'L');
  placeCan1_J(15,'r','r');
  BackwardChunkAt40Speed(1,'L');
  sf(400);
  BackwardChunkAt40Speed(1);
  sb(440,'L');
  placeCan1_J(10,'l','l');

  KeepArm();
}
void Mission_2(){
  sb(440,'R');
  FowardChunkAt40Speed(1,'R');
  FowardChunkAt40Speed(1,'L');
  FowardChunkAt40Speed(1.05,'R');
  // BackwardChunkAt40Speed(2);
  // get checkpoint
  BackwardChunkAt40Speed(1,'L');
  FowardChunkAt40Speed(1);
  BackwardChunkAt40Speed(1);
  sb(440,'R');
  BackwardChunkAt40Speed(1);
  //
  sb(440,'L');
  pickCanRehydrated(5);
  stabilizeArm();
  spinDegree(90);
  sb(440);
  FowardChunkAt40Speed(2,'R');
  FowardChunkAt40Speed(1,'R');
  FowardChunkAt40Speed(1,'R');
  sf(440,'L');
  placeCan1_J(5,'l','l');
  stabilizeArm();
  spinDegree(90);
  BackwardChunkAt40Speed(1);
  sb(440,'L');
  placeCan1_J(10,'r','r');

  KeepArm();

  // sb(440,'R');
  // FowardChunkAt40Speed(1,'R');
  // FowardChunkAt40Speed(1,'L');
  // FowardChunkAt40Speed(2);
  // delay(300);
  // sfw(400,'R');
  // FowardChunkAt40Speed(1);
  // motorTimeDegree(15,300);
  // pickCanRehydrated(0);
  // stabilizeArm();
  // motorTimeDegree(-15,300);
  // BackwardChunkAt40Speed(1);
  // sb(440,'R');
  // FowardChunkAt40Speed(2,'L');
  // placeCan1_J(15,'l','l');
  // stabilizeArm();
  // BackwardChunkAt40Speed(1,'L');
  // sf(400);
  // BackwardChunkAt40Speed(1);
  // sb(440,'L');
  // placeCan1_J(5,'r','r');

  // KeepArm();


}
void Mission_3(){
  sb(440,'R');
  FowardChunkAt40Speed(1,'R');
  FowardChunkAt40Speed(1,'L');
  FowardChunkAt40Speed(2);
  delay(300);
  sfw(400,'R');
  FowardChunkAt40Speed(1);
  motorTimeDegree(15,550);
  pickCanRehydrated(0);
  stabilizeArm();
  motorTimeDegree(-15,550);
  BackwardChunkAt40Speed(1);
  sb(440,'R');
  FowardChunkAt40Speed(2,'L');
  placeCan1_J(15,'l','l');
  stabilizeArm();
  BackwardChunkAt40Speed(1,'L');
  // sf(400);
  // BackwardChunkAt40Speed(1);
  // sb(440,'L');
  sf(400,'L');
  placeCan1_J(5,'r','r');

  KeepArm();


}
void Mission_4(){
  BackwardChunkAt40Speed(1,'R');
  BackwardChunkAt40Speed(1,'R');
  sb(440);
  FF(20,3100);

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