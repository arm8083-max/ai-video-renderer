import timingData from './timings.json';

type Word = {index: number; word: string; start_frame: number; end_frame: number};
const words = timingData.words as Word[];

export const wordFrame = (word: string, occurrence = 0): number => {
  const matches = words.filter((item) => item.word.toLowerCase() === word.toLowerCase());
  if (!matches[occurrence]) throw new Error(`Missing word: ${word}[${occurrence}]`);
  return matches[occurrence].start_frame;
};

export const W = {
  announcement: 101,
  important: 414,
  finish: 747,
  study: 854,
  thirty: wordFrame('thirty'),
  school: wordFrame('school'),
  art: wordFrame('art'),
  gaming: wordFrame('gaming'),
  communication: wordFrame('communication'),
  how: 1483,
  software: wordFrame('Software'),
  telepathy: 1709,
  search: 1855,
  alone: 1951,
  september: 2007,
  speech: wordFrame('speech'),
  gestures: wordFrame('gestures'),
  avatar: wordFrame('avatar'),
  plot: 2394,
  surgery: wordFrame('surgery', 1),
  safety: wordFrame('safety'),
  guarantee: wordFrame('guarantee'),
  question: 2738,
  lost: wordFrame('lost'),
  freedom: 2955,
  click: 2981,
};
