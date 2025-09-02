import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from './ThemedText';
import { ThemedView } from './ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useTheme } from '@/hooks/useTheme';

export function DarkModeDemo() {
  const { isDark, theme, changeTheme } = useTheme();
  const card = useThemeColor({}, 'card');
  const border = useThemeColor({}, 'border');
  const primary = useThemeColor({}, 'primary');
  const surface = useThemeColor({}, 'surface');
  const text = useThemeColor({}, 'text');
  const subtleText = useThemeColor({}, 'subtleText');

  const toggleTheme = () => {
    changeTheme(isDark ? 'light' : 'dark');
  };

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.card, { backgroundColor: card, borderColor: border }]}>
        <ThemedText style={styles.title}>Dark Mode Demo</ThemedText>
        <ThemedText style={[styles.subtitle, { color: subtleText }]}>
          Current theme: {theme} ({isDark ? 'Dark' : 'Light'})
        </ThemedText>
        
        <Pressable 
          style={[styles.toggleButton, { backgroundColor: primary }]} 
          onPress={toggleTheme}
        >
          <Ionicons 
            name={isDark ? 'sunny' : 'moon'} 
            size={20} 
            color="#FFFFFF" 
          />
          <ThemedText style={styles.toggleText}>
            Switch to {isDark ? 'Light' : 'Dark'} Mode
          </ThemedText>
        </Pressable>

        <View style={styles.colorPalette}>
          <View style={styles.colorSection}>
            <ThemedText style={styles.sectionTitle}>Primary Colors</ThemedText>
            <View style={styles.colorRow}>
              <View style={[styles.colorSwatch, { backgroundColor: primary }]} />
              <ThemedText style={styles.colorLabel}>Primary: {primary}</ThemedText>
            </View>
            <View style={[styles.colorSwatch, { backgroundColor: surface }]} />
            <ThemedText style={styles.colorLabel}>Surface: {surface}</ThemedText>
          </View>

          <View style={styles.colorSection}>
            <ThemedText style={styles.sectionTitle}>Text Colors</ThemedText>
            <View style={styles.colorRow}>
              <View style={[styles.colorSwatch, { backgroundColor: text }]} />
              <ThemedText style={styles.colorLabel}>Text: {text}</ThemedText>
            </View>
            <View style={[styles.colorSwatch, { backgroundColor: subtleText }]} />
            <ThemedText style={styles.colorLabel}>Subtle: {subtleText}</ThemedText>
          </View>

          <View style={styles.colorSection}>
            <ThemedText style={styles.sectionTitle}>Background Colors</ThemedText>
            <View style={styles.colorRow}>
              <View style={[styles.colorSwatch, { backgroundColor: card }]} />
              <ThemedText style={styles.colorLabel}>Card: {card}</ThemedText>
            </View>
            <View style={[styles.colorSwatch, { backgroundColor: border }]} />
            <ThemedText style={styles.colorLabel}>Border: {border}</ThemedText>
          </View>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 24,
  },
  toggleText: {
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: 8,
  },
  colorPalette: {
    gap: 20,
  },
  colorSection: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  colorSwatch: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  colorLabel: {
    fontSize: 14,
    fontFamily: 'monospace',
  },
});
