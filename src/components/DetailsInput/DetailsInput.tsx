import React, {useState, useEffect} from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Text,
  TextInput,
  View,
} from 'react-native';
import {Colors} from '../../../constants/index.ts';
import styles from './detailsInput.style.ts';
import {EditIcon} from '../../../assets/icons/index.ts';

interface DetailsInputProps {
  placeholder: string;
  secure: boolean;
  onChange: (name: string, value: string) => void;
  value: string | undefined;
  type: string;
  title: string;
  isForm?: boolean;
}

type PositionType = {
  start: number;
  end: number;
};

function DetailsInput({
  placeholder,
  secure,
  onChange,
  value,
  type,
  title,
  isForm,
}: DetailsInputProps) {
  const [text, setText] = useState<string>('');

  useEffect(() => {
    setText(value || '');
  }, [value]);

  const handleChangeText = (txt: string) => {
    setText(txt);
    onChange(type, txt);
  };

  return (
    <KeyboardAvoidingView behavior="height">
      <View style={styles.inputContainer}>
        <View style={styles.row}>
          <Text style={styles.title}>{title}</Text>
          <EditIcon />
        </View>
        <TextInput
          value={text}
          placeholder={placeholder}
          secureTextEntry={secure}
          placeholderTextColor={Colors.PLACEHOLDER_20}
          style={styles.input}
          onChangeText={handleChangeText}
          multiline={true}
          numberOfLines={1}
          keyboardType={
            type === 'height' || type === 'weight' ? 'numeric' : 'default'
          }
          returnKeyType={isForm ? 'done' : 'default'}
          blurOnSubmit={isForm}
          onSubmitEditing={isForm ? () => Keyboard.dismiss() : undefined}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

export default DetailsInput;
