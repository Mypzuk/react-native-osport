import * as React from 'react';
import { Path, Svg } from 'react-native-svg';

function IconComponent({ color }: { color: string }) {
  return (
    <Svg
      width={101}
      height={64}
      fill="none"
    >
      <Path
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={4.26}
        d="M41.226 33.2H18.652M41.226 33.2l7.013-9.481H33.314M70.28 34.854a4.15 4.15 0 1 0 0-8.298 4.15 4.15 0 0 0 0 8.298Z"
      />
      <Path
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={4.26}
        d="M52.408 33.2H41.226v3.679a5.245 5.245 0 0 0 5.244 5.244h19.641L54.08 23.719l12.05 4.341M73.042 33.796l6.286 8.327H66.111"
      />
    </Svg>
  );
}
export default IconComponent;
