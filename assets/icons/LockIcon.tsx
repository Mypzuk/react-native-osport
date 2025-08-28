import * as React from 'react';
import { ClipPath, Defs, G, Path, Svg } from 'react-native-svg';

function IconComponent() {
  return (
    <Svg
      width={17}
      height={17}
      fill="none"
    >
      <G fill="#666" fillOpacity={0.7} clipPath="url(#a)">
        <Path d="M13.49 6.028V4.99a4.99 4.99 0 0 0-9.98 0v1.038a3.92 3.92 0 0 0-2.138 3.487v3.564A3.925 3.925 0 0 0 5.292 17h6.416a3.925 3.925 0 0 0 3.92-3.92V9.514a3.92 3.92 0 0 0-2.138-3.487ZM8.5 2.138a2.851 2.851 0 0 1 2.851 2.852v.605H5.65V4.99A2.851 2.851 0 0 1 8.5 2.138Zm4.99 10.941c0 .985-.798 1.782-1.782 1.782H5.293A1.782 1.782 0 0 1 3.51 13.08V9.515c0-.984.797-1.782 1.782-1.782h6.415c.984 0 1.782.798 1.782 1.782v3.564Z" />
        <Path d="M8.143 9.872h.713a1.07 1.07 0 0 1 0 2.139h-.713a1.07 1.07 0 1 1 0-2.139Z" />
      </G>
      <Defs>
        <ClipPath id="a">
          <Path fill="#fff" d="M0 0h17v17H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
export default IconComponent;
