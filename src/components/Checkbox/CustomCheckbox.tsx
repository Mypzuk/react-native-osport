import React  from 'react';
import {
  TouchableOpacity,
  View,
} from 'react-native';
import styles from './customCheckbox.style';
import { CheckMarkIcon } from '../.././../assets/icons/index'

interface CustomCheckboxProps {
  isChecked:boolean,
   onPress: () => void;
}

function CustomCheckbox({
  isChecked, onPress
}: CustomCheckboxProps) {
 
  return (
    <TouchableOpacity onPress={onPress} style={styles.checkboxContainer}>
      <View style={styles.checkbox}>
        {isChecked && <CheckMarkIcon/>}
      </View>
    </TouchableOpacity>
  );
}

export default CustomCheckbox;
