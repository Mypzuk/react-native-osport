import * as React from 'react';
import { Defs, LinearGradient, Path, Stop, Svg } from 'react-native-svg';

function IconComponent() {
  return (
    <Svg
    width={169}
    height={170}
    fill="none"
  >
    <Path
      fill="url(#a)"
      d="M157.943 74.54V152.1c0 9.644-7.559 17.448-16.9 17.448H17.098c-9.341 0-16.9-7.804-16.9-17.448V74.54l66.94-68.905c6.602-6.782 17.263-6.782 23.865 0l66.94 68.905Z"
    />
    <Path
      fill="url(#b)"
      d="M30.335 19.981h97.637c9.341 0 16.9 7.804 16.9 17.448v100.802c0 9.644-7.559 17.448-16.9 17.448H30.335c-9.342 0-16.9-7.804-16.9-17.448V37.429c0-9.644 7.558-17.448 16.9-17.448Z"
    />
    <Path
      fill="url(#c)"
      d="M157.942 74.54V152.1c0 9.644-7.559 17.448-16.9 17.448H79.086l-.099-13.461 78.955-81.548Z"
    />
    <Path
      fill="url(#d)"
      d="M0 74.54V152.1c0 9.644 7.559 17.448 16.9 17.448h61.956l.099-13.461L0 74.54Z"
    />
    <Path
      fill="url(#e)"
      d="M153.057 164.369c-2.673 2.76-6.238 4.634-10.199 5.077l-126.354.069c-4.456-.171-8.483-2.113-11.388-5.146l62.022-64.032c6.601-6.816 17.296-6.816 23.897 0l62.022 64.032Z"
    />
    <Path
      fill="url(#f)"
      d="M140.844 103.608c15.55 0 28.156-13.014 28.156-29.068 0-16.054-12.606-29.068-28.156-29.068-15.55 0-28.156 13.014-28.156 29.068 0 16.054 12.606 29.068 28.156 29.068Z"
    />
    <Path
      fill="#fff"
      d="m139.326 93.01-2.971-13.87-13.434-3.067c-3.697-.851-3.994-6.168-.429-7.428l29.674-10.77c2.971-1.09 5.842 1.875 4.786 4.942l-10.397 30.636c-1.255 3.68-6.404 3.374-7.229-.443Z"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1={79.079}
        x2={79.079}
        y1={169.521}
        y2={0.554}
        gradientUnits="userSpaceOnUse"
      >
        <Stop offset={0.5} stopColor="#F56F00" />
        <Stop offset={1} stopColor="#FFA514" />
      </LinearGradient>
      <LinearGradient
        id="b"
        x1={79.14}
        x2={79.14}
        y1={155.686}
        y2={19.981}
        gradientUnits="userSpaceOnUse"
      >
        <Stop offset={0.3} stopColor="#F5D8B5" />
        <Stop offset={0.41} stopColor="#F8E4CA" />
        <Stop offset={0.54} stopColor="#FCEFDF" />
        <Stop offset={0.67} stopColor="#FEF6EB" />
        <Stop offset={0.8} stopColor="#FFF9F0" />
      </LinearGradient>
      <LinearGradient
        id="c"
        x1={93.031}
        x2={181.195}
        y1={183.929}
        y2={98.533}
        gradientUnits="userSpaceOnUse"
      >
        <Stop offset={0.2} stopColor="#F27100" />
        <Stop offset={0.8} stopColor="#FFCC4A" />
      </LinearGradient>
      <LinearGradient
        id="d"
        x1={64.91}
        x2={-23.253}
        y1={183.929}
        y2={98.533}
        gradientUnits="userSpaceOnUse"
      >
        <Stop offset={0.2} stopColor="#F27100" />
        <Stop offset={0.8} stopColor="#FFCC4A" />
      </LinearGradient>
      <LinearGradient
        id="e"
        x1={79.079}
        x2={79.079}
        y1={169.508}
        y2={95.217}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#FCA800" />
        <Stop offset={1} stopColor="#FFE736" />
      </LinearGradient>
      <LinearGradient
        id="f"
        x1={120.918}
        x2={162.02}
        y1={53.965}
        y2={93.776}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#42C0FF" />
        <Stop offset={0.32} stopColor="#30ADF1" />
        <Stop offset={0.98} stopColor="#017DD0" />
        <Stop offset={1} stopColor="#007CCF" />
      </LinearGradient>
    </Defs>
  </Svg>
  );
}
export default IconComponent;
