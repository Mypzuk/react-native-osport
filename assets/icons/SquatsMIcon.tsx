import * as React from 'react';
import { ClipPath, Defs, G, Mask, Path, Svg } from 'react-native-svg';

function IconComponent({color} :{color:string}) {
  return (
    <Svg
      width={64}
      height={64}
      fill="none"
    >
      <G clipPath="url(#a)">
        <Mask
          id="b"
          width={64}
          height={64}
          x={0}
          y={0}
          maskUnits="userSpaceOnUse"
        >
          <Path fill="#fff" d="M64 0H0v64h64V0Z" />
        </Mask>
        <G mask="url(#b)">
          <Path
            fill={color}
            d="M26.948 15c4.135 0 7.5-3.365 7.5-7.5 0-4.136-3.365-7.5-7.5-7.5-4.136 0-7.5 3.364-7.5 7.5 0 4.135 3.364 7.5 7.5 7.5Zm0-10c1.378 0 2.5 1.121 2.5 2.5 0 1.378-1.122 2.5-2.5 2.5a2.503 2.503 0 0 1-2.5-2.5c0-1.379 1.121-2.5 2.5-2.5Zm24.946 14.875a2.5 2.5 0 0 1-2.5 2.5H32.102l-3.423 12.414a2.501 2.501 0 0 1-4.82-1.329l3.056-11.085h-3.643a2.505 2.505 0 0 0-2.413 1.845L17.2 37.84a2.485 2.485 0 0 0 .425 2.178c.477.624 1.2.982 1.986.982h13.558a6.19 6.19 0 0 1 5.036 2.548 6.19 6.19 0 0 1 .93 5.566L35.03 62.245a2.501 2.501 0 0 1-4.772-1.491l4.104-13.132a1.226 1.226 0 0 0-.186-1.113c-.14-.19-.457-.51-1.008-.51H19.61a7.445 7.445 0 0 1-5.957-2.943 7.445 7.445 0 0 1-1.281-6.52l3.66-13.62a7.516 7.516 0 0 1 7.24-5.541h26.122a2.5 2.5 0 0 1 2.5 2.5Z"
          />
        </G>
      </G>
      <Defs>
        <ClipPath id="a">
          <Path fill="#fff" d="M0 0h64v64H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
export default IconComponent;
