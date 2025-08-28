import * as React from 'react';
import { ClipPath, Defs, G, Mask, Path, Svg } from 'react-native-svg';

function IconComponent({ color }: { color: string }) {
  return (
    <Svg
      width={65}
      height={65}
      fill="none"
    >
      <G clipPath="url(#a)">
        <Mask
          id="b"
          width={65}
          height={65}
          x={0}
          y={0}
          maskUnits="userSpaceOnUse"

        >
          <Path fill="#fff" d="M64.5.5H.5v64h64V.5Z" />
        </Mask>
        <G mask="url(#b)">
          <Path
            fill={color}
            d="M57.008 26.5c.886 0 1.785-.158 2.66-.49 3.865-1.472 5.813-5.814 4.34-9.678-1.47-3.865-5.812-5.812-9.677-4.34-3.865 1.47-5.812 5.812-4.34 9.677 1.138 2.99 3.993 4.832 7.017 4.832Zm-.898-9.836a2.505 2.505 0 0 1 3.226 1.446 2.503 2.503 0 0 1-1.446 3.226 2.503 2.503 0 0 1-3.226-1.446 2.503 2.503 0 0 1 1.446-3.226Zm-6.992 7.198a7.47 7.47 0 0 0-7.083-5.362c-1-.013-1.98.17-2.907.544l-16.943 6.783a7.446 7.446 0 0 0-4.154 4.003 7.446 7.446 0 0 0-.077 5.782l.966 2.403L.5 45.295l.01.025H.5v8.375h63.999v-5H56.57l-7.453-24.833Zm-26.526 9.884a2.482 2.482 0 0 1 .026-1.927 2.483 2.483 0 0 1 1.39-1.336l16.986-6.8a2.494 2.494 0 0 1 3.334 1.61l7.023 23.402H5.501L41.82 34.34l-1.431-4.81-16.82 6.648-.977-2.43Z"
          />
        </G>
      </G>
      <Defs>
        <ClipPath id="a">
          <Path fill="#fff" d="M.5.5h64v64H.5z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
export default IconComponent;
