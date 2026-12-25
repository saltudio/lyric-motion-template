import {Easing, interpolate} from 'remotion';

export const CLAMP = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

// Curves picked by move type. Pop for instant entrances, glide for fast
// objects that land soft, whip for scene exits, settle for camera rest.
export const EZ = {
  pop: Easing.bezier(0.06, 0.96, 0.0, 1.0),
  glide: Easing.bezier(0.42, 0.0, 0.1407, 1.0),
  sharp: Easing.bezier(0.42, 0.0, 0.0, 1.0),
  whip: Easing.bezier(0.68, 0.0, 0.28, 1.0),
  settle: Easing.bezier(0.42, 0.0, 0.4984, 1.0),
  sCurve: Easing.bezier(0.42, 0.0, 0.58, 1.0),
};

// One additive keyframe segment. Sum several with overlap for relay moves.
export const add = (
  frame: number,
  start: number,
  end: number,
  delta: number,
  easing: (t: number) => number = EZ.settle,
): number => interpolate(frame, [start, end], [0, delta], {easing, ...CLAMP});
