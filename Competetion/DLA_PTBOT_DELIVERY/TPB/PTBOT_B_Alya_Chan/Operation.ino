// #### Foward (FF) ------------------
// Chunk || speed || timer
//   1   ||   40  ||  800
//   2   ||   40  ||  1400
//   3   ||   40  ||  1900
//-----------------------
// #### Backward (BB) ---------------
// Chunk || speed || timer
//   1   ||   40  ||  750 (old val 850)
//   2   ||   40  ||  1250
//   3   ||   40  ||  1800
//-----------------------
// #### SetFront (FF)
// speed || timer
//   25  ||  400 (+ 125 on can implementation pre-highway)
//-----------------------
// #### SetBack (BB)
// speed || timer
//   25  ||  490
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
  Movements.FowardChunkAt40Speed(1);
  Movements.SetFront(375,'L');
  Movements.FowardChunkAt40Speed(1,'L');
  Movements.BackwardChunkAt40Speed(0.7,'R');
  Movements.BackwardChunkAt40Speed(1);
  Movements.SetBack(490 - 90,'R');
  Movements.FowardChunkAt40Speed(1);
  pickCanRehydrated(5);
  stabilizeArm();
  Movements.BackwardChunkAt40Speed(1);
  Movements.SetBack(450,'L');
  Movements.FowardChunkAt40Speed(1,'L');
  Movements.FowardChunkAt40Speed(1,'R');
  Movements.SetFront(400,'L');
  placeCan1_J(5,'l','c');
  Movements.BackwardChunkAt40Speed(0.8,'R');
  Movements.FowardChunkAt40Speed(1,'L');
  Movements.FowardChunkAt40Speed(1,'L');
  Movements.SetFront(375,'R');
  // placeCan1_J(10, 'r', 'c');
  placeCan1Offset_J(10, 'r', 'c', -75);

  // STOP();

}
void Mission_2(){
  spinDegree(90);
  Movements.SetBack(490);
  pickCanRehydrated(5);
  stabilizeArm();
  Movements.SetBack(490 - 75, 'L');
  placeCan1_J(10,'l','l');
  stabilizeArm(); // experiment
  Movements.BackwardChunkAt40Speed(0.8,'R');
  Movements.BackwardChunkAt40Speed(2,'R');
  Movements.SetBack(490);
  Movements.FowardChunkAt40Speed(1,'L');
  Movements.SetBack(490);
  placeCan1_J(15,'r','c');
  stabilizeArm();

  // STOP();


}
void Mission_3(){
  Movements.SetBack(490,'L');
  Movements.FowardChunkAt40Speed(1);
  Movements.SetFront(400,'R');
  Movements.FowardChunkAt40Speed(2.8);
  // Movements.SetFrontWall(400);
  Movements.SetFrontWall(400,'R');
  Movements.FowardChunkAt40Speed(2.05);
  pickCanRehydrated(0);
  stabilizeArm();
  Movements.BackwardChunkAt40Speed(1.75,'R');
  Movements.FowardChunkAt40Speed(1.8,'R');
  Movements.FowardChunkAt40Speed(1,'R');
  Movements.SetFront(400,'L');
  placeCan1_J(5,'l','l');
  stabilizeArm();
  Movements.BackwardChunkAt40Speed(0.8,'R');
  Movements.BackwardChunkAt40Speed(1);
  Movements.SetBack(490,'R');
  Movements.SetBack(490 - 50);
  Movements.FowardChunkAt40Speed(1,'L');
  Movements.SetBack(490);
  placeCan1_J(15,'r','r');
  stabilizeArm();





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