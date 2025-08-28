import * as React from 'react';
import { Path, Svg } from 'react-native-svg';

function IconComponent({ color }: { color: string }) {
  return (
    <Svg
      width={141}
      height={89}
      fill="none"
    >
      <Path
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={5.924}
        d="M57.874 46.169H26.482M57.874 46.169l9.754-13.185H46.872M98.278 48.47a5.77 5.77 0 1 0 0-11.54 5.77 5.77 0 0 0 0 11.54Z"
      />
      <Path
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={5.924}
        d="M73.425 46.169h-15.55v5.116a7.294 7.294 0 0 0 7.292 7.293h27.314L75.75 32.984l16.758 6.038M102.119 46.998l8.742 11.58h-18.38"
      />
    </Svg>
  );
}
export default IconComponent;
