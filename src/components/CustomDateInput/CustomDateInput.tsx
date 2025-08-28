import React, { useState, useRef } from 'react';
import {
  KeyboardAvoidingView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Colors } from '../../constants/colors';
import styles from './customDateInput.style';
import { formatToISODate } from '../../../utils/helpers/dateFormatting';

interface InputProps {
  placeholder: string;
  type: string;
  onChange: (name: string, value: string) => void;
  setErrorMsg: (text: string) => void;
  value: string | undefined;
  title?: string;
  isError?: boolean;
}

function CustomDateInput({
  placeholder,
  type,
  onChange,
  setErrorMsg,
  value,
  title,
  isError,
}: InputProps) {
  const [text, setText] = useState<string>(value ? formatToISODate(value) : '');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const isValidDate = (dateString: string) => {
    const parts = dateString.split('.');
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const year = parseInt(parts[2], 10);
  
    if (isNaN(day) || isNaN(month) || isNaN(year)) {
      return false;
    }
  
    const currentYear = new Date().getFullYear();
    const today = new Date();
  
    if (month < 1 || month > 12) {
      return false;
    }
    if (year < 0 || currentYear - year > 90 || currentYear - year < 0) {
      return false;
    }
  
    const date = new Date(year, month - 1, day);
    if (date.getTime() > today.getTime()) {
      return false;
    }
  
    return (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
    );
  };

  const handleChangeText = (txt: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    let formatted = txt.replace(/[^\d]/g, '');

    if (formatted.length > 2 && formatted.length <= 4) {
      formatted = formatted.slice(0, 2) + '.' + formatted.slice(2);
    } else if (formatted.length > 4) {
      formatted = formatted.slice(0, 2) + '.' + formatted.slice(2, 4) + '.' + formatted.slice(4, 8);
    }

    setText(formatted);

    timeoutRef.current = setTimeout(() => {
      if (isValidDate(formatted)) {
        setErrorMsg('');
        onChange(type, formatToISODate(formatted));
      } else {
        setErrorMsg('Неверный формат даты');
      }
    }, 2000);
  };

  return (
    <KeyboardAvoidingView behavior="height">
      <View style={styles.inputContainer}>
        {title && <Text style={styles.title}>{title}</Text>}
        <TextInput
          value={text}
          placeholder={placeholder}
          placeholderTextColor={Colors.PLACEHOLDER_20}
          style={isError ? styles.errInput : styles.input}
          onChangeText={handleChangeText}
          keyboardType="numeric"
          maxLength={10}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

export default CustomDateInput;
