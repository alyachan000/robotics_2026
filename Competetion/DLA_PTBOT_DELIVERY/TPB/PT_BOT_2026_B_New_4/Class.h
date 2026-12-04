#ifndef CLASS_H
#define CLASS_H

#include <Arduino.h>

// 1. Tell SetClass.h that these functions/variables exist in your main .ino tabs
extern long delayALL;
void SetFront(int speed);
void SetBack(int speed);
void BB(int speed, float timer);
void BB(int speed, float timer, char direction);
void FF(int speed, float timer);
void FF(int speed, float timer, char direction);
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

class Movements {
public:
  void FowardChunkAt40Speed(float chunkCount) {
    if (chunkCount <= 0) return;

    float initialRange = 800;
    float offsetRange = 550;  // average between +600 and +500

    FF(40, initialRange + (chunkCount - 1) * offsetRange);
  }
  void FowardChunkAt40Speed(float chunkCount, char direction) {
    if (chunkCount <= 0) return;

    float initialRange = 800;
    float offsetRange = 550;  // average between +600 and +500

    FF(40, initialRange + (chunkCount - 1) * offsetRange, direction);
  }
};

inline Movements movements_Alya;

#endif
