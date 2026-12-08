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
  Movements.FowardChunkAt40Speed(1,'L');
  Movements.SetBack(490);
  Movements.FowardChunkAt40Speed(2,'R');
  Movements.BackwardChunkAt40Speed(0.95);
  // Movements.SetFrontWall(400,'L');
  Movements.SetBack(490 - 75, 'L');
  pickCanRehydrated(5);
  stabilizeArm();
  spinDegree(90);
  Movements.SetBack(490);
  Movements.FowardChunkAt40Speed(3);
  Movements.SetFrontWall(400,'L');
  Movements.FowardChunkAt40Speed(1,'L');
  Movements.SetBack(490);
  placeCan1_J(15,'l','l');
  stabilizeArm();
  Movements.SetBack(490,'L');
  Movements.FowardChunkAt40Speed(1,'R');
  Movements.FowardChunkAt40Speed(1,'L');
  Movements.FowardChunkAt40Speed(1,'R');
  Movements.SetFront(400,'L');
  placeCan1_J(5,'r','c');

  // STOP();

}
void Mission_2(){
  spinDegree(-90);
  Movements.FowardChunkAt40Speed(1);
  Movements.SetFront(400,'R');
  pickCanRehydrated(0, SWITCH_LR);
  stabilizeArm();
  Movements.SetBack(490,'R');
  Movements.FowardChunkAt40Speed(1,'L');
  Movements.BackwardChunkAt40Speed(1,'L');
  Movements.FowardChunkAt40Speed(1);
  Movements.SetFrontWall(400,'L');
  Movements.FowardChunkAt40Speed(1,'L');
  Movements.SetBack(490);
  placeCan1_J(15,'r','r');
  stabilizeArm();
  Movements.SetBack(490,'L');
  Movements.FowardChunkAt40Speed(1);
  Movements.SetFront(400,'R');
  Movements.FowardChunkAt40Speed(2,'L');
  Movements.FowardChunkAt40Speed(1,'R');
  Movements.SetBack(475 - 50);
  placeCan1_J(10,'r','c');
  stabilizeArm();

  // STOP();
}
void Mission_3(){
  Movements.SetBack(475,'R');
  Movements.FowardChunkAt40Speed(0.95,'R');
  Movements.FowardChunkAt40Speed(1.95);
  Movements.SetFrontWall(400,'L');
  Movements.FowardChunkAt40Speed(2);
  Movements.SetFront(400,'L');
  pickCanRehydrated(5);
  stabilizeArm();
  Movements.SetBack(490,'L');
  Movements.FowardChunkAt40Speed(2);
  Movements.SetFront(400,'R');
  Movements.FowardChunkAt40Speed(1,'L');
  Movements.FowardChunkAt40Speed(1,'R');
  Movements.SetFront(400,'L');
  placeCan1_J(5,'r','r');
  stabilizeArm();
  spinDegree(90);
  Movements.SetFront(400,'L');
  Movements.BackwardChunkAt40Speed(1,'R');
  Movements.FowardChunkAt40Speed(1,'L');
  Movements.FowardChunkAt40Speed(1,'R');
  Movements.SetBack(475);
  placeCan1_J(10,'l','l');
  Movements.SetBack(475,'L');
  KeepArm();
  Movements.FowardChunkAt40Speed(1,'R');
  Movements.FowardChunkAt40Speed(1);




}
void Mission_4(){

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