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


void Experiment(){
  Lab_01();
  Lab_02();
  Lab_03();
  Lab_04();
}
void Lab_01(){
  spinDegree(-90);
  Movements.BackwardChunkAt40Speed(1);
  Movements.SetBack(490 - 50, 'L');
  // pickCanRehydrated(0, NO_SWITCH_LR);
  pickCanRehydratedOffSet(0, NO_SWITCH_LR, 25);
  stabilizeArm();
  spinDegree(90);
  Movements.SetBack(490);
  Movements.FowardChunkAt40Speed(2.8);
  Movements.SetFrontWall(400,'L');
  placeCan1_J(15, 'l','c');
  spinDegree(-90);
  Movements.FowardChunkAt40Speed(1,'L');
  Movements.FowardChunkAt40Speed(1,'R');
  Movements.BackwardChunkAt40Speed(1);
  Movements.SetBack(490 - 75,'L');
  placeCan1_J(5, 'r', 'c');

  // STOP();


}
void Lab_02(){
  spinDegree(90);
  Movements.FowardChunkAt40Speed(1);
  Movements.SetFront(425,'L');
  pickCanRehydrated(5);
  stabilizeArm();
  spinDegree(90);
  Movements.BackwardChunkAt40Speed(1);
  Movements.SetBack(490 - 50, 'L');
  placeCan1_J(5, 'r', 'r');
  Movements.SetBack(490, 'R');

  Movements.FowardChunkAt40Speed(1,'L');
  Movements.BackwardChunkAt40Speed(1,'L');
  Movements.BackwardChunkAt40Speed(0.8,'L');
  Movements.BackwardChunkAt40Speed(2);
  Movements.SetBack(490 - 25, 'L');
  placeCan1_J(10,'l','c');

  // STOP();
}
void Lab_03(){
  spinDegree(90);
  Movements.FowardChunkAt40Speed(0.8, 'L');
  Movements.SetBack(490);
  pickCanRehydrated(5);
  stabilizeArm();
  spinDegree(90);
  Movements.BackwardChunkAt40Speed(1);
  Movements.SetBack(490 - 50, 'L');
  placeCan1_J(10, 'l', 'l');
  spinDegree(90);
  Movements.FowardChunkAt40Speed(2,'L');
  Movements.BackwardChunkAt40Speed(2);
  Movements.SetBack(490 - 25, 'R');
  placeCan1_J(15, 'r', 'r');



  
}
void Lab_04(){

}