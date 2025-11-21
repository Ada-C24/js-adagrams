const letterPool = {
  A: 9,
  B: 2,
  C: 2,
  D: 4,
  E: 12,
  F: 2,
  G: 3,
  H: 2,
  I: 9,
  J: 1,
  K: 1,
  L: 4,
  M: 2,
  N: 6,
  O: 8,
  P: 2,
  Q: 1,
  R: 6,
  S: 4,
  T: 6,
  U: 4,
  V: 2,
  W: 2,
  X: 1,
  Y: 2,
  Z: 1,
};

export const drawLetters = () => {

  const letterArray = [];
  for (const letter in letterPool) {
    const count = letterPool[letter];
    const subArray = Array(count).fill(letter);
    letterArray.push(...subArray);
  }

  // const letterArray = Object.entries(letterPool).flatMap(([letter, freq]) =>
  //   Array.from({length: freq}, () => letter)
  // );

  // const availableIdx = Array.from({ length: letterArray.length }, (_, i) => i);
  // const randomIdx = Math.floor(Math.random() * availableIdx.length);
  // const chosenIdx = availableIdx[randomIdx];

  const drawPool = [...letterArray];
  const hand = [];

  while (hand.length < 10) {
    const randomIdx = Math.floor(Math.random() * drawPool.length);
    const drawLetter = drawPool.splice(randomIdx, 1)[0];
    hand.push(drawLetter);
  }

  return hand;

};

export const usesAvailableLetters = (input, lettersInHand) => {

  const checkLetter = {};

  for (const letter of input.toUpperCase()) {
    if (letter in checkLetter) {
      checkLetter[letter] += 1;
    } else {
      checkLetter[letter] = 1;
    }
  }

  const letterCount = {};

  for (const letter of lettersInHand){
    if (letter in letterCount) {
      letterCount[letter] += 1;
    } else {
      letterCount[letter] = 1;
    }
  }

  for (const letter in checkLetter) {
    if (!(letter in letterCount) || checkLetter[letter] > letterCount[letter]) {
      return false;
    }
  }

  return true;

};

export const scoreWord = (word) => {
  // Implement this method for wave 3
};

export const highestScoreFrom = (words) => {
  // Implement this method for wave 4
};
