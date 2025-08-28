import * as React from 'react';
import { Path, Svg } from 'react-native-svg';

function IconComponent() {
  return (
    <Svg
      width={36}
      height={36}
      fill="none"
    >
      <Path
        fill="#fff"
        d="M21.946 9.381H8.943l1.319-1.96A1.725 1.725 0 0 0 8.835 4.73H8.83a1.879 1.879 0 0 0-1.467.706l-4.057 5.072a.9.9 0 0 0 0 1.125l4.057 5.071a1.878 1.878 0 0 0 1.468.706h.003a1.724 1.724 0 0 0 1.427-2.692l-1.32-1.96h13.004a7.569 7.569 0 1 1 0 15.137h-3.68a1.688 1.688 0 0 0 0 3.375h3.68a10.944 10.944 0 1 0 0-21.888Z"
      />
    </Svg>
  );
}
export default IconComponent;
