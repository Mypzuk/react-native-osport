import * as React from 'react';
import {Path, Svg} from 'react-native-svg';

function IconComponent({color}: {color: string}) {
  return (
    <Svg width={60} height={48} fill="none">
      <Path
        d="M23.3073 29.3281H3.36621"
        stroke={color}
        strokeWidth="3.66319"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M23.3072 29.3286L29.5028 20.9531H16.3184"
        stroke={color}
        strokeWidth="3.66319"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M48.9729 30.7916C50.9972 30.7916 52.6383 29.1505 52.6383 27.1263C52.6383 25.1021 50.9972 23.4609 48.9729 23.4609C46.9487 23.4609 45.3076 25.1021 45.3076 27.1263C45.3076 29.1505 46.9487 30.7916 48.9729 30.7916Z"
        stroke={color}
        strokeWidth="3.66319"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M33.1848 29.3286H23.3066V32.579C23.3066 35.1372 25.3811 37.2117 27.9394 37.2117H45.2901L34.6617 20.9531L45.3073 24.7883"
        stroke={color}
        strokeWidth="3.66319"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M51.4135 29.8594L56.9663 37.2158H45.291"
        stroke={color}
        strokeWidth="3.66319"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
export default IconComponent;
