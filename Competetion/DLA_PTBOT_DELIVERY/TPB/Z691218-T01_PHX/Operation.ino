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

  foward40(3);
  sfw(400 + 25,'L');
  backward40(2,'R');
  backward40(0.9,'L');
  foward40(1,'L');
  sb(440 - 80);
  foward40(0.85,'L');
  sb(440);
  foward40(4.3,'L');
  foward40(1,'R');
  sb(440);
  foward40(1,'R');
  backward40(1);
  sb(440 - 25,'L');
  sb(440);
  motorTimeDegree(15,275);
  pickCanRehydrated(0);
  stabilizeArm();
  motorTimeDegree(-15,275);
  spinDegree(90);
  foward40(1);
  sf(400,'L');
  placeCan1_J(5,'l','c');
  stabilizeArm();
  backward40(1);
  sb(440,'R');
  foward40(1,'L');
  foward40(1,'R');
  // get checkpoint
  foward40(1);
  backward40(1,'R');
  //
  backward40(1);
  delay(300);
  sb(440,'L');
  placeCan1_J(15,'r','c');

  KeepArm();

}
void Mission_2() {
  motorTimeDegree(15,100);
  spinDegree(90);
  sb(440);
  foward40(2,'L');
  backward40(2);
  sb(440,'R');
  sb(440);
  FF(20,3100);
  sf(400,'L');
  pickCanRehydrated(5);
  stabilizeArm();
  sb(440,'L');
  sb(440);
  lift(4);
  FF(20,3100);
  sf(400,'R');
  foward40(1,'L');
  foward40(1,'R');
  sf(400,'L');
  placeCan1_J(5,'l','l');
  stabilizeArm();
  backward40(1);
  sb(440,'R');
  foward40(1,'R');
  backward40(2);
  delay(300);
  sb(440,'L');
  placeCan1_J(15,'r','r');

  KeepArm();

}
void Mission_3() {
  motorTimeDegree(15,100);
  spinDegree(90);
  sb(440);
  foward40(2.1,'R');
  backward40(1);
  delay(delayALL);
  sb(440 - 25,'L');
  foward40(2);
  pickCanRehydrated(5);
  stabilizeArm();
  backward40(2);
  sb(440,'R');
  sb(440);
  foward40(1.05,'R');
  backward40(4.2);
  sb(440,'R');
  placeCan2_J(10);
  KeepArm();
  backward40(1);
  sb(440 - 20,'R');
  backward40(0.9,'R');
  foward40(1,'L');
  foward40(2,'L');
  foward40(3);


}
void Mission_4() {

}
