import * as React from 'react';
import {ClipPath, Defs, G, Mask, Path, Svg} from 'react-native-svg';

function IconComponent({color}: {color: string}) {
  return (
    <Svg width={48} height={48} fill="none">
      <G clipPath="url(#a)">
        <Mask
          id="b"
          width={48}
          height={48}
          x={0}
          y={0}
          maskUnits="userSpaceOnUse">
          <Path fill="#fff" d="M48 0H0v48h48V0Z" />
        </Mask>
        <G mask="url(#b)">
          <Path
            fill={color}
            d="M42.381 19.5c.664 0 1.34-.118 1.995-.368a5.631 5.631 0 0 0 3.256-7.258 5.631 5.631 0 0 0-7.259-3.256 5.63 5.63 0 0 0-3.255 7.258 5.634 5.634 0 0 0 5.263 3.624Zm-.673-7.377a1.879 1.879 0 0 1 2.42 1.085 1.877 1.877 0 0 1-1.086 2.42 1.877 1.877 0 0 1-2.42-1.086 1.877 1.877 0 0 1 1.086-2.419Zm-5.245 5.398a5.602 5.602 0 0 0-5.312-4.021 5.603 5.603 0 0 0-2.18.408l-12.707 5.087a5.585 5.585 0 0 0-3.115 3.003 5.584 5.584 0 0 0-.059 4.336l.725 1.802L0 33.596l.007.02H0v6.28h47.999v-3.75h-5.946l-5.59-18.625ZM16.57 24.935a1.862 1.862 0 0 1 .02-1.446c.2-.463.57-.819 1.042-1.002l12.74-5.1a1.87 1.87 0 0 1 2.5 1.208l5.267 17.552H3.75l27.24-10.768-1.073-3.608-12.615 4.987-.733-1.823Z"
          />
        </G>
      </G>
      <Defs>
        <ClipPath id="a">
          <Path fill="#fff" d="M0 0h48v48H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
export default IconComponent;
