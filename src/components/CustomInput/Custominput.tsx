import { View, TextInput, Text } from "react-native";
import { useState } from "react";
import styles from "./customInput.style"

interface InputProps {
    placeholder: string;
    type?: 'number' | 'text';
}

export default function CustomInput({ placeholder, type = 'text' }: InputProps) {
    const [value, setValue] = useState(type === 'number' ? '+7 ' : '');

    const formatPhone = (text: string) => {
        // Оставляем только цифры, но без первой 7, т.к. она фиксирована
        let digits = text.replace(/\D/g, "").replace(/^7/, "");
        // Ограничиваем длину только номеров (10 цифр без кода страны)
        digits = digits.substring(0, 10);

        let formatted = '+7';
        if (digits.length > 0) formatted += ` (${digits.substring(0, 3)}`;
        if (digits.length >= 4) formatted += `) ${digits.substring(3, 6)}`;
        if (digits.length >= 7) formatted += `-${digits.substring(6, 8)}`;
        if (digits.length >= 9) formatted += `-${digits.substring(8, 10)}`;

        return formatted;
    };

    const handleChange = (text: string) => {
        if (!text.startsWith('+7')) {
            // Если пользователь пытается стереть +7 — возвращаем обратно
            setValue('+7 ');
            return;
        }
        setValue(formatPhone(text));
    };

    return (
        <View style={styles.inputContainer}>

            <TextInput
                style={[
                    type === 'number' ? styles.numberInput : styles.textInput
                ]}
                placeholder={placeholder}
                keyboardType={type === 'number' ? 'numeric' : 'default'}
                maxLength={18}
                value={value}
                onChangeText={type === 'number' ? handleChange : setValue}
            />
        </View>
    );
}
