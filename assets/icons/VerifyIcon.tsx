import * as React from 'react';
import { ClipPath, Defs, G, Path, Svg } from 'react-native-svg';

function IconComponent({opacity}:{opacity: number}) {
  return (
    <Svg
      width={96}
      height={96}
      fill="none"
    >
      <G clipPath="url(#a)" opacity={opacity}>
        <Path
          fill="#66BB6A"
          fillRule="evenodd"
          d="M48 0C21.515 0 0 21.515 0 48s21.515 48 48 48 48-21.515 48-48S74.485 0 48 0Z"
          clipRule="evenodd"
        />
        <Path
          fill="#4CAF50"
          fillRule="evenodd"
          d="M48 0c-.692 0-1.378.023-2.063.052C71.468 1.136 91.876 22.206 91.876 48c0 25.793-20.408 46.864-45.938 47.948.685.029 1.371.052 2.063.052 26.485 0 48-21.515 48-48S74.485 0 48 0Z"
          clipRule="evenodd"
        />
        <Path
          fill="#E8F5E9"
          d="M75.573 23.625a6.66 6.66 0 0 0-4.708 1.953L38.808 57.663 25.134 43.977c-2.582-2.585-6.834-2.585-9.416 0-2.582 2.585-2.582 6.835 0 9.42l16.084 16.099c3.836 3.839 10.177 3.839 14.013 0l34.467-34.499c2.582-2.584 2.582-6.835 0-9.42a6.659 6.659 0 0 0-4.708-1.952Z"
        />
        <Path
          fill="#C8E6C9"
          d="M75.573 23.625c-.707 0-1.401.118-2.062.334.988.322 1.898.87 2.646 1.619 2.582 2.584 2.582 6.835 0 9.42L41.69 69.495a9.789 9.789 0 0 1-4.944 2.66c3.178.663 6.63-.219 9.069-2.66l34.467-34.499c2.582-2.584 2.582-6.835 0-9.42a6.659 6.659 0 0 0-4.708-1.952Z"
        />
      </G>
      <Defs>
        <ClipPath id="a">
          <Path fill="#fff" d="M0 0h96v96H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}
export default IconComponent;
