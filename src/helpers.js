import { LETTER_FREQUENCIES } from './data.js';
import { scoreWord } from './adagrams.js';

export const buildLetterPool = () => {
  const letterPool = [];
  for (const letter of Object.keys(LETTER_FREQUENCIES)) {
    for (let i = 0; i < LETTER_FREQUENCIES[letter]; i ++) {
      letterPool.push(letter);
    }

  } return letterPool;
};

export const freqCheck = (tile, hand) => {
  const tilesInHand = hand.filter((letter) => letter === tile);
  if (tilesInHand.length < LETTER_FREQUENCIES[tile]) {
    return true;

  } return false;
};

export const createFreqMap = (item) => {
  const freqMap = {};

  for (let i of item) {
    if (i in freqMap) {
      freqMap[i] += 1;
    } else {
      freqMap[i] = 1;
    }

  } return freqMap;
};

const createWordScoreObjects = (words) => {
  let wordScoreObjects = [];

  for (let word of words) {
    wordScoreObjects.push({'score': scoreWord(word), 'word': word});

  } return wordScoreObjects;
};

const getMaxScore = (wordScoreObjects) => {
  let highScore = wordScoreObjects.reduce((bestScore, current) => {
    if (current.score > bestScore.score) {
      return current;
    } else {
      return bestScore;
    }
  }); return highScore.score;
};

export const getTiedWords = (words) => {
  let wordScoreObjects = createWordScoreObjects(words);
  let highScore = getMaxScore(wordScoreObjects);
  let tiedWords = wordScoreObjects.filter(wordScore => wordScore.score === highScore);
  return tiedWords;
};