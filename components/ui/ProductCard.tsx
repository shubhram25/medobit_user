import React from 'react';
import { View, StyleSheet, ImageSourcePropType } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/ThemedText';
import { useThemeColor } from '@/hooks/useThemeColor';
import Button from './Button';

type Props = {
    title: string;
    price: string;
    image?: ImageSourcePropType;
};

export default function ProductCard({ title, price, image }: Props) {
    const card = useThemeColor({}, 'card' as any);
    const border = useThemeColor({}, 'border' as any);
    const subtleText = useThemeColor({}, 'subtleText' as any);
    return (
        <View style={[styles.base, { backgroundColor: card, borderColor: border }]}>
            <Image
                source={image ?? require('@/assets/images/react-logo.png')}
                style={styles.image}
            />
            <ThemedText style={styles.title}>{title}</ThemedText>
            <ThemedText style={[styles.price, { color: subtleText }]}>{price}</ThemedText>
            <Button title="Add" style={{ marginTop: 8, alignSelf: 'flex-start' }} />
        </View>
    );
}

const styles = StyleSheet.create({
    base: {
        flex: 1,
        borderRadius: 12,
        borderWidth: 1,
        padding: 12,
    },
    image: {
        width: '100%',
        height: 100,
        borderRadius: 12,
        marginBottom: 8,
    },
    title: {
        marginBottom: 4,
    },
    price: {},
});


