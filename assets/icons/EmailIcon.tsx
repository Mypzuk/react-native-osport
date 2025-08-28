import * as React from 'react';
import { ClipPath, Defs, G, Path, Svg } from 'react-native-svg';

function IconComponent() {
  return (
    <Svg
      width={32}
      height={32}
      fill="none"
    >
      <G clipPath="url(#a)">
        <Path
          fill="#2494FF"
          d="M16 31.5c8.56 0 15.5-6.94 15.5-15.5C31.5 7.44 24.56.5 16 .5 7.44.5.5 7.44.5 16c0 8.56 6.94 15.5 15.5 15.5Z"
        />
        <Path
          fill="#fff"
          d="m16 16.718 7.158-5.882a1.678 1.678 0 0 0-.87-.24H9.713c-.318 0-.615.087-.87.24L16 16.718Z"
        />
        <Path
          fill="#fff"
          d="m16 17.717-7.713-6.338c-.166.26-.263.57-.263.9v7.442c0 .928.757 1.684 1.687 1.684h12.577c.93 0 1.687-.756 1.687-1.684v-7.442c0-.33-.096-.64-.262-.9L16 17.717Z"
        />
      </G>
      <Defs>
        <ClipPath id="a">
          <Path fill="#fff" d="M0 0h32v32H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
export default IconComponent;
