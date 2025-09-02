/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#059669'; // Deep green primary
const tintColorDark = '#10B981'; // Bright green for dark mode

export const Colors = {
  light: {
    text: '#000000',
    background: '#F6F7FB',
    tint: tintColorLight,
    icon: '#64748B',
    tabIconDefault: '#94A3B8',
    tabIconSelected: tintColorLight,
    subtleText: '#6B7280',
    muted: '#F3F4F6',
    card: '#FFFFFF',
    border: '#E6E8EF',
    success: '#059669', // Deep green
    warning: '#F59E0B',
    error: '#EF4444',
    primary: '#059669', // Deep green
    primaryLight: '#10B981',
    primaryDark: '#047857',
    accent: '#34D399',
    surface: '#F0FDF4',
    surfaceVariant: '#DCFCE7',
  },
  dark: {
    text: '#FFFFFF',
    background: '#121212',
    tint: tintColorDark,
    icon: '#888888',
    tabIconDefault: '#666666',
    tabIconSelected: tintColorDark,
    subtleText: '#888888',
    muted: '#1E1E1E',
    card: '#1E1E1E',
    border: '#333333',
    success: '#10B981', // Bright green for dark mode
    warning: '#FBBF24',
    error: '#EF4444',
    primary: '#10B981', // Bright green
    primaryLight: '#34D399',
    primaryDark: '#059669',
    accent: '#6EE7B7',
    surface: '#121212',
    surfaceVariant: '#1E1E1E',
  },
};
