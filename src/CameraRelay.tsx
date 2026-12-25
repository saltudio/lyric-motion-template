import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {add, EZ} from './easing';

export interface RelaySegment {
  start: number;
  end: number;
  dx: number;
  dy: number;
  scale: number;
}

// Camera relay: overlapping additive moves, so the camera keeps flowing
// through direction changes instead of stopping at each keyframe.
export const CameraRelay: React.FC<{
  segments: RelaySegment[];
  children: React.ReactNode;
}> = ({segments, children}) => {
  const frame = useCurrentFrame();
  let x = 0;
  let y = 0;
  let scale = 1;
  for (const s of segments) {
    x += add(frame, s.start, s.end, s.dx, EZ.settle);
    y += add(frame, s.start, s.end, s.dy, EZ.settle);
    scale += add(frame, s.start, s.end, s.scale, EZ.glide);
  }
  return (
    <AbsoluteFill
      style={{transform: `translate(${x}px, ${y}px) scale(${scale})`}}
    >
      {children}
    </AbsoluteFill>
  );
};
