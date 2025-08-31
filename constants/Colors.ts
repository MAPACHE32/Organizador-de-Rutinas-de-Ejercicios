/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#FF6B35';
const tintColorDark = '#FF8A65';

export const Colors = {
  light: {
    text: '#11181C',
    textSecondary: '#687076',
    background: '#FFFFFF',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    // Fitness app specific colors
    primary: '#FF6B35',
    primaryLight: '#FF8A65',
    primaryDark: '#E55722',
    secondary: '#4CAF50',
    secondaryLight: '#81C784',
    secondaryDark: '#388E3C',
    accent: '#2196F3',
    accentLight: '#64B5F6',
    surface: '#FFFFFF',
    surfaceVariant: '#F5F5F5',
    onSurface: '#1C1B1F',
    onSurfaceVariant: '#49454F',
    outline: '#E0E0E0',
    border: '#E0E0E0',
    success: '#4CAF50',
    warning: '#FF9800',
    error: '#F44336',
    info: '#2196F3',
    // Gradients
    gradientStart: '#FF6B35',
    gradientEnd: '#FF8A65',
    cardShadow: 'rgba(0, 0, 0, 0.1)',
  },
  dark: {
    text: '#ECEDEE',
    textSecondary: '#9BA1A6',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    // Fitness app specific colors
    primary: '#FF8A65',
    primaryLight: '#FFAB91',
    primaryDark: '#FF6B35',
    secondary: '#81C784',
    secondaryLight: '#A5D6A7',
    secondaryDark: '#66BB6A',
    accent: '#64B5F6',
    accentLight: '#90CAF9',
    surface: '#1E1E1E',
    surfaceVariant: '#2A2A2A',
    onSurface: '#E6E1E5',
    onSurfaceVariant: '#CAC4D0',
    outline: '#3A3A3A',
    border: '#3A3A3A',
    success: '#81C784',
    warning: '#FFB74D',
    error: '#EF5350',
    info: '#64B5F6',
    // Gradients
    gradientStart: '#FF8A65',
    gradientEnd: '#FFAB91',
    cardShadow: 'rgba(0, 0, 0, 0.3)',
  },
};
