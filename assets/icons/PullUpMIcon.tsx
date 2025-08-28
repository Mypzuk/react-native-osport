import * as React from 'react';
import { ClipPath, Defs, G, Mask, Path, Svg } from 'react-native-svg';

function IconComponent({color} :{color:string}) {
  return (
    <Svg
      width={64}
      height={64}
      fill="none"
    >
      <G clipPath="url(#a)">
        <Mask
          id="b"
          width={64}
          height={64}
          x={0}
          y={0}
          maskUnits="userSpaceOnUse"
        >
          <Path fill="#fff" d="M64 0H0v64h64V0Z" />
        </Mask>
        <G mask="url(#b)">
          <Mask
            id="c"
            width={64}
            height={64}
            x={0}
            y={0}
            maskUnits="userSpaceOnUse"
          >
            <Path fill="#fff" d="M0 0h64v64H0V0Z" />
          </Mask>
          <G
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            strokeWidth={5}
            mask="url(#c)"
          >
            <Path d="M27 7.496a5 5 0 1 1 10 0 5 5 0 0 1-10 0ZM37 34.246v7.5l2.291 8.748a3.75 3.75 0 0 1-.627 3.2l-.789 1.052M10.625 20.496l5.958 7.092a2.5 2.5 0 0 0 3.831-.003l6.461-7.714M53.375 20.495l-6.066 7.108a2.5 2.5 0 0 1-3.83-.032l-6.354-7.701M32 61.496l-6.409-7.774a3.75 3.75 0 0 1-.736-3.327L27 42.121V20.746M2.5 19.871h59M2.5 14.996v46.5M61.5 14.996v46.5M27 41.5h9.875" />
          </G>
        </G>
      </G>
      <Defs>
        <ClipPath id="a">
          <Path fill="#fff" d="M0 0h64v64H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
export default IconComponent;
