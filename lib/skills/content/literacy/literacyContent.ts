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
  { letter: 'F', word: 'fish' },
  { letter: 'H', word: 'hat' },
  { letter: 'K', word: 'kite' },
  { letter: 'L', word: 'leaf' },
  { letter: 'M', word: 'moon' },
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
