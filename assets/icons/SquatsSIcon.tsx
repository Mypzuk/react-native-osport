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
          <Path
            fill={color}
            d="M20.21 11.25a5.631 5.631 0 0 0 5.626-5.625A5.631 5.631 0 0 0 20.21 0a5.631 5.631 0 0 0-5.625 5.625 5.631 5.631 0 0 0 5.625 5.625Zm0-7.5c1.035 0 1.876.841 1.876 1.875A1.877 1.877 0 0 1 20.21 7.5a1.877 1.877 0 0 1-1.875-1.875c0-1.034.841-1.875 1.875-1.875Zm18.71 11.156c0 1.036-.839 1.875-1.874 1.875h-12.97l-2.567 9.31a1.876 1.876 0 0 1-3.615-.996l2.293-8.314h-2.733c-.844 0-1.588.57-1.81 1.384L12.9 28.38a1.864 1.864 0 0 0 .32 1.634c.357.468.9.736 1.488.736h10.17c1.507 0 2.883.696 3.776 1.91a4.642 4.642 0 0 1 .697 4.175l-3.077 9.849a1.876 1.876 0 0 1-3.58-1.119l3.078-9.848a.92.92 0 0 0-.14-.835.92.92 0 0 0-.755-.382H14.708a5.583 5.583 0 0 1-4.468-2.208 5.583 5.583 0 0 1-.961-4.89l2.745-10.214a5.637 5.637 0 0 1 5.43-4.157h19.592c1.035 0 1.875.84 1.875 1.875Z"
          />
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
