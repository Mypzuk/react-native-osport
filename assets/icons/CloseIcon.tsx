import * as React from 'react';
import { Circle, Defs, G, Path, Svg } from 'react-native-svg';

function IconComponent() {
  return (
    <Svg
      width={67}
      height={67}
      fill="none"
    >
      <G filter="url(#a)">
        <Circle cx={33.392} cy={29.392} r={23.392} fill="#C74B4B" />
      </G>
      <G fill="#fff" filter="url(#b)">
        <Path d="m41.733 16.837 4.23 4.2-20.119 20.264-4.23-4.201zM33.802 33.287l4.201-4.231 8.016 7.96-4.201 4.23z" />
        <Path d="m21.556 21.127 4.2-4.23 8.016 7.958-4.2 4.23z" />
      </G>
      <Defs></Defs>
    </Svg>
  );
}
export default IconComponent;
