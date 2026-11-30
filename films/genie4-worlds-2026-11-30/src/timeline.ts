import timings from './timings.json';

type Word = {word: string; normalized: string; start: number; end: number};
const words = (timings as {words: Word[]}).words;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/);

export const at = (phrase: string, near?: number): number => {
  const target = norm(phrase);
  const pool = words.map((w,i)=>({w,i})).filter(({w})=>near===undefined || Math.abs(w.start-near)<75);
  for (const {i} of pool) {
    let ok = true;
    for (let j = 0; j < target.length; j++) {
      if ((words[i + j]?.normalized ?? norm(words[i + j]?.word ?? '')[0]) !== target[j]) {ok = false; break;}
    }
    if (ok) return words[i].start;
  }
  let best = pool[0]?.i ?? 0;
  let bestScore = -1;
  for (const {i} of pool) {
    const window = words.slice(i, i + target.length + 2).map(w=>w.normalized);
    const positional = target.reduce((n,t,j)=>n+(window[j]===t?2:0),0);
    const overlap = target.reduce((n,t)=>n+(window.includes(t)?1:0),0);
    const score = positional + overlap;
    if (score > bestScore) {bestScore=score;best=i;}
  }
  return words[best].start;
};

export const paragraphRanges = [
  [0, 52.10], [52.10, 96.10], [96.10, 132.78], [132.78, 179.48],
  [179.48, 231.80], [231.80, 274.78], [274.78, 307.94], [307.94, 353.36],
  [353.36, 388.40], [388.40, 430.92], [430.92, 472.60], [472.60, 512.56],
  [512.56, 548.64], [548.64, 593.96], [593.96, 639.94], [639.94, 692.94],
] as const;

export const F = (seconds: number) => Math.round(seconds * 30);
