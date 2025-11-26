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
  let score = 0;
  for (const letter of word) {
    score += scoreChart[letter.toUpperCase()];
  }

  if (word.length >= 7) {
    score += 8;
  }

  return score;
};

export const highestScoreFrom = (words) => {
  let highestScore = 0;
  let bestWord = '';

  for (const word of words) {
    const currentScore = scoreWord(word);

    if (currentScore > highestScore) {
      highestScore = currentScore;
      bestWord = word;
    } else if (currentScore === highestScore) {
      if (word.length < 10 && bestWord.length < 10 && word.length < bestWord.length) {
        bestWord = word;
      } else if (word.length >= 10 && bestWord.length <10 ) {
        bestWord = word;
      } else if (word.length >= 10 && bestWord.length >= 10 && word.length < bestWord.length) {
        bestWord = word;
      }
    }
  }
  return { word: bestWord, score: highestScore };
};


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

const scoreChart = {
  A: 1,
  B: 3,
  C: 3,
  D: 2,
  E: 1,
  F: 4,
  G: 2,
  H: 4,
  I: 1,
  J: 8,
  K: 5,
  L: 1,
  M: 3,
  N: 1,
  O: 1,
  P: 3,
  Q: 10,
  R: 1,
  S: 1,
  T: 1,
  U: 1,
  V: 4,
  W: 4,
  X: 8,
  Y: 4,
  Z: 10,
};