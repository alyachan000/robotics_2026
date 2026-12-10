// #### Foward (FF) ------------------
// Chunk || speed || timer
//   1   ||   40  ||  750
//   2   ||   40  ||  1400
//   3   ||   40  ||  1900
//-----------------------
// #### Backward (BB) ---------------
// Chunk || speed || timer
//   1   ||   40  ||  700 (old val 850)
//   2   ||   40  ||  1250
//   3   ||   40  ||  1800
//-----------------------
// #### SetFront (FF)
// speed || timer
//   25  ||  400 (+ 125 on can implementation pre-highway)
//-----------------------
// #### SetBack (BB)
// speed || timer
//   25  ||  490 (-50 on can implementation)
//-----------------------
// #### Highway (FF)
// speed || timer
//   25  ||  2400 (BB filler)
//-----------------------
// #### Highway (BB)
// speed || timer
//   25  ||  2400
//-----------------------

void Operation(){
  Mission_1();
  Mission_2();
  Mission_3();
  Mission_4();
}
void Mission_1(){
  FowardChunkAt40Speed(1);
  sfw(400,'R');
  FowardChunkAt40Speed(1.05,'R');
  sb(490);
  pickCanRehydrated(5);
  stabilizeArm();
  sb(490,'L');
  FowardChunkAt40Speed(1);
  sf(400,'R');
  FowardChunkAt40Speed(1,'L');
  FowardChunkAt40Speed(1,'L');
  FowardChunkAt40Speed(1);
  sfw(400,'R');
  placeCan1_J(5,'r','c');
  stabilizeArm();
  sb(490,'R');
  FowardChunkAt40Speed(1,'L');
  BackwardChunkAt40Speed(1,'R');
  FowardChunkAt40Speed(1,'R');
  // FowardChunkAt40Speed(1);
  // spinDegree(-180);
  BackwardChunkAt40Speed(2);
  sb(490 - 50,'L');
  placeCan1_J(10,'l','l');
  stabilizeArm();

  // STOP();


}
void Mission_2(){
  KeepArm();
  spinDegree(90);
  sb(490 - 75);
  FowardChunkAt40Speed(1,'L');
  sb(475 - 50);
  pickCanRehydrated(5);
  sb(475, 'R');
  BackwardChunkAt40Speed(1);
  sb(490 - 50, 'L');
  placeCan1_J(10, 'r', 'r');
  stabilizeArm();
  spinDegree(90);
  sb(490);
  FowardChunkAt40Speed(2, 'R');
  BackwardChunkAt40Speed(1);
  sb(490 - 25, 'L');
  placeCan1_J(15, 'l', 'c');
  stabilizeArm();

  // STOP();
}
void Mission_3(){
  KeepArm();
  spinDegree(90);
  sb(490);
  FowardChunkAt40Speed(2, 'R');
  FowardChunkAt40Speed(1,'R');
  sf(400,'L');
  // BackwardChunkAt40Speed(0.03);
  motorTimeDegree(-15, 300);
  pickCanRehydrated(0);
  stabilizeArm();
  // BackwardChunkAt40Speed(0.05);
  motorTimeDegree(-15,300);
  spinDegree(-90);
  FowardChunkAt40Speed(1);
  sfw(400,'R');
  placeCan1_J(5,'r','r');
  stabilizeArm();
  sb(490,'R');
  FowardChunkAt40Speed(1,'L');
  BackwardChunkAt40Speed(1.15,'L');
  BackwardChunkAt40Speed(2);
  sb(490 - 50, 'L');
  placeCan1_J(15,'l','l');
  stabilizeArm();

  // STOP();
}
void Mission_4(){
  KeepArm();
  lift(3.5);
  spinDegree(90);
  sb(490);
  FowardChunkAt40Speed(3);
  sfw(400, 'L');
  // spinDegree(-90);
  FowardChunkAt40Speed(2);
  sf(400,'R');
  BackwardChunkAt40Speed(1);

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