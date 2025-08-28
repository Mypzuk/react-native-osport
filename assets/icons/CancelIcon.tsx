import * as React from 'react';
import { Circle, Defs, G, Path, Svg } from 'react-native-svg';

function IconComponent({ opacity }: { opacity: number }) {
  return (
    <Svg
      width={95}
      height={95}
      fill="none"
    >
      <Circle
        cx={47.392}
        cy={47.392}
        r={47.392}
        fill="#F34235"
        fillOpacity={opacity}
      />
      <G fill="#fff" filter="url(#a)">
        <Path d="m64.293 21.955 8.571 8.51L32.102 71.52l-8.572-8.51zM48.224 55.289l8.51-8.572 16.242 16.126-8.511 8.572z" />
        <Path d="m23.412 30.652 8.51-8.572 16.241 16.126-8.51 8.572z" />
      </G>
      <Defs></Defs>
    </Svg>
  );
}
export default IconComponent;
