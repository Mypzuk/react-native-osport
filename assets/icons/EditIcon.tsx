import * as React from 'react';
import { ClipPath, Defs, G, Path, Svg } from 'react-native-svg';

function IconComponent() {
  return (
    <Svg
      width={14}
      height={14}
      fill="none"
    >
      <G fill="#4B87C7" clipPath="url(#a)">
        <Path d="M13.52.632a2.124 2.124 0 0 0-3.024 0l-1.36 1.381 3.003 3.004 1.36-1.36A2.125 2.125 0 0 0 13.52.632ZM8.13 3.02 2.187 8.962a.814.814 0 0 0-.135.185L.083 13.12a.708.708 0 0 0 .928.97l3.974-1.968a.813.813 0 0 0 .184-.135l5.943-5.943L8.13 3.02ZM13.45 14.162H7.075a.708.708 0 1 1 0-1.417h6.375a.708.708 0 0 1 0 1.417Z" />
      </G>
      <Defs>
        <ClipPath id="a">
          <Path fill="#fff" d="M0 0h14v14H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
export default IconComponent;
