import { LETTER_FREQUENCIES } from './data.js';
import { scoreWord } from './adagrams.js';

export const buildLetterPool = () => {
  const letterPool = [];
  for (const [letter, freq] of Object.entries(LETTER_FREQUENCIES)) {
    for (let i = 0; i < freq; i ++) {
      letterPool.push(letter);
    }

  } return letterPool;
};

export const freqCheck = (tile, hand) => {
  const tilesInHand = hand.filter((letter) => letter === tile);
  return tilesInHand.length < LETTER_FREQUENCIES[tile] ? true : false;
};

export const createFreqMap = (item) => {
  const freqMap = {};

  for (let i of item) {
    if (i in freqMap) freqMap[i] += 1;
    else freqMap[i] = 1;

  } return freqMap;
};

const createWordScoreObjects = (words) => {
  const wordScoreObjects = [];

  for (const word of words) {
    wordScoreObjects.push({'score': scoreWord(word), 'word': word});

  } return wordScoreObjects;
};

const getMaxScore = (wordScoreObjects) => {
  const highScore = wordScoreObjects.reduce((bestScore, current) => {
    return current.score > bestScore.score ? current : bestScore;
  }); return highScore.score;
};

export const getTiedWords = (words) => {
  const wordScoreObjects = createWordScoreObjects(words);
  const highScore = getMaxScore(wordScoreObjects);
  const tiedWords = wordScoreObjects.filter(wordScore => wordScore.score === highScore);
  return tiedWords;
};