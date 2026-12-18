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

  executePath("3F");
  sfw(400 + 25,'L');
  executePath("2BR 1BL 1FL 1FL");
  sb(440);
  FowardChunkAt40Speed(2.12);
  delay(delayALL + 300);
  spinDegree(90);
  BackwardChunkAt40Speed(1.6);
  sb(440,'L');
  sb(440);
  FF(20,3100);
  sf(400,'R');
  executePath("1FL 1FR");
  sf(400,'L');
  pickCanRehydrated(5);
  stabilizeArm();
  executePath("R 1BR 1B 1F");
  sf(400,'L');
  sb(440);
  executePath("1FR 1F");
  sf(400,'L');
  executePath("1FR");
  placeCan2_J(10);

  KeepArm();


}
void Mission_2(){
  executePath("2B");
  delay(300);
  sb(440);
  delay(300);
  sb(440 + 15,'L');
  motorTimeDegree(15,400);
  pickCanRehydrated(0);
  stabilizeArm();
  motorTimeDegree(-15,300);
  executePath("R");
  sb(440);
  executePath("1FL");
  sb(440);
  placeCan2_J(5);

  KeepArm();

}
void Mission_3(){
  sb(440,'R');
  motorTimeDegree(15,150);
  executePath("1FR 1B");
  delay(300);
  sb(440,'L');
  FowardChunkAt40Speed(2);
  pickCanRehydrated(5);
  stabilizeArm();
  BackwardChunkAt40Speed(1.9,'R');
  executePath("3FL");
  sb(440);
  FF(20,3100);
  sf(400,'L');
  delay(100);
  FowardChunkAt40Speed(2.12);
  delay(300);
  spinDegree(90);
  FowardChunkAt40Speed(1.5);
  sf(400,'L');
  placeCan2_J(15);

  KeepArm();

}
void Mission_4(){
  executePath("1BR");
  BackwardChunkAt40Speed(0.9,'R');
  executePath("1FL 2FL 3FL");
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