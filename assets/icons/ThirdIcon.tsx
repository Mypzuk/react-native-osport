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
        d="M30 15a9.9 9.9 0 0 1-.431 2.9 10.037 10.037 0 0 1-6.669 6.669A9.9 9.9 0 0 1 20 25c-5.512 0-10-4.488-10-10S14.488 5 20 5s10 4.488 10 10Z"
      />
      <Path
        fill="url(#f)"
        fillRule="evenodd"
        d="M29.569 17.9a10.037 10.037 0 0 1-6.67 6.669l-5.205-5.206 4.756-.144-3.356-3.363.518-.412-2.387-2.388 5.037-2.462L29.57 17.9Z"
        clipRule="evenodd"
      />
      <Path
        fill="#FCB043"
        d="M23.281 17.031A3.285 3.285 0 0 1 20 20.313a3.277 3.277 0 0 1-3.029-2.018 1.25 1.25 0 0 1 2.306-.965.782.782 0 1 0 .723-1.08 1.25 1.25 0 0 1 0-2.5.782.782 0 0 0 0-1.563.78.78 0 0 0-.721.482 1.25 1.25 0 0 1-2.308-.964A3.275 3.275 0 0 1 20 9.687a3.285 3.285 0 0 1 3.281 3.282c0 .766-.264 1.472-.706 2.031.442.56.706 1.265.706 2.031Z"
      />
      <Defs>
        <LinearGradient
          id="a"
          x1={11.076}
          x2={15.342}
          y1={34.283}
          y2={24.19}
          gradientUnits="userSpaceOnUse"
        >
          <Stop offset={0} stopColor="#A47AF4" />
          <Stop offset={0.344} stopColor="#8954DD" />
          <Stop offset={0.735} stopColor="#6936BA" />
        </LinearGradient>
        <LinearGradient
          id="b"
          x1={28.924}
          x2={24.657}
          y1={34.283}
          y2={24.19}
          gradientUnits="userSpaceOnUse"
        >
          <Stop offset={0} stopColor="#A47AF4" />
          <Stop offset={0.344} stopColor="#8954DD" />
          <Stop offset={0.735} stopColor="#6936BA" />
        </LinearGradient>
        <LinearGradient
          id="c"
          x1={20}
          x2={20}
          y1={1.875}
          y2={28.125}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#F9CB8F" />
          <Stop offset={0.447} stopColor="#FCB043" />
          <Stop offset={1} stopColor="#DF781B" />
        </LinearGradient>
        <LinearGradient
          id="d"
          x1={5.625}
          x2={34.375}
          y1={15}
          y2={15}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FCB043" />
          <Stop offset={0.744} stopColor="#DF781B" />
          <Stop offset={0.811} stopColor="#DC761A" />
          <Stop offset={0.869} stopColor="#D16F18" />
          <Stop offset={0.925} stopColor="#BF6215" />
          <Stop offset={0.978} stopColor="#A65210" />
          <Stop offset={1} stopColor="#99490D" />
        </LinearGradient>
        <LinearGradient
          id="e"
          x1={10}
          x2={30}
          y1={15}
          y2={15}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FCB043" />
          <Stop offset={0.111} stopColor="#F4A037" />
          <Stop offset={0.301} stopColor="#E88A28" />
          <Stop offset={0.484} stopColor="#E17D1E" />
          <Stop offset={0.65} stopColor="#DF781B" />
          <Stop offset={0.744} stopColor="#DC761A" />
          <Stop offset={0.823} stopColor="#D16F18" />
          <Stop offset={0.897} stopColor="#C06315" />
          <Stop offset={0.967} stopColor="#A85310" />
          <Stop offset={1} stopColor="#99490D" />
        </LinearGradient>
        <LinearGradient
          id="f"
          x1={27.642}
          x2={18.914}
          y1={22.642}
          y2={13.914}
          gradientUnits="userSpaceOnUse"
        >
          <Stop offset={0.206} stopColor="#C15C08" stopOpacity={0} />
          <Stop offset={0.384} stopColor="#C1551B" stopOpacity={0.123} />
          <Stop offset={0.64} stopColor="#C1473C" stopOpacity={0.3} />
        </LinearGradient>
      </Defs>
    </Svg>
  );
}
export default IconComponent;
