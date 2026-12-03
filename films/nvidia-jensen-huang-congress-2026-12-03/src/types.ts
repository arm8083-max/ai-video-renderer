export type WordTiming = {
  index: number;
  paragraph: number;
  word: string;
  start: number;
  end: number;
};

export type Beat = {t: number; word_idx: number; element: string; action: string};

export type Scene = {
  id: string;
  start: number;
  end: number;
  explains: string;
  beats: Beat[];
};

export type Shot = {
  id: string;
  start: number;
  end: number;
  base: "video" | "still" | "explainer";
  assets: string[];
  scene?: string;
  caption: string;
  transition_in: string;
  motion?: string;
  paragraph: number;
};
