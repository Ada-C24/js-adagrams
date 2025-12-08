const LETTER_POOL = {
    'A': 9, 
    'B': 2, 
    'C': 2, 
    'D': 4, 
    'E': 12, 
    'F': 2, 
    'G': 3, 
    'H': 2, 
    'I': 9, 
    'J': 1, 
    'K': 1, 
    'L': 4, 
    'M': 2, 
    'N': 6, 
    'O': 8, 
    'P': 2, 
    'Q': 1, 
    'R': 6, 
    'S': 4, 
    'T': 6, 
    'U': 4, 
    'V': 2, 
    'W': 2, 
    'X': 1, 
    'Y': 2, 
    'Z': 1
}

const LETTER_SCORE = {
  'A': 1, 'E': 1, 'I': 1, 'O': 1, 'U': 1, 'L': 1, 'N': 1, 'R': 1, 'S': 1, 'T': 1,
  'D': 2, 'G': 2,
  'B': 3, 'C': 3, 'M': 3, 'P': 3,
  'F': 4, 'H': 4, 'V': 4, 'W': 4, 'Y': 4,
  'K': 5,
  'J': 8, 'X': 8,
  'Q': 10, 'Z': 10,
};


export const drawLetters = () => {
  const cardPool = []
  for (const [letter, count] of Object.entries(LETTER_POOL)) {
    cardPool.push(...Array(count).fill(letter));
  }

  const hand = [];

  while (hand.length < 10){
    const random_index = Math.floor(Math.random() * cardPool.length);
    hand.push(cardPool[random_index]);
    cardPool.splice(random_index, 1);
  }  
  return hand;
};
 

export const usesAvailableLetters = (input, lettersInHand) => {
  const freq = {}
  for(const char of lettersInHand){
    freq[char] = (freq[char] || 0) + 1;
  }

  for (const letter of input.toUpperCase()){
    if(!freq[letter]){
      return false;
    }
    freq[letter] -= 1;
  }
return true;

};

export const scoreWord = (word) => {
  if (word.length === 0) {
    return 0;
  }
  let total = 0;
  for (const char of word) {
    total += LETTER_SCORE[char.toUpperCase()] || 0;
  }

  if (word.length > 6 && word.length < 11) {
    total += 8;
  }
  return total;
};




export const highestScoreFrom = (words) => {
  let tempScore = -1;
  let best_word = words[0];
    for (const word of words){
        const total_score = scoreWord(word);
        
        if (total_score > tempScore){
          tempScore = total_score;
          best_word = word;
        } else if (
          total_score === tempScore &&                    // tie on score
          best_word.length !== 10 &&                         
          (word.length === 10 || word.length < best_word.length) 
        ){      
          best_word = word;
        }         
      }
    return { word: best_word, score: tempScore };
}
