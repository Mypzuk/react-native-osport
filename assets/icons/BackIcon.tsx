import * as React from 'react';
import { Path, Svg } from 'react-native-svg';

function IconComponent({color}:{color: string}) {
  return (
    <Svg
      width={12}
      height={23}
      fill="none"
    >
      <Path
        fill={color}
        d="M4.342 12.595a1.541 1.541 0 0 1 0-2.19l7.076-7.06a1.542 1.542 0 1 0-2.174-2.19L2.168 8.232a4.625 4.625 0 0 0 0 6.536l7.076 7.076a1.542 1.542 0 0 0 2.174-2.189l-7.076-7.06Z"
      />
    </Svg>
  );
}
export default IconComponent;
