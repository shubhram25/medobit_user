import { DarkTheme, DefaultTheme, ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';
import { useEffect } from 'react';
import { useFonts } from 'expo-font';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { ThemeProvider, useTheme } from '@/contexts/ThemeContext';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';

function AppContent() {
  const { actualTheme } = useTheme();
  const { isAuthenticated, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (!loaded || isLoading) return;

    console.log('Layout: Auth check - isAuthenticated:', isAuthenticated, 'segments:', segments);

    const inAuthGroup = segments[0] === '(tabs)';
    const currentRoute = segments[0];

    // Re-enabled authentication redirects
    console.log('Layout: Checking authentication redirects');

    // Only redirect if user is authenticated and trying to access auth pages
    if (isAuthenticated && (currentRoute === 'welcome' || currentRoute === 'login' || currentRoute === 'register')) {
      console.log('Layout: Redirecting authenticated user to main app');
      // User is authenticated but on auth pages, redirect to main app
      router.replace('/(tabs)');
    } else if (!isAuthenticated && inAuthGroup) {
      console.log('Layout: Redirecting unauthenticated user to welcome');
      // User is not authenticated but trying to access main app, redirect to welcome
      router.replace('/welcome');
    }
    // Don't redirect if user is not authenticated and on welcome/login/register pages
  }, [isAuthenticated, segments, loaded, isLoading]);

  if (!loaded || isLoading) {
    // Show loading screen while fonts are loading or auth is being checked
    return null;
  }

  return (
    <NavigationThemeProvider value={actualTheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="welcome" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="register" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
        <Stack.Screen name="profile/edit" options={{ headerShown: false }} />
        <Stack.Screen name="profile/orders" options={{ headerShown: false }} />
        <Stack.Screen name="profile/appointments" options={{ headerShown: false }} />
        <Stack.Screen name="profile/prescriptions" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style={actualTheme === 'dark' ? 'light' : 'dark'} />
    </NavigationThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </AuthProvider>
  );
}
