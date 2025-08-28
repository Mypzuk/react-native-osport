import * as React from 'react';
import { ClipPath, Defs, G, Mask, Path, Svg } from 'react-native-svg';

function IconComponent() {
  return (
    <Svg
      width={25}
      height={25}
      fill="none"
    >
      <G clipPath="url(#a)">
        <Mask
          id="b"
          width={25}
          height={25}
          x={0}
          y={0}
          maskUnits="userSpaceOnUse"
        >
          <Path fill="#fff" d="M25 0H0v25h25V0Z" />
        </Mask>
        <G fill="#fff" mask="url(#b)">
          <Path d="M11.954 15.625a1.041 1.041 0 0 0-1.042 1.042v3.125a3.125 3.125 0 0 1-3.125 3.125H5.208a3.125 3.125 0 0 1-3.125-3.125V5.208a3.125 3.125 0 0 1 3.125-3.125h2.58a3.125 3.125 0 0 1 3.124 3.125v3.125a1.041 1.041 0 1 0 2.084 0V5.208A5.214 5.214 0 0 0 7.787 0H5.208A5.215 5.215 0 0 0 0 5.208v14.584A5.215 5.215 0 0 0 5.208 25h2.58a5.215 5.215 0 0 0 5.208-5.208v-3.125a1.041 1.041 0 0 0-1.042-1.042Z" />
          <Path d="m23.82 10.29-4.777-4.777a1.043 1.043 0 1 0-1.473 1.473l4.44 4.44-15.76.032a1.042 1.042 0 0 0 0 2.083l15.821-.032-4.503 4.504a1.043 1.043 0 1 0 1.473 1.473l4.777-4.777a3.125 3.125 0 0 0 .002-4.419Z" />
        </G>
      </G>
      <Defs>
        <ClipPath id="a">
          <Path fill="#fff" d="M0 0h25v25H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
export default IconComponent;
