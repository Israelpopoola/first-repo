import React from 'react';
import {Composition} from 'remotion';
import {DURATION, FPS, HEIGHT, WIDTH, pitcherConfig} from './config';
import {PitcherCard} from './PitcherCard';

export const Root: React.FC = () => (
  <>
    <Composition
      id="PitcherCard"
      component={PitcherCard}
      durationInFrames={DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={pitcherConfig}
    />
    {/* Two back-to-back loops, used only to verify the seam (frame 150 must equal frame 0). */}
    <Composition
      id="SeamCheck"
      component={PitcherCard}
      durationInFrames={DURATION * 2}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={pitcherConfig}
    />
  </>
);
