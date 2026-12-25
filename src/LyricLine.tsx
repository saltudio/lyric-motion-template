import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {CLAMP, EZ} from './easing';
import type {LyricLineData} from './types';

// One timed lyric line. Words appear in sync with their timing, the active
// word is highlighted, and the block is capped at two lines.
export const LyricLine: React.FC<{
  line: LyricLineData;
  activeColor?: string;
  baseColor?: string;
  fontSize?: number;
}> = ({line, activeColor = '#ffd166', baseColor = '#ffffff', fontSize = 64}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [line.startFrame, line.startFrame + 8], [0, 1], {
    easing: EZ.pop,
    ...CLAMP,
  });
  const exit = interpolate(frame, [line.endFrame - 6, line.endFrame], [1, 0], CLAMP);
  return (
    <div
      style={{
        opacity: Math.min(enter, exit),
        fontSize,
        fontWeight: 800,
        lineHeight: 1.15,
        textAlign: 'center',
        maxWidth: '86%',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
      }}
    >
      {line.words.map((word, i) => {
        const active = frame >= word.startFrame && frame < word.endFrame;
        const shown = frame >= word.startFrame;
        return (
          <span
            key={i}
            style={{
              color: active ? activeColor : baseColor,
              opacity: shown ? 1 : 0.18,
              marginRight: '0.28em',
            }}
          >
            {word.text}
          </span>
        );
      })}
    </div>
  );
};
