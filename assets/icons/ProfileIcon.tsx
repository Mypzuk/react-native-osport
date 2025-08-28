import * as React from 'react';
import { ClipPath, Defs, G, Path, Svg } from 'react-native-svg';

function IconComponent({ color }: { color: string }) {
  return (
    <Svg
      width={40}
      height={40}
      fill="none"
    >
      <G fill={color} clipPath="url(#a)">
        <Path d="M20 20a10 10 0 1 0-10-10 10.01 10.01 0 0 0 10 10Zm0-16.667a6.667 6.667 0 1 1 0 13.334 6.667 6.667 0 0 1 0-13.334ZM20 23.334a15.017 15.017 0 0 0-15 15 1.667 1.667 0 0 0 3.333 0 11.667 11.667 0 1 1 23.334 0 1.667 1.667 0 0 0 3.333 0 15.017 15.017 0 0 0-15-15Z" />
      </G>
      <Defs>
        <ClipPath id="a">
          <Path fill="#fff" d="M0 0h40v40H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
export default IconComponent;
