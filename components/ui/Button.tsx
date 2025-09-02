import React from 'react';
import { Pressable, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { useThemeColor } from '@/hooks/useThemeColor';

type Props = {
    title: string;
    onPress?: () => void;
    style?: ViewStyle;
    textStyle?: TextStyle;
    variant?: 'primary' | 'outline' | 'ghost';
    disabled?: boolean;
};

export default function Button({ title, onPress, style, textStyle, variant = 'primary', disabled }: Props) {
    const tint = useThemeColor({}, 'tint');
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    const text = useThemeColor({}, 'text');

    const baseStyle: ViewStyle = [
        styles.base,
        variant === 'primary' && { backgroundColor: tint, borderColor: tint },
        variant === 'outline' && { backgroundColor: card, borderColor: border },
        variant === 'ghost' && { backgroundColor: 'transparent', borderColor: 'transparent' },
        disabled && { opacity: 0.6 },
        style,
    ] as any;

    const txtColor = variant === 'primary' ? '#FFFFFF' : text;

    return (
        <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled} style={baseStyle}>
            <ThemedText style={[styles.text, { color: txtColor }, textStyle]}>{title}</ThemedText>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    base: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 10,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontWeight: '600',
    },
});


