import * as React from 'react';
import { ClipPath, Defs, G, Mask, Path, Svg } from 'react-native-svg';

function IconComponent({ color }: { color: string }) {
  return (
    <Svg
      width={89}
      height={89}
      fill="none"
    >
      <G clipPath="url(#a)">
        <Mask
          id="b"
          width={89}
          height={89}
          x={0}
          y={0}
          maskUnits="userSpaceOnUse"
        >
          <Path fill="#fff" d="M89 0H0v89h89V0Z" />
        </Mask>
        <G mask="url(#b)">
          <Mask
            id="c"
            width={89}
            height={89}
            x={0}
            y={0}
            maskUnits="userSpaceOnUse"
          >
            <Path fill="#fff" d="M0 0h89v89H0V0Z" />
          </Mask>
          <G
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            strokeWidth={5}
            mask="url(#c)"
          >
            <Path d="M37.547 10.424a6.953 6.953 0 1 1 13.906 0 6.953 6.953 0 0 1-13.906 0ZM51.453 47.623v10.43L54.64 70.22a5.216 5.216 0 0 1-.873 4.45l-1.097 1.462M14.776 28.502l8.285 9.863a3.477 3.477 0 0 0 5.327-.004l8.985-10.728M74.225 28.5l-8.436 9.886a3.477 3.477 0 0 1-5.326-.044l-8.836-10.71M44.5 85.518l-8.912-10.811a5.216 5.216 0 0 1-1.024-4.626l2.983-11.506V28.85M3.477 27.633h82.046M3.477 20.854v64.664M85.523 20.854v64.664M37.547 57.71h13.732" />
          </G>
        </G>
      </G>
      <Defs>
        <ClipPath id="a">
          <Path fill="#fff" d="M0 0h89v89H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
export default IconComponent;
