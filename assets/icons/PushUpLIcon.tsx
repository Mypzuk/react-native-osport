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
          <Path
            fill={color}
            d="M78.582 36.157c1.23 0 2.482-.22 3.7-.683 5.374-2.047 8.082-8.084 6.035-13.458-2.047-5.375-8.084-8.082-13.458-6.036-5.375 2.046-8.082 8.084-6.035 13.457 1.582 4.159 5.553 6.72 9.758 6.72Zm-1.249-13.679a3.45 3.45 0 0 1 1.233-.228c1.402 0 2.726.854 3.254 2.24a3.481 3.481 0 0 1-2.012 4.486 3.48 3.48 0 0 1-4.487-2.012 3.48 3.48 0 0 1 2.012-4.486Zm-9.724 10.01a10.388 10.388 0 0 0-9.85-7.457 10.39 10.39 0 0 0-4.042.757L30.156 35.22a10.355 10.355 0 0 0-5.777 5.566 10.355 10.355 0 0 0-.108 8.04l1.344 3.342L0 62.294l.014.034H0v11.647h88.998v-6.953H77.974L67.61 32.488ZM30.722 46.233a3.453 3.453 0 0 1 .036-2.68 3.453 3.453 0 0 1 1.932-1.858l23.622-9.457a3.468 3.468 0 0 1 4.636 2.24l9.767 32.544H6.954L57.46 47.057l-1.99-6.69-23.39 9.246-1.359-3.38Z"
          />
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
