import React, { useRef, useEffect } from 'react';
import { Pressable, Animated, Text } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { styles } from './ThemeToggle.styles';

export const ThemeToggle: React.FC = () => {
  const { theme, themeMode, toggleTheme } = useTheme();
  const slideAnim = useRef(new Animated.Value(themeMode === 'light' ? 0 : 1)).current;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: themeMode === 'light' ? 0 : 1,
      tension: 80,
      friction: 8,
      useNativeDriver: true,
    }).start();
  }, [themeMode]);

  const togglePosition = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 30], // Moves 28px to the right (50 - 22)
  });

  return (
    <Pressable
      style={[
        styles.container,
        {
          backgroundColor: themeMode === 'light' ? theme.colors.border : theme.colors.primary,
        },
      ]}
      onPress={toggleTheme}
    >
      {/* Toggle Circle */}
      <Animated.View
        style={[
          styles.toggle,
          {
            backgroundColor: theme.colors.card,
            transform: [{ translateX: togglePosition }],
          },
        ]}
      >
        <Text style={styles.icon}>
          {themeMode === 'light' ? '☀️' : '🌙'}
        </Text>
      </Animated.View>
    </Pressable>
  );
};