export const drawLetters = () => {
  // Implement this method for wave 1

  const letterPool = {
    'A': 9, 'B': 2, 'C': 2, 'D': 4, 'E': 12, 'F': 2, 'G': 3, 'H': 2,
    'I': 9, 'J': 1, 'K': 1, 'L': 4, 'M': 2, 'N': 6, 'O': 8, 'P': 2,
    'Q': 1, 'R': 6, 'S': 4, 'T': 6, 'U': 4, 'V': 2, 'W': 2, 'X': 1,
    'Y': 2, 'Z': 1
  };

  const computeCumulativeWeights = pool => {
    const cumulativeWeights = new Map();
    let totalWeight = 0;
    for (const [letter, weight] of Object.entries(pool)) {
      if (weight <= 0) continue;
      totalWeight += weight;
      cumulativeWeights.set(letter, totalWeight);
    }
    return {cumulativeWeights, totalWeight};
  };

  const selectedLetters = [];

  for (let i = 0; i < 10; i++) {
    const { cumulativeWeights, totalWeight } = computeCumulativeWeights(letterPool);
    const randomWeight = Math.floor(Math.random() * totalWeight) + 1;
    for (const [letter, cumulativeWeight] of cumulativeWeights) {
      if (randomWeight <= cumulativeWeight) {
        selectedLetters.push(letter);
        letterPool[letter] -= 1;
        break;
      }
    }
  }

  return selectedLetters;
};

export const usesAvailableLetters = (input, lettersInHand) => {
  // Implement this method for wave 2
  const letterCount = new Map();
  for (const letter of lettersInHand) {
    letterCount.set(letter, (letterCount.get(letter) || 0) + 1);
  }

  for (const letter of input.toUpperCase()) {
    if (!letterCount.has(letter) || letterCount.get(letter) === 0) {
      return false;
    } else {
      letterCount.set(letter, letterCount.get(letter) - 1);
    }
  }
  return true;
};

export const scoreWord = (word) => {
  // Implement this method for wave 3
  const SCORES = {
    'A': 1, 'E': 1, 'I': 1, 'O': 1, 'U': 1, 'L': 1, 'N': 1, 'R': 1, 'S': 1, 'T': 1,
    'D': 2, 'G': 2, 'B': 3, 'C': 3, 'M': 3, 'P': 3, 'F': 4, 'H': 4, 'V': 4, 'W': 4, 'Y': 4,
    'K': 5, 'J': 8, 'X': 8, 'Q': 10, 'Z': 10
  };

  if (!word) return 0;

  let totalScore = 0;
  const wordLength = word.length;

  for (const letter of word.toUpperCase()) {
    totalScore += SCORES[letter] || 0;
  }

  if (wordLength >= 7 && wordLength <= 10) {
    totalScore += 8;
  }
  return totalScore;
};

export const highestScoreFrom = (words) => {
  // Implement this method for wave 4
  let bestScore = -1;
  let bestWord = '';

  for (const word of words) {
    const score = scoreWord(word);
    if (score > bestScore) {
      bestScore = score;
      bestWord = word;
      continue;
    }
    if (score === bestScore) {
      const bestLen = bestWord.length;
      const newLen = word.length;
      if (bestLen === 10 && newLen !== 10) {
        continue;
      }
      if (bestLen !== 10 && newLen === 10) {
        bestWord = word;
        continue;
      }
      if (bestLen !== 10 && newLen !== 10) {
        if (newLen < bestLen) {
          bestWord = word;
        }
      }
    }
  }
  return {
    word: bestWord,
    score: bestScore,
  };
};
