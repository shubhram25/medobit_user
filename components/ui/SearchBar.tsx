import React from 'react';
import { View, TextInput, StyleSheet, ViewStyle } from 'react-native';
import { useThemeColor } from '@/hooks/useThemeColor';

type Props = {
    placeholder?: string;
    style?: ViewStyle;
    value?: string;
    onChangeText?: (text: string) => void;
};

export default function SearchBar({ placeholder = 'Search', style, value, onChangeText }: Props) {
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    const subtle = useThemeColor({}, 'subtleText' as any);

    return (
        <View style={[styles.container, { backgroundColor: card, borderColor: border }, style]}>
            <TextInput
                placeholder={placeholder}
                placeholderTextColor={subtle}
                value={value}
                onChangeText={onChangeText}
                style={styles.input}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 12,
        borderWidth: 1,
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    input: {
        fontSize: 16,
    },
});


