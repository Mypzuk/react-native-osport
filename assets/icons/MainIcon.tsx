import * as React from 'react';
import { Path, Svg } from 'react-native-svg';

function IconComponent({ color }: { color: string }) {
  return (
    <Svg
      width={40}
      height={40}
      fill="none"
    >
      <Path
        fill={color}
        d="M22.23 1.389a3.333 3.333 0 0 0-4.46 0L0 17.382v17.333a5.333 5.333 0 0 0 5.333 5.333h29.334A5.333 5.333 0 0 0 40 34.715V17.382L22.23 1.389ZM25 36.71H15v-8.377a5 5 0 0 1 10 0v8.377Zm11.667-2a2 2 0 0 1-2 2h-6.334v-8.377a8.333 8.333 0 1 0-16.666 0v8.377H5.333a2 2 0 0 1-2-2V18.865L20 3.865l16.667 15V34.71Z"
      />
    </Svg>
  );
}
export default IconComponent;
