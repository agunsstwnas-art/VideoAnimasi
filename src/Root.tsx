import React from 'react';
import { Composition } from 'remotion';
import { Sample10 } from './Sample10';

// Guci Delapan Naga — sampel 10 detik (S01–S03), 1080x1920, 30 fps
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Sample10"
      component={Sample10}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ subtitles: true }}
    />
    <Composition
      id="Sample10NoText"
      component={Sample10}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{ subtitles: false }}
    />
  </>
);
