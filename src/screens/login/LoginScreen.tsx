import React from 'react';
import { Keyboard, SafeAreaView, TouchableOpacity, TouchableWithoutFeedback, View, Text, Linking } from 'react-native';

import CustomInput from "../../components/CustomInput/Custominput";
import MainButton from '../../components/MainButton/MainButton';


import styles from "./LoginStyle"
import { LogoNameIcon } from '../../../assets/icons/index';


import { TScreenProps } from '../../services/types/navigation';
import { useNavigation } from '@react-navigation/native'





export default function LoginScreen() {
    const navigation = useNavigation<TScreenProps>()


    


    const onAgreement = async () => {
        const url =
            'https://drive.google.com/file/d/1Vehn17g6mLm7x1KeKYxJptGwF_beyNl-/view?usp=sharing';
        Linking.openURL(url);
    };


    const onCodeInputScreen = () => {
        navigation.navigate('CodeInput')
    }




    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <SafeAreaView style={styles.container}>

                <View style={styles.content}>
                    <View style={{ marginBottom: 35 }}>
                        <LogoNameIcon />
                        <View style={styles.divider}></View>
                    </View>
                    <Text style={styles.title}>Введите номер телефона</Text>
                    <CustomInput
                        placeholder='+7'
                        type="number"
                    />

                    <MainButton
                        onPress={onCodeInputScreen}
                        title={"Получить код"}
                        w={0.8}
                        h={47}
                        disabled={true}
                    ></MainButton>
                    <View>
                        <TouchableOpacity onPress={onAgreement} style={styles.agreement}>
                            <Text style={styles.agreementTitle}>Правила использования</Text>
                        </TouchableOpacity>
                    </View>

                </View>

            </SafeAreaView>
        </TouchableWithoutFeedback>
    );
}