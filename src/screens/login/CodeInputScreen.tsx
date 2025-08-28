import React, { useState, useEffect } from 'react';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import { CodeField, Cursor, useBlurOnFulfill, useClearByFocusCell } from 'react-native-confirmation-code-field';
import { useNavigation } from '@react-navigation/native';
import { TScreenProps } from '../../services/types/navigation';

import { LogoNameIcon } from '../../../assets/icons/index';
import styles from './CodeInputStyle';
import { Colors } from '../../constants/colors';

const CELL_COUNT = 5;

export default function CodeInputScreen() {
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);
  
  const navigation = useNavigation<TScreenProps>();

  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  // Проверка, когда заполнили все ячейки
  useEffect(() => {
    if (value.length === CELL_COUNT) {
      if (value === '11111') {
        setError(false);
        navigation.navigate('Acquaintance');
      } else {
        setError(true);
      }
    }
  }, [value]);

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.logoContainer}>
        <LogoNameIcon />
      </View>

      <View style={styles.container}>
        <Text style={styles.title}>Введите код</Text>
        <Text style={styles.subtitle}>Отправили на номер +7 (999) 123-45-67</Text>

        <CodeField
          ref={ref}
          {...props}
          value={value}
          onChangeText={(text) => {
            setError(false); // Сбрасываем ошибку при любом изменении
            setValue(text);
          }}
          cellCount={CELL_COUNT}
          rootStyle={styles.codeFieldRoot}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          renderCell={({ index, symbol, isFocused }) => (
            <Text
              key={index}
              style={[
                styles.cell,
                isFocused && styles.focusCell,
                error && { borderColor: Colors.ERROR_70, color: Colors.ERROR_70 }
              ]}
              onLayout={getCellOnLayoutHandler(index)}
            >
              {symbol || (isFocused ? <Cursor /> : null)}
            </Text>
          )}
        />

        {error && (
          <Text style={{ color: Colors.ERROR_70, marginTop: 10, fontSize: 14 }}>
            Неверный код
          </Text>
        )}

        <View style={styles.divider}></View>

        <TouchableOpacity onPress={() => console.log("Запросить SMS")}>
          <Text style={styles.repeatCode}>Запросить код еще раз</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
