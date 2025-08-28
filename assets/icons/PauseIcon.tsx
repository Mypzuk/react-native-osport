import * as React from 'react';
import { Path, Rect, Svg } from 'react-native-svg';

function IconComponent() {
  return (
    <Svg
      width={54}
      height={54}
      fill="none"
    >
      <Path
        fill="#fff"
        d="M27 0C12.087 0 0 12.086 0 27c0 14.91 12.086 26.993 27 26.993 14.912 0 27-12.085 27-26.992C54.002 12.086 41.912 0 27 0Zm0 49.488C14.58 49.488 4.51 39.423 4.51 27 4.51 14.584 14.58 4.507 27 4.507c12.42 0 22.488 10.075 22.488 22.494C49.49 39.423 39.42 49.488 27 49.488Z"
      />
      <Rect width={4} height={19} x={21} y={17} fill="#fff" rx={2} />
      <Rect width={4} height={19} x={29} y={17} fill="#fff" rx={2} />
    </Svg>
  );
}
export default IconComponent;
