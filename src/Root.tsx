import React from 'react';
import {Composition} from 'remotion';
import {SepatuRobek, SepatuRobekCover} from './SepatuRobek';
import {SepatuRobekTes20} from './SepatuRobekV2';
import {SepatuRobekTes20V3} from './SepatuRobekV3';
import {NaraFront, RakaFront, TrioMotionTest, TrioSheet, TrioTogether, ZaynFront} from './TrioShowcase';

export const Root: React.FC = () => {
  return (
    <>
      {/* Episode 1 penuh — render hanya setelah tes 20 detik disetujui Indo */}
      <Composition id="SepatuRobek" component={SepatuRobek} durationInFrames={2837} fps={30} width={1080} height={1920} />
      <Composition id="SepatuRobekTes20" component={SepatuRobekTes20} durationInFrames={600} fps={30} width={1080} height={1920} />
      <Composition id="SepatuRobekTes20V3" component={SepatuRobekTes20V3} durationInFrames={600} fps={30} width={1080} height={1920} />
      <Composition id="SepatuRobekCover" component={SepatuRobekCover} durationInFrames={1} fps={30} width={1080} height={1920} />
      <Composition id="TrioSheet" component={TrioSheet} durationInFrames={1} fps={30} width={2160} height={4650} />
      <Composition id="TrioMotionTest" component={TrioMotionTest} durationInFrames={240} fps={30} width={1080} height={1920} />
      <Composition id="TrioTogether" component={TrioTogether} durationInFrames={1} fps={30} width={1800} height={1200} />
      <Composition id="RakaFront" component={RakaFront} durationInFrames={1} fps={30} width={900} height={1200} />
      <Composition id="NaraFront" component={NaraFront} durationInFrames={1} fps={30} width={900} height={1200} />
      <Composition id="ZaynFront" component={ZaynFront} durationInFrames={1} fps={30} width={900} height={1200} />
    </>
  );
};
