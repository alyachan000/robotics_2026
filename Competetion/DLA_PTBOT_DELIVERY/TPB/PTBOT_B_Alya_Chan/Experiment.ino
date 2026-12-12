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
//   25  ||  2400 (4.5 estimated chunks)
//-----------------------
// #### Highway (BB)
// speed || timer
//   25  ||  2400 (4.2 estimated cgunks)
//-----------------------


void Experiment(){
  // Lab_01();
  Lab_02();
  Lab_03();
  Lab_04();
}
void Lab_01(){
  // sf(425,'L');
  // STOP();
  // spinDegree(-90);
  // sb(415, 'R');
  // STOP();
  // pickCanRehydrated(0);
  // testFF(40, 1200, 200);
  // FF(40, 750);
  // STOP();
  // FF(40,1250);
  // STOP();
  // FF(40, 1700);
  // testBB(40, 700, 200);
  // TSF(25, 375, 25);
  servoWrite(chanal_Gripper_Left, Open_Left - 15);
  servoWrite(chanal_Gripper_Right, Open_Right - 15);
  sf(400,'L');
  STOP();
  spinDegree(90);
  sf(425,'L');
  STOP();
  pickCanRehydrated(0);
  servoWrite(chanal_Gripper_Left, Open_Left - 15);
  servoWrite(chanal_Gripper_Right, Open_Right - 15);
  delay(500);
  // servoOpenLeft();
  // servoOpenRight();
  STOP();
  spinDegree(-90);
  sb(415,'R');
  STOP();
  pickCanRehydrated(0);

}
void Lab_02(){
  sb(440);
  FowardChunkAt40Speed(4.2);
  STOP();
  setAngleOffset();
  current_degree = 0;
  sf(400);
  BackwardChunkAt40Speed(4.2);
}
void Lab_03(){

}
void Lab_04(){

}