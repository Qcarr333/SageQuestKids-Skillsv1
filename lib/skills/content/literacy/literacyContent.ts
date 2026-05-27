import type { SkillContentItem } from '../types';

const letterCasePairs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(
  (letter): SkillContentItem => {
    const lower = letter.toLowerCase();

    return {
      contentId: `lit-k-case-${lower}`,
      domain: 'literacy',
      skillCategory: 'uppercase_lowercase',
      gradeLevel: 'K',
      locale: 'en',
      difficulty: 'easy',
      prompt: letter,
      answer: lower,
      display: {
        promptType: 'text',
        answerType: 'text',
        promptAlt: `Uppercase ${letter}`,
        answerAlt: `Lowercase ${lower}`,
      },
      tags: ['letters', 'alphabet', 'case'],
      metadata: {
        letter: lower,
      },
    };
  },
);

const pictureWords = [
  'apple',
  'ball',
  'book',
  'car',
  'cat',
  'cup',
  'dog',
  'fish',
  'hat',
  'leaf',
  'moon',
  'shoe',
  'star',
  'sun',
  'tree',
  'boat',
  'cake',
  'door',
  'frog',
  'kite',
  'bed',
  'bird',
  'bus',
  'cow',
  'duck',
  'egg',
  'fan',
  'goat',
  'hand',
  'house',
  'milk',
  'nest',
  'pig',
  'rain',
  'sock',
  'spoon',
  'train',
  'web',
  'yard',
  'zoo',
].map(
  (word): SkillContentItem => ({
    contentId: `lit-k-picture-word-${word}`,
    domain: 'literacy',
    skillCategory: 'picture_word',
    gradeLevel: 'K',
    locale: 'en',
    difficulty: 'easy',
    prompt: `${word} picture`,
    answer: word,
    display: {
      promptType: 'image',
      answerType: 'text',
      promptAlt: `A simple picture of a ${word}`,
      answerAlt: `The word ${word}`,
    },
    tags: ['picture_word', 'vocabulary'],
    metadata: {
      word,
    },
  }),
);

const beginningSoundExamples: Array<{
  letter: string;
  word: string;
}> = [
  { letter: 'A', word: 'apple' },
  { letter: 'B', word: 'ball' },
  { letter: 'C', word: 'cat' },
  { letter: 'D', word: 'dog' },
  { letter: 'E', word: 'egg' },
  { letter: 'F', word: 'fish' },
  { letter: 'G', word: 'goat' },
  { letter: 'H', word: 'hat' },
  { letter: 'I', word: 'igloo' },
  { letter: 'J', word: 'jam' },
  { letter: 'K', word: 'kite' },
  { letter: 'L', word: 'leaf' },
  { letter: 'M', word: 'moon' },
  { letter: 'N', word: 'nest' },
  { letter: 'O', word: 'owl' },
  { letter: 'P', word: 'pig' },
  { letter: 'R', word: 'rain' },
  { letter: 'S', word: 'sun' },
  { letter: 'T', word: 'tree' },
  { letter: 'Z', word: 'zip' },
];

const beginningSounds = beginningSoundExamples.map(
  ({ letter, word }): SkillContentItem => ({
    contentId: `lit-k-beginning-${letter.toLowerCase()}`,
    domain: 'literacy',
    skillCategory: 'beginning_sound',
    gradeLevel: 'K',
    locale: 'en',
    difficulty: 'easy',
    prompt: letter,
    answer: word,
    display: {
      promptType: 'text',
      answerType: 'text',
      promptAlt: `The letter ${letter}`,
      answerAlt: `The word ${word}`,
    },
    tags: ['phonics', 'beginning_sound'],
    metadata: {
      beginningLetter: letter.toLowerCase(),
    },
  }),
);

export const literacyContent: SkillContentItem[] = [
  ...letterCasePairs,
  ...pictureWords,
  ...beginningSounds,
];
