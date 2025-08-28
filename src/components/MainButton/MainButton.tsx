import React from 'react';
import {
  Dimensions,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import styles from './mainButton.style';
import { Colors } from '../../constants/colors'

interface MainButtonProps {
  title: string;
  onPress: () => void;
  w: number;
  h: number;
  disabled: boolean;
  img?: any ;
  titleStyle?: object
}

function MainButton({ title, onPress, w, h, disabled, img, titleStyle }: MainButtonProps) {
  const { width } = Dimensions.get('screen');

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={!disabled}
      style={[
        styles.button,
        {
          height: h,
          width: width * w,
          backgroundColor: disabled ? Colors.BUTTON_BG : '#81ABD8'
        },
      ]}
    >
      {img && <View style={styles.image}>{img}</View>}
      <Text
        style={[styles.title, titleStyle,
        { textAlign: img ? 'left' : 'center', width: img ? width * 0.55 : width }
        ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

export default MainButton;
