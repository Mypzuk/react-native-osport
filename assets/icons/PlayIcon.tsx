import * as React from 'react';
import { Path, Svg } from 'react-native-svg';

function IconComponent({ color }: { color: string }) {
  return (
    <Svg
      width={54}
      height={54}
      fill="none"
    >
      <Path
        fill={color}
        d="m35.907 25.944-11.213-8.15a1.352 1.352 0 0 0-2.148 1.09v16.297a1.348 1.348 0 0 0 2.148 1.089l11.213-8.144a1.342 1.342 0 0 0 0-2.181Z"
      />
      <Path
        fill={color}
        d="M27 .003C12.087.003 0 12.09 0 27.004c0 14.91 12.086 26.992 27 26.992 14.912 0 27-12.084 27-26.992.002-14.914-12.088-27-27-27Zm0 49.488c-12.42 0-22.49-10.064-22.49-22.487C4.51 14.587 14.58 4.51 27 4.51c12.42 0 22.488 10.076 22.488 22.494C49.49 39.427 39.42 49.491 27 49.491Z"
      />
    </Svg>
  );
}
export default IconComponent;
