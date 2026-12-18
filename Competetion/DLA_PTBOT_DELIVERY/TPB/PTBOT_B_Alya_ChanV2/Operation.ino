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

  sb(440,'L');
  foward40(1,'R');
  // get checkpoint
  backward40(2);
  foward40(1,'L');
  //
  backward40(1);
  delay(300);
  sb(440 - 70,'L');
  pickCanRehydrated(5);
  stabilizeArm();
  sb(440,'R');
  foward40(1,'R');
  foward40(1);
  sf(400,'L');
  backward40(1);
  sb(440,'R');
  sb(440);
  FF(20,3100);
  sf(400,'L');
  placeCan1_J(5,'l','c');
  stabilizeArm();
  sb(440,'L');
  FF(20,3100);
  sf(445 + 35,'R');
  sb(440);
  foward40(3);
  delay(200);
  sfw(400,'R');
  stabilizeArm();
  placeCan1_J(15,'r','r');

  KeepArm();


}
void Mission_2() {
  sb(440,'R');
  foward40(1,'L');
  backward40(1,'R');
  // get checkpoint
  backward40(1);
  foward40(1);
  //
  spinDegree(-90);
  // sf(400,'L');
  backward40(1);
  sb(440 - 70);
  delay(200);
  sb(440 - 70);
  spinDegree(-90);
  sb(440);
  motorTimeDegree(15,350);
  pickCanRehydrated(0);
  stabilizeArm();
  motorTimeDegree(-15,225);
  spinDegree(90);
  sb(440);
  // foward40(2,'R');
  // backward40(1);
  // sb(440,'L');
  // placeCan1_J(15,'l');
  foward40(2,'L');
  backward40(2);
  sb(440,'R');
  sb(440);
  FF(20,3100);
  sf(400,'L');
  placeCan1_J(5,'l','l');
  stabilizeArm();
  sb(440,'L');
  FF(20,3100);
  sf(400,'R');
  sb(440);
  foward40(2,'L');
  backward40(4.2);
  sb(440,'L');
  foward40(1,'L');
  backward40(0.85,'R');
  foward40(0.95,'L');
  lift(4);
  foward40(2);
  sfw(400,'L');
  stabilizeArm();
  foward40(2,'L');
  sf(400,'R');
  placeCan1_J(10,'r','c');

  KeepArm();


}
void Mission_3() {
  backward40(2);
  sb(440 + 25,'L');
  foward40(1.9,'L');
  backward40(0.9,'L');
  foward40(1,'L');
  foward40(1,'R');
  delay(300);
  sf(400 + 45);
  delay(500);
  sf(400 + 45);
  delay(300);
  spinDegree(-90);
  pickCanRehydrated(5);
  stabilizeArm();
  spinDegree(-90);
  // dupe
  sb(440,'L');
  foward40(1);
  sf(400 - 30,'L');
  backward40(0.85,'R');
  foward40(0.9,'L');
  lift(4);
  foward40(2);
  sfw(400,'L');
  stabilizeArm();
  foward40(2,'L');
  sf(400,'R');
  placeCan1_J(10,'r','r');
  stabilizeArm();
  //
  // dupe 2
  backward40(2);
  sb(440 + 25,'L');
  foward40(1.9,'L');
  backward40(0.85,'L');
  foward40(1,'L');
  foward40(0.9,'R');
  //
  sf(400);
  backward40(4.3,'R');
  backward40(1);
  sb(440 - 10, 'L');
  placeCan1_J(15,'l','l');
  KeepArm();
  sb(440,'R');
  foward40(3.05);

}
void Mission_4() {

}
