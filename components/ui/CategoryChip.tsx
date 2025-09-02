import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { useThemeColor } from '@/hooks/useThemeColor';

type Props = {
    label: string;
    active?: boolean;
    style?: ViewStyle;
};

export default function CategoryChip({ label, active, style }: Props) {
    const tint = useThemeColor({}, 'tint');
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    return (
        <View
            style={[
                styles.base,
                { backgroundColor: card, borderColor: active ? tint : border },
                active && { shadowColor: tint, shadowOpacity: 0.15, shadowRadius: 8 },
                style,
            ]}
        >
            <ThemedText style={[active && { color: tint }]}>{label}</ThemedText>
        </View>
    );
}

const styles = StyleSheet.create({
    base: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 999,
        borderWidth: 1,
        marginRight: 10,
    },
});


