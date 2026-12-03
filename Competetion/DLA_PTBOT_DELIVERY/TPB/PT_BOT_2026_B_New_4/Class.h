#ifndef SETCLASS_H
#define SETCLASS_H

#include <Arduino.h>

// 1. Tell SetClass.h that these functions/variables exist in your main .ino tabs
extern long delayALL;
void SetFront(int speed);
void SetBack(int speed);
void BB(int speed, float timer);
void FF(int speed, float timer);
void spinDegree(int degree);

// 2. Write your entire class normally
class SetClass {
  public:
    void Front(float timer) {
      SetFront(25);
      delay(10);
      BB(25, timer);
      delay(delayALL);
    }

    void Front(float timer, char direction) {
      Front(timer);
      if (direction == 'L' || direction == 'l') spinDegree(-90);
      if (direction == 'R' || direction == 'r') spinDegree(90);
      delay(delayALL);
    }

    void Back(float timer) {
      SetBack(25);
      delay(10);
      FF(25, timer);
      delay(delayALL);
    }

    void Back(float timer, char direction) {
      Back(timer);
      if (direction == 'L' || direction == 'l') spinDegree(-90);
      if (direction == 'R' || direction == 'r') spinDegree(90);
      delay(delayALL);
    }
};

// 3. 'inline' lets you include this .h file in as many tabs as you want without errors!
inline SetClass set_Alya;

#endif
