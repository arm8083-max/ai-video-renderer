export type Shot = {
  id: string;
  paragraph: number;
  start: number;
  end: number;
  start_frame: number;
  end_frame: number;
  anchor_word: string;
  anchor_word_index: number;
  text: string;
  label: string;
  role: string;
  density: 'low' | 'medium' | 'high';
  world: string;
  component: string;
  asset: string | null;
  asset_path: string | null;
  asset_type: 'video' | 'image' | 'none';
  lower_layer: 'real' | 'graphics';
  source_url: string;
  motion_function: string;
  transition: string;
  sfx: string;
};

export type EditManifest = {
  duration_seconds: number;
  duration_frames: number;
  shots: Shot[];
};
