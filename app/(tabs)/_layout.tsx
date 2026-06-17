import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

// ── Palette ──────────────────────────────────────────────
const BURGUNDY   = '#4A0E17';
const CRIMSON    = '#2A080C';
const GOLD       = '#D4AF37';
const WHITE      = '#FFFFFF';

const BurgundyTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background:   BURGUNDY,
    card:         CRIMSON,
    text:         WHITE,
    border:       '#4A0E17',
    primary:      GOLD,
    notification: GOLD,
  },
};

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  return (
    <ThemeProvider value={BurgundyTheme}>
      <Stack
        screenOptions={{
          headerShown:         false,   // ← tanggal ang lahat ng header globally
          contentStyle:        { backgroundColor: BURGUNDY },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{
            headerShown:    true,       // modal lang may header
            presentation:   'modal',
            title:          'MODAL',
            headerStyle:    { backgroundColor: CRIMSON },
            headerTintColor: GOLD,
            headerTitleStyle: { color: WHITE, fontWeight: '800' },
            headerShadowVisible: false,
          }}
        />
      </Stack>
      <StatusBar style="light" />
    </ThemeProvider>
  );
}