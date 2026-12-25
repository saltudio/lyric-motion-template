export interface LyricWord {
  text: string;
  startFrame: number;
  endFrame: number;
}

export interface LyricLineData {
  startFrame: number;
  endFrame: number;
  words: LyricWord[];
}
