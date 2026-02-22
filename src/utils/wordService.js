import axios from 'axios';

const FALLBACK_WORDS = [
  'house',
  'brain',
  'stone',
  'light',
  'world',
  'flame',
  'dream',
  'ghost',
  'sharp',
  'plant',
  'crane',
  'slate',
  'trace',
  'audio',
  'raise',
  'stare',
  'about',
  'ocean',
  'music',
  'tiger',
  'money',
  'power',
  'anger',
  'drive',
  'smile',
  'force',
  'great',
  'climb',
  'brush',
  'crown',
  'depth',
  'earth',
];

export async function fetchRandomWord() {
  try {
    const response = await axios.get(
      'https://api.datamuse.com/words?sp=?????&max=1000',
    );
    const words = response.data;
    if (!words || words.length === 0) throw new Error('No words returned');
    const randomIndex = Math.floor(Math.random() * words.length);
    const word = words[randomIndex].word.toLowerCase();
    return word;
  } catch (error) {
    console.warn('Word API failed, using fallback:', error.message);
    return FALLBACK_WORDS[Math.floor(Math.random() * FALLBACK_WORDS.length)];
  }
}

export function getLetterCounts(word) {
  const counts = {};
  for (const letter of word) {
    counts[letter] = (counts[letter] || 0) + 1;
  }
  return counts;
}
