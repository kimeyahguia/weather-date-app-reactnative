import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

const BURGUNDY   = '#2C0A0A';   
const CRIMSON    = '#6B0F1A';   
const CRIMSON_BD = '#8B1A2A';   
const GOLD       = '#C5973A';   
const WHITE      = '#FFFFFF';   

const BurgundyTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background:   BURGUNDY,
    card:         CRIMSON,
    text:         WHITE,
    border:       CRIMSON_BD,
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
          headerStyle:         { backgroundColor: CRIMSON },
          headerTintColor:     GOLD,
          headerTitleStyle:    { color: WHITE, fontWeight: '800' },
          contentStyle:        { backgroundColor: BURGUNDY },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{
            presentation:     'modal',
            title:            'MODAL',
            headerStyle:      { backgroundColor: CRIMSON },
            headerTintColor:  GOLD,
            headerTitleStyle: { color: WHITE, fontWeight: '800' },
          }}
        />
      </Stack>
      <StatusBar style="light" />
    </ThemeProvider>
  );
}