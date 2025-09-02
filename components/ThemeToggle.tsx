import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from './ThemedText';
import { useTheme } from '@/hooks/useTheme';
import { useThemeColor } from '@/hooks/useThemeColor';

export function ThemeToggle() {
  const { theme, changeTheme, isDark } = useTheme();
  const card = useThemeColor({}, 'card');
  const border = useThemeColor({}, 'border');
  const primary = useThemeColor({}, 'primary');
  const text = useThemeColor({}, 'text');
  const subtleText = useThemeColor({}, 'subtleText');

  const themes = [
    { key: 'light' as const, label: 'Light', icon: 'sunny' },
    { key: 'dark' as const, label: 'Dark', icon: 'moon' },
    { key: 'system' as const, label: 'System', icon: 'settings' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: card, borderColor: border }]}>
      <ThemedText style={styles.title}>Theme</ThemedText>
      <ThemedText style={[styles.subtitle, { color: subtleText }]}>
        Choose your preferred appearance
      </ThemedText>
      
      <View style={styles.optionsContainer}>
        {themes.map((themeOption) => (
          <Pressable
            key={themeOption.key}
            style={[
              styles.option,
              { 
                backgroundColor: theme === themeOption.key ? primary : 'transparent',
                borderColor: theme === themeOption.key ? primary : border,
              }
            ]}
            onPress={() => changeTheme(themeOption.key)}
          >
            <Ionicons
              name={themeOption.icon as any}
              size={20}
              color={theme === themeOption.key ? '#FFFFFF' : text}
            />
            <ThemedText
              style={[
                styles.optionText,
                { 
                  color: theme === themeOption.key ? '#FFFFFF' : text,
                  fontWeight: theme === themeOption.key ? '600' : '400'
                }
              ]}
            >
              {themeOption.label}
            </ThemedText>
            {theme === themeOption.key && (
              <Ionicons name="checkmark" size={16} color="#FFFFFF" />
            )}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 16,
  },
  optionsContainer: {
    gap: 8,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  optionText: {
    marginLeft: 12,
    flex: 1,
    fontSize: 16,
  },
});
