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
        d="M30 15c0 .906-.125 1.788-.356 2.625a9.995 9.995 0 0 1-7.963 7.225c-.544.1-1.106.15-1.681.15-5.512 0-10-4.488-10-10S14.488 5 20 5s10 4.488 10 10Z"
      />
      <Path
        fill="url(#f)"
        fillRule="evenodd"
        d="M29.644 17.625a9.995 9.995 0 0 1-7.963 7.225l-5.256-5.256 4.706-.919L16.456 14l2.294-2.725 3.75-.794 7.144 7.144Z"
        clipRule="evenodd"
      />
      <Path
        fill="#E8F8FC"
        d="M22.656 20h-5.312a1.25 1.25 0 0 1-.663-2.31c1.85-1.16 4.413-3.391 4.413-4.566a1.251 1.251 0 0 0-2.5 0 1.25 1.25 0 0 1-2.5 0 3.754 3.754 0 0 1 3.75-3.75 3.754 3.754 0 0 1 3.75 3.75c0 1.566-1.236 3.139-2.563 4.375h1.625a1.25 1.25 0 0 1 0 2.5Z"
      />
      <Defs>
        <LinearGradient
          id="a"
          x1={11.379}
          x2={14.784}
          y1={33.775}
          y2={25.123}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FEF156" />
          <Stop offset={0.158} stopColor="#FEEB53" />
          <Stop offset={0.367} stopColor="#FEDA4C" />
          <Stop offset={0.581} stopColor="#FFC242" />
          <Stop offset={0.75} stopColor="#FEA241" />
          <Stop offset={1} stopColor="#FC753F" />
        </LinearGradient>
        <LinearGradient
          id="b"
          x1={28.621}
          x2={25.216}
          y1={33.775}
          y2={25.123}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FEF156" />
          <Stop offset={0.158} stopColor="#FEEB53" />
          <Stop offset={0.367} stopColor="#FEDA4C" />
          <Stop offset={0.581} stopColor="#FFC242" />
          <Stop offset={0.75} stopColor="#FEA241" />
          <Stop offset={1} stopColor="#FC753F" />
        </LinearGradient>
        <LinearGradient
          id="c"
          x1={20}
          x2={20}
          y1={1.875}
          y2={28.125}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#A4EEFF" />
          <Stop offset={0.836} stopColor="#02C0FC" />
          <Stop offset={1} stopColor="#27A6FF" />
        </LinearGradient>
        <LinearGradient
          id="d"
          x1={5.625}
          x2={34.375}
          y1={15}
          y2={15}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#A4EEFF" />
          <Stop offset={0.732} stopColor="#02C0FC" />
          <Stop offset={1} stopColor="#27A6FF" />
        </LinearGradient>
        <LinearGradient
          id="e"
          x1={10}
          x2={30}
          y1={15}
          y2={15}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#A4EEFF" />
          <Stop offset={0.732} stopColor="#02C0FC" />
          <Stop offset={1} stopColor="#27A6FF" />
        </LinearGradient>
        <LinearGradient
          id="f"
          x1={28.375}
          x2={17.272}
          y1={23.951}
          y2={12.848}
          gradientUnits="userSpaceOnUse"
        >
          <Stop offset={0.206} stopColor="#27A6FF" stopOpacity={0} />
          <Stop offset={0.395} stopColor="#2793FF" stopOpacity={0.104} />
          <Stop offset={0.749} stopColor="#2767FF" stopOpacity={0.3} />
        </LinearGradient>
      </Defs>
    </Svg>
  );
}
export default IconComponent;
