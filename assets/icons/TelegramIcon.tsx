import * as React from 'react';
import { ClipPath, Defs, G, LinearGradient, Path, Stop, Svg } from 'react-native-svg';

function IconComponent() {
  return (
    <Svg
    width={32}
    height={32}
    fill="none"
  >
    <G clipPath="url(#a)">
      <Path
        fill="url(#b)"
        d="M16 32c8.837 0 16-7.163 16-16S24.837 0 16 0 0 7.163 0 16s7.163 16 16 16Z"
      />
      <Path
        fill="#fff"
        fillRule="evenodd"
        d="M7.242 15.831c4.665-2.032 7.775-3.372 9.331-4.02 4.444-1.847 5.367-2.168 5.969-2.179.132-.002.428.03.62.186.284.23.286.732.254 1.063-.24 2.53-1.283 8.67-1.813 11.503-.224 1.2-.666 1.601-1.093 1.64-.93.086-1.635-.613-2.535-1.203-1.408-.923-2.204-1.498-3.57-2.399-1.58-1.04-.556-1.613.344-2.548.236-.244 4.33-3.968 4.409-4.306.01-.042.019-.2-.075-.283-.093-.083-.231-.055-.33-.032-.142.032-2.392 1.519-6.75 4.46-.638.44-1.217.653-1.735.642-.571-.013-1.67-.323-2.487-.589-1.002-.326-1.798-.498-1.729-1.05.036-.29.433-.584 1.19-.885Z"
        clipRule="evenodd"
      />
    </G>
    <Defs>
      <LinearGradient
        id="b"
        x1={16}
        x2={16}
        y1={0}
        y2={31.75}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#2AABEE" />
        <Stop offset={1} stopColor="#229ED9" />
      </LinearGradient>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h32v32H0z" />
      </ClipPath>
    </Defs>
  </Svg>
  );
}
export default IconComponent;
