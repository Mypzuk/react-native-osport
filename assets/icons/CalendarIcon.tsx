import * as React from 'react';
import { ClipPath, Defs, G, Path, Svg } from 'react-native-svg';

function IconComponent() {
  return (
    <Svg
      width={54}
      height={54}
      fill="none"
    >
      <G fill="#4B87C7" clipPath="url(#a)">
        <Path d="M42.75 4.5H40.5V2.25a2.25 2.25 0 0 0-4.5 0V4.5H18V2.25a2.25 2.25 0 0 0-4.5 0V4.5h-2.25A11.263 11.263 0 0 0 0 15.75v27A11.263 11.263 0 0 0 11.25 54h31.5A11.264 11.264 0 0 0 54 42.75v-27A11.264 11.264 0 0 0 42.75 4.5ZM4.5 15.75A6.75 6.75 0 0 1 11.25 9h31.5a6.75 6.75 0 0 1 6.75 6.75V18h-45v-2.25ZM42.75 49.5h-31.5a6.75 6.75 0 0 1-6.75-6.75V22.5h45v20.25a6.75 6.75 0 0 1-6.75 6.75Z" />
        <Path d="M27 37.125a3.375 3.375 0 1 0 0-6.75 3.375 3.375 0 0 0 0 6.75ZM15.75 37.125a3.375 3.375 0 1 0 0-6.75 3.375 3.375 0 0 0 0 6.75ZM38.25 37.125a3.375 3.375 0 1 0 0-6.75 3.375 3.375 0 0 0 0 6.75Z" />
      </G>
      <Defs>
        <ClipPath id="a">
          <Path fill="#fff" d="M0 0h54v54H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
export default IconComponent;
