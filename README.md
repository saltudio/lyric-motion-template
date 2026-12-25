# Lyric Motion Template

A small Remotion template for lyric motion videos. It renders timed lyric
lines with a typing reveal, a moving highlight, and smooth camera relay moves
between scenes. The motion system comes from production lyric videos, cleaned
up and published without song lyrics, audio, or licensed assets.

## What is inside

- `src/easing.ts` easing curves for pop, glide, whip, and settle moves
- `src/LyricLine.tsx` one timed line, typing reveal plus word highlight,
  capped at two lines
- `src/CameraRelay.tsx` additive keyframe moves for multi-direction camera
  paths
- `src/types.ts` the timing data shape
- `examples/timing.example.json` placeholder timing data with sample text

## Use

Bring your own Remotion project, copy `src/` in, feed it timing data in the
shape from `src/types.ts`, and render. Use audio you have the rights to, or
attach the platform official sound at upload time.

## Limits

This is the motion template only. It ships no lyrics, no audio, no fonts,
and no third-party code. Scene artwork from production videos is not included.

## License

MIT. See LICENSE.
