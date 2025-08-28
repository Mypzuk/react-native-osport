import * as React from 'react';
import { Defs, LinearGradient, Path, Stop, Svg } from 'react-native-svg';

function IconComponent() {
  return (
    <Svg
      width={40}
      height={40}
      fill="none"
    >
      <Path
        fill="url(#a)"
        fillRule="evenodd"
        d="m21.133 28.653-4.663 10a1.25 1.25 0 0 1-2.201.122l-3.08-5.064-5.86.895a1.251 1.251 0 0 1-1.321-1.763l4.589-9.84a1.25 1.25 0 0 1 1.643-.613l10.27 4.594a1.25 1.25 0 0 1 .623 1.67Z"
        clipRule="evenodd"
      />
      <Path
        fill="url(#b)"
        fillRule="evenodd"
        d="m18.867 28.653 4.663 10a1.25 1.25 0 0 0 2.201.122l3.08-5.064 5.859.895a1.251 1.251 0 0 0 1.322-1.763l-4.589-9.84a1.25 1.25 0 0 0-1.643-.613l-10.27 4.594a1.25 1.25 0 0 0-.623 1.67Z"
        clipRule="evenodd"
      />
      <Path
        fill="url(#c)"
        fillRule="evenodd"
        d="M20 1.875c7.244 0 13.125 5.881 13.125 13.125S27.244 28.125 20 28.125 6.875 22.244 6.875 15 12.756 1.875 20 1.875Z"
        clipRule="evenodd"
      />
      <Path
        fill="url(#d)"
        fillRule="evenodd"
        d="M20 .625C27.934.625 34.375 7.066 34.375 15S27.934 29.375 20 29.375 5.625 22.934 5.625 15 12.066.625 20 .625Zm0 2.5C13.446 3.125 8.125 8.446 8.125 15S13.446 26.875 20 26.875 31.875 21.554 31.875 15 26.554 3.125 20 3.125Z"
        clipRule="evenodd"
      />
      <Path
        fill="url(#e)"
        d="M30 15c0 1.331-.262 2.6-.731 3.756a10.055 10.055 0 0 1-5.519 5.513A9.973 9.973 0 0 1 20 25c-5.512 0-10-4.488-10-10S14.488 5 20 5s10 4.488 10 10Z"
      />
      <Path
        fill="url(#f)"
        d="M29.269 18.756a10.055 10.055 0 0 1-5.519 5.513l-4.644-4.65 1.731-9.294 8.432 8.431Z"
      />
      <Path
        fill="#FEF156"
        d="M21.25 18.75a1.25 1.25 0 0 1-2.5 0v-5.766l-.23.077a1.25 1.25 0 1 1-.79-2.372l1.874-.625a1.249 1.249 0 0 1 1.646 1.186v7.5Z"
      />
      <Defs>
        <LinearGradient
          id="a"
          x1={9.377}
          x2={16.247}
          y1={38.158}
          y2={22.216}
          gradientUnits="userSpaceOnUse"
        >
          <Stop offset={0.165} stopColor="#32EAAD" />
          <Stop offset={0.456} stopColor="#20D39C" />
          <Stop offset={0.691} stopColor="#19B589" />
        </LinearGradient>
        <LinearGradient
          id="b"
          x1={30.622}
          x2={23.753}
          y1={38.158}
          y2={22.216}
          gradientUnits="userSpaceOnUse"
        >
          <Stop offset={0.165} stopColor="#32EAAD" />
          <Stop offset={0.545} stopColor="#20D39C" />
          <Stop offset={0.616} stopColor="#1CC291" />
          <Stop offset={0.691} stopColor="#19B589" />
        </LinearGradient>
        <LinearGradient
          id="c"
          x1={20}
          x2={20}
          y1={1.875}
          y2={28.125}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FEF156" />
          <Stop offset={0.706} stopColor="#FFC242" />
          <Stop offset={0.818} stopColor="#FFC042" />
          <Stop offset={0.874} stopColor="#FFB842" />
          <Stop offset={0.918} stopColor="#FEAB41" />
          <Stop offset={0.955} stopColor="#FD9840" />
          <Stop offset={0.988} stopColor="#FC803F" />
          <Stop offset={1} stopColor="#FC753F" />
        </LinearGradient>
        <LinearGradient
          id="d"
          x1={5.625}
          x2={34.375}
          y1={15}
          y2={15}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FEF156" />
          <Stop offset={0.447} stopColor="#FFC242" />
          <Stop offset={1} stopColor="#FC753F" />
        </LinearGradient>
        <LinearGradient
          id="e"
          x1={10}
          x2={30}
          y1={15}
          y2={15}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FEF156" />
          <Stop offset={0.258} stopColor="#FFD84B" />
          <Stop offset={0.522} stopColor="#FFC242" />
          <Stop offset={0.619} stopColor="#FFBD42" />
          <Stop offset={0.74} stopColor="#FEAD41" />
          <Stop offset={0.874} stopColor="#FD9440" />
          <Stop offset={1} stopColor="#FC753F" />
        </LinearGradient>
        <LinearGradient
          id="f"
          x1={26.694}
          x2={19.488}
          y1={21.698}
          y2={14.491}
          gradientUnits="userSpaceOnUse"
        >
          <Stop offset={0.206} stopColor="#F99E0D" stopOpacity={0} />
          <Stop offset={0.318} stopColor="#F49020" stopOpacity={0.078} />
          <Stop offset={0.544} stopColor="#E86D50" stopOpacity={0.233} />
          <Stop offset={0.64} stopColor="#E25D66" stopOpacity={0.3} />
        </LinearGradient>
      </Defs>
    </Svg>

  );
}
export default IconComponent;
