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


void Operation() {
  Mission_1();
  Mission_2();
  Mission_3();
  Mission_4();
}
void Mission_1() {
  setAngleOffset();
  current_degree = 0;

  sb(440);
  FowardChunkAt40Speed(2.12);
  delay(300);
  spinDegree(90);
  FowardChunkAt40Speed(1.6);
  sf(400, 'R');
  FowardChunkAt40Speed(1, 'L');
  BackwardChunkAt40Speed(0.9, 'R');
  FowardChunkAt40Speed(1, 'L');
  lift(4);
  FowardChunkAt40Speed(2);
  sfw(400, 'L');
  FowardChunkAt40Speed(2, 'L');
  // sb(440 - 30,'R');
  // FowardChunkAt40Speed(1);
  sb(440 - 42, 'R');
  pickCanRehydrated(5);
  stabilizeArm();
  BackwardChunkAt40Speed(2);
  sb(440 + 25, 'L');
  FowardChunkAt40Speed(2, 'L');
  BackwardChunkAt40Speed(0.9, 'L');
  FowardChunkAt40Speed(1, 'L');
  sb(440);
  FowardChunkAt40Speed(1, 'L');
  sb(440);
  FowardChunkAt40Speed(2.14);
  delay(300);
  spinDegree(90);
  BackwardChunkAt40Speed(1.6);
  sb(440, 'L');
  sb(440);
  lift(4);
  FF(20, 3100);
  sf(400, 'R');
  FowardChunkAt40Speed(1, 'L');
  FowardChunkAt40Speed(1, 'R');
  BackwardChunkAt40Speed(1);
  sb(440 - 40, 'L');
  placeCan1_J(5, 'l', 'c');
  stabilizeArm();
  sb(440, 'R');
  executePath("1FR 1FL 1FR 1BL 1F 1BR 1B");
  sb(440 - 45, 'L');
  placeCan1_J(15, 'r', 'c');

  KeepArm();
}
void Mission_2() {
  spinDegree(90);
  sb(440);
  FowardChunkAt40Speed(2.1, 'R');
  BackwardChunkAt40Speed(1);
  sb(440 - 20);
  delay(300);
  sb(440 - 20);
  delay(200);
  spinDegree(-90);
  FowardChunkAt40Speed(2);
  pickCanRehydrated(5);
  stabilizeArm();
  BackwardChunkAt40Speed(2.02, 'R');
  sb(440);
  FowardChunkAt40Speed(2, 'R');
  FowardChunkAt40Speed(1, 'R');
  BackwardChunkAt40Speed(1);
  sb(440, 'L');
  placeCan1_J(5, 'l', 'l');
  stabilizeArm();
  sb(440, 'R');
  FowardChunkAt40Speed(1, 'R');
  FowardChunkAt40Speed(1);
  sf(400, 'L');
  BackwardChunkAt40Speed(1, 'R');
  sb(440);
  lift(4);
  FF(20, 3100);
  sf(400, 'L');
  sb(440);
  FowardChunkAt40Speed(2.13, 'R');
  FowardChunkAt40Speed(1.6);
  delay(300);
  sf(425);
  delay(delayALL);
  sf(425 + 25);
  delay(500);
  spinDegree(-90);
  placeCan1_J(10, 'r', 'r');

  KeepArm();
}
void Mission_3() {
  spinDegree(-90);
  sb(440);
  FowardChunkAt40Speed(2.12);
  delay(300);
  spinDegree(90);
  delay(200);
  BackwardChunkAt40Speed(1.6);
  sb(440, 'L');
  sb(440);
  FF(20, 3100);
  sf(400, 'R');
  FowardChunkAt40Speed(1, 'L');
  sb(440);
  FowardChunkAt40Speed(1, 'R');
  delay(300);
  sf(400, 'L');
  motorTimeDegree(15, 275);
  pickCanRehydrated(0);
  stabilizeArm();
  motorTimeDegree(-15, 275);
  BackwardChunkAt40Speed(1);
  sb(440, 'R');
  FowardChunkAt40Speed(1.1, 'R');
  BackwardChunkAt40Speed(2);
  sb(440 - 35, 'L');
  placeCan1_J(15, 'r', 'r');
  stabilizeArm();
  spinDegree(90);
  sb(440);
  FowardChunkAt40Speed(2, 'L');
  BackwardChunkAt40Speed(2);
  sb(440, 'R');
  sb(440);
  lift(4);
  FF(20, 3100);
  sf(400, 'L');
  sb(440);
  FowardChunkAt40Speed(2.1);
  delay(300);
  spinDegree(90);
  FowardChunkAt40Speed(1.6);
  sf(400, 'L');
  placeCan1_J(10, 'l', 'l');
  KeepArm();
}
void Mission_4() {
  motorTimeDegree(-15, 100);
  spinDegree(-90);

  sb(440);
  FowardChunkAt40Speed(2.12);
  delay(300);
  spinDegree(90);
  delay(200);
  BackwardChunkAt40Speed(1.85);

}
