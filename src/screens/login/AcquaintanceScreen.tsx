import { Keyboard, SafeAreaView, TouchableWithoutFeedback, View, Text, TouchableOpacity, Linking } from "react-native";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import styles from './AcquaintanceStyle';
import CustomInput from "../../components/CustomInput/Custominput";
import { useState } from 'react';
import CustomDateInput from "../../components/CustomDateInput/CustomDateInput";
import CustomCheckbox from "../../components/Checkbox/CustomCheckbox";
import MainButton from "../../components/MainButton/MainButton";

import { useNavigation } from '@react-navigation/native'
import { TScreenProps } from "../../services/types/navigation";

export default function AcquaintanceScreen() {

  const navigation = useNavigation<TScreenProps>();


  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isChecked, setIsChecked] = useState<boolean>(false);
  const changeChecked = () => {
    setIsChecked(!isChecked);
  };



  const [formData, setFormData] = useState<{
    name: string;
    last_name: string;
    birth_date: string;
    sex: string;
  }>({
    name: '',
    last_name: '',
    birth_date: '',
    sex: '',
  });



  const onMain = () => {
    navigation.navigate('TabsNavigator');
  };

  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };


  const [gender, setGender] = useState<{ type: string; isActive: boolean }[]>([
    { type: 'М', isActive: false },
    { type: 'Ж', isActive: false },
  ]);

  const changeGender = (type: string) => {
    const updatedGender = gender.map(item =>
      item.type === type
        ? { ...item, isActive: !item.isActive }
        : { ...item, isActive: false }
    );
    setGender(updatedGender);
  };





  const onAgreemant = async () => {
    const url =
      'https://drive.google.com/file/d/1Vehn17g6mLm7x1KeKYxJptGwF_beyNl-/view?usp=sharing';
    Linking.openURL(url);
  };


  // Проверяем, выбрана ли хотя бы одна кнопка
  const isAnySelected = gender.some(item => item.isActive);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.container}>
        <KeyboardAwareScrollView>
          <View style={styles.content}>
            <View>
              <Text style={styles.title}>Давай{'\n'}знакомиться</Text>
            </View>
            <View style={styles.divider} />
            <CustomInput type="text" placeholder="Имя" />
            <CustomInput type="text" placeholder="Фамилия" />

            <View style={styles.row}>
              {gender.map((item, ind) => (
                <View
                  key={ind}
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                  <TouchableOpacity
                    onPress={() => changeGender(item.type)}
                    style={[
                      item.isActive && item.type === 'М'
                        ? styles.activeLeftButton
                        : item.isActive && item.type === 'Ж'
                          ? styles.activeRightButton
                          : styles.button,
                    ]}>
                    <Text
                      style={[
                        item.isActive ? styles.btnActiveTitle : styles.btnTitle,
                      ]}>
                      {item.type}
                    </Text>
                  </TouchableOpacity>
                  {/* Разделитель показываем только если никто не выбран и это первая кнопка */}
                  {ind === 0 && !isAnySelected && (
                    <Text style={styles.btnTitle}>|</Text>
                  )}
                </View>
              ))}
            </View>

            <CustomDateInput
              placeholder={'дд.мм.гггг'}
              type={'birth_date'}
              value={formData.birth_date}
              onChange={handleChange}
              setErrorMsg={setErrorMsg}
              isError={errorMsg.length > 0 ? true : false}
            />


            <View style={styles.checkedRow}>
              <CustomCheckbox isChecked={isChecked} onPress={changeChecked} />
              <View style={styles.textWrapper}>
                <Text style={styles.termTitle}>
                  Продолжая, вы даете согласие{' '}
                </Text>
                <TouchableOpacity onPress={onAgreemant}>
                  <Text style={styles.termLink}>
                    на обработку персональных данных
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            {errorMsg.length > 0 && (
              <Text style={styles.errMsg}>{errorMsg}</Text>
            )}

            <MainButton
              title={'Зарегистрироваться'}
              onPress={onMain}
              h={47}
              w={0.8}
              disabled={true}
            />
            <View style={styles.divider} />



          </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}


