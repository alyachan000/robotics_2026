// #### Foward (FF) ------------------
// Chunk || speed || timer
//   1   ||   40  ||  800 (+ 75 on can implementation)
//   2   ||   40  ||  1400
//   3   ||   40  ||  1900
//-----------------------
// #### Backward (BB) ---------------
// Chunk || speed || timer
//   1   ||   40  ||  750 (old val 850)
//   2   ||   40  ||  -
//   3   ||   40  ||  -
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


void Experiment(){
  Lab_01();
  Lab_02();
  Lab_03();
  Lab_04();
}
void Lab_01(){
  // testFF(40, 1600, 200);
  // testFF(40,300, 100);
  // FF(40,800);
  // STOP();
  // FF(40,1400);
  // STOP();
  // FF(40,1900);
  // pickCanRehydrated(0, NO_SWITCH_LR);
  // delay(300);
  // servoWrite(chanal_Gripper_Left, Open_Left);
  // servoWrite(chanal_Gripper_Right, Open_Right);
  // STOP();

  // pickCanRehydrated(5, NO_SWITCH_LR);
  // delay(300);
  // STOP();

  // placeCan1_J(15,SonarDis, 'l', 'c');
  // placeCan1_J(15,SonarDis, 'r', 'r');

  // SetBack(25,450,'L');
  // pickCanRehydrated(5, NO_SWITCH_LR);
  // spinDegree(90);
  // FF(40,800);
  // SetFront(25,400, 'L');
  // // spinDegree(-90);
  // // SetFront(25,400);
  // placeCan2_J(5,SonarDis);
  // spinDegree(90);
  // BB(40,750);
  // SetBack(25,400,'R');
  // FF(40,700);
  // pickCanRehydrated(0, NO_SWITCH_LR);

  // STOP();
  // spinDegree(-90);
  // placeCan2_J(15, SonarDis);
  // SetBack(25,490, 'L');
  // FF(40,800);
  // spinDegree(90);
  // FF(40,1250);
  // spinDegree(90);
  // pickCanRehydrated(0, NO_SWITCH_LR);
  // BB(40,750);
  // SetBack(25,465,'L');
  // pickCanRehydrated(5,NO_SWITCH_LR);
  // // SetBack(25,465,'L');
  // // FF(40,800);
  // spinDegree(90);
  // SetBack(25,490,'L');
  // placeCan2_J(10,SonarDis);


  SetBack(25,490);
  FF(40,800);
  SetFront(25,400,'L');
  pickCanRehydrated(0,NO_SWITCH_LR);
  spinDegree(90);
  BB(40,750);
  SetBack(25,500,'L');
  placeCan1_J(5,'l', 'c');
  spinDegree(90);
  SetBack(25,465,'R');
  FF(40,800 + 50);
  placeCan1_J(15,'r', 'c');


  


}
void Lab_02(){
  // testBB(40,1200,100);
  // testFF(40,800,100);
  // TSB(25,400,25);
  // TSF(25,400,25);
  // SetFront(25,400);
  // testBB(40,2400, 100);

  // SetBack(25,490,'L');
  // pickCanRehydrated(5,NO_SWITCH_LR);
  // spinDegree(90);
  // FF(40,800);
  // spinDegree(90);
  // SetFront(25,400,'L');
  // placeCan1_J(10, SonarDis, 'r', 'c');
  // spinDegree(-90);
  // BB(40,1250);
  // SetBack(25,490,'R');
  // FF(40,800);
  // placeCan1_J(15,SonarDis, 'l', 'c');

  // SetBack(25,490,'L');
  // pickCanRehydrated(5,NO_SWITCH_LR);
  // SetBack(25,490,'L');
  // FF(40,800 + 75);
  // placeCan1_J(5,SonarDis,'r', 'c');
  // SetBack(25,490,'R');
  // FF(40,1400);
  // SetBack(25,490,'R');
  // placeCan1_J(10,SonarDis,'l','l');

  SetBack(25,515,'L');
  pickCanRehydrated(5,NO_SWITCH_LR);
  SetBack(25,450,'L');
  FF(40,800 + 50);
  placeCan1_J(5,'r','r');
  SetBack(25,515,'R');
  FF(40,1400);
  SetBack(25,515,'R');
  placeCan1_J(10,'l','c');

  

}
void Lab_03(){
  // SetBack(25,515, 'L');
  // pickCanRehydrated(0, NO_SWITCH_LR);
  // spinDegree(90);
  // FF(40,800);
  // placeCan1Rehydrated(5,SonarDis,'l', 'c');
  // placeCan1Rehydrated(10,SonarDis, 'r', 'c');
  BB(40,750);
  SetBack(25,465,'L');
  pickCanRehydrated(5,NO_SWITCH_LR);
  spinDegree(90);
  FF(40,800 + 50);
  spinDegree(-90);
  SetBack(25,505,'R');
  placeCan1_J(10,'r','r');
  spinDegree(90);
  FF(40,1400);
  SetFrontWall(25,400);
  spinDegree(-90);
  FF(40,800 + 50);
  placeCan1_J(15,'l','l');
  movements_Alya.FowardChunkAt40Speed(1);
  movements_Alya.FowardChunkAt40Speed(1,'L');

  
}
void Lab_04(){
  // placeCanJ(5, SonarDis, 'l', 'c');
  // SetWall();
  // SetFrontWall(25,400);
  // SetBack(25,515);
}