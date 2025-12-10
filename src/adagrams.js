import { buildLetterPool, freqCheck, createFreqMap, getTiedWords } from './helpers';

export const drawLetters = () => {
  const letterPool = buildLetterPool();
  const maxRandomIndex = (letterPool.length);

  const hand = [];
  while (hand.length < 10) {
    const randomIndex = Math.floor(Math.random() * maxRandomIndex);
    const tile = letterPool[randomIndex];

    if (freqCheck(tile, hand)) {
      hand.push(tile);
    }

  } return hand;
};

export const usesAvailableLetters = (input, lettersInHand) => {
  const wordFreqMap = createFreqMap(input);
  const handFreqMap = createFreqMap(lettersInHand);

  for (const letter of Object.keys(wordFreqMap)) {
    if (isNaN(handFreqMap[letter]) || wordFreqMap[letter] > handFreqMap[letter]) {
      return false;
    }
  } return true;
};

export const scoreWord = (word) => {
  const LETTER_SCORES = {
    A: 1, E: 1, I: 1, O: 1, U: 1,
    L: 1, N: 1, R: 1, S: 1, T: 1,
    D: 2, G: 2,
    B: 3, C: 3, M: 3, P: 3,
    F: 4, H: 4, V: 4, W: 4, Y: 4,
    K: 5, J: 8, X: 8, Q: 10, Z: 10
  };

  let score = 0;
  const wordUpper = word.toUpperCase();

  for (const letter of wordUpper) {
    score += LETTER_SCORES[letter];
  }

  if (word.length >= 7) {
    score += 8;

  } return score;
};

export const highestScoreFrom = (words) => {
  const tiedWords = getTiedWords(words);

  if (tiedWords.length === 1) {
    return tiedWords[0];
  }

  let shortestWord = tiedWords[0];
  for (let i = 0; i < tiedWords.length; i ++) {
    if (tiedWords[i].word.length === 10) {
      return tiedWords[i];
    }
    if (tiedWords[i].word.length < shortestWord.word.length) {
      shortestWord = tiedWords[i];
    }

  } return shortestWord;
};
