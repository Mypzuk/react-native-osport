import * as React from 'react';
import { ClipPath, Defs, G, Mask, Path, Svg } from 'react-native-svg';

function IconComponent({ color }: { color: string }) {
  return (
    <Svg
      width={48}
      height={48}
      fill="none"
    >
      <G clipPath="url(#a)">
        <Mask
          id="b"
          width={48}
          height={48}
          x={0}
          y={0}
          maskUnits="userSpaceOnUse"
        >
          <Path fill="#fff" d="M48 0H0v48h48V0Z" />
        </Mask>
        <G mask="url(#b)">
          <Mask
            id="c"
            width={48}
            height={48}
            x={0}
            y={0}
            maskUnits="userSpaceOnUse"
          >
            <Path fill="#fff" d="M0 0h48v48H0V0Z" />
          </Mask>
          <G
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            strokeWidth={3}
            mask="url(#c)"
          >
            <Path d="M20.25 5.622a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM27.75 25.685v5.625l1.719 6.56c.217.83.044 1.715-.471 2.4l-.592.79M7.969 15.372l4.468 5.32c.75.892 2.125.891 2.873-.003l4.846-5.786M40.031 15.371l-4.55 5.332a1.875 1.875 0 0 1-2.872-.024l-4.765-5.777M24 46.122l-4.807-5.83a2.813 2.813 0 0 1-.552-2.496l1.609-6.205V15.56M1.875 14.903h44.25M1.875 11.247v34.875M46.125 11.247v34.875M20.25 31.125h7.406" />
          </G>
        </G>
      </G>
      <Defs>
        <ClipPath id="a">
          <Path fill="#fff" d="M0 0h48v48H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
export default IconComponent;
