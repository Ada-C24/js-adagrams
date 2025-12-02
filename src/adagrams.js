const LETTER_POOL = {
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
const NUM_TILES_ALLOWED_IN_HAND = 10;

const SCORE_CHART = {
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
  Z: 10
};

export const drawLetters = () => {
  // Implement this method for wave 1
  let drawPool = getDrawPool();
  let playerHand = [];
  for(let i=0; i < NUM_TILES_ALLOWED_IN_HAND; i++) {
    let randomNumber = Math.floor(Math.random()* (drawPool.length));
    const letterPicked = drawPool[randomNumber];
    playerHand.push(letterPicked);
    drawPool.splice(randomNumber,1);
  }
  return playerHand;
};

const getDrawPool = () =>{
  let drawPool = [];
  for (const letter in LETTER_POOL){
    for (let i=0; i<LETTER_POOL[letter]; i++) {
      drawPool.push(letter);
    }
  }
  return drawPool;
};

export const usesAvailableLetters = (input, lettersInHand) => {
  input = input.toUpperCase();
  for (let i=0; i<input.length; i++){
    if (lettersInHand.includes(input[i])) {
      const index = lettersInHand.indexOf(input[i]);
      lettersInHand.splice(index,1);

    } else {
      return false;
    }
  }
  return true;
};

export const scoreWord = (word) => {
  word = word.toUpperCase();
  let sumOfPoints = 0;
  for (const letter of word) {
    sumOfPoints += SCORE_CHART[letter];

  }
  if (word.length >= 7) {
    sumOfPoints += 8;
  }
  return sumOfPoints;
};

export const highestScoreFrom = (words) => {
  let totalScoreChart = {};
  let scoreOfEachWord = 0;
  let maximumScore = {};
  for (const word of words) {
    scoreOfEachWord = scoreWord(word);
    totalScoreChart[word] = scoreOfEachWord;
  }
  let maxWord = '';
  let maxScore = 0;
  for (const word in totalScoreChart) {
    if (totalScoreChart[word] > maxScore){
      maxScore = totalScoreChart[word];
      maxWord = word;
    } else if (totalScoreChart[word] === maxScore) {
      if (word.length === 10 && maxWord.length != 10) {
        maxScore = totalScoreChart[word];
        maxWord = word;
      }
      else if (word.length < maxWord.length && maxWord.length != 10) {
        maxScore = totalScoreChart[word];
        maxWord = word;
      }
    }
  }
  maximumScore.word = maxWord;
  maximumScore.score= maxScore;
  return maximumScore;
};
