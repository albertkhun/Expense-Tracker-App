import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, useWindowDimensions } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../utils/constants';

const Button = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary', // primary | outline | danger
  style,
}) => {
  const { width } = useWindowDimensions();
  const isSmall = width < 360;

  const bgColor = {
    primary: COLORS.primary,
    outline: 'transparent',
    danger: COLORS.danger,
  }[variant];

  const textColor = variant === 'outline' ? COLORS.primary : COLORS.white;
  const borderColor = variant === 'outline' ? COLORS.primary : 'transparent';

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[
        styles.button,
        {
          backgroundColor: bgColor,
          borderColor,
          borderWidth: variant === 'outline' ? 1.5 : 0,
          opacity: disabled ? 0.6 : 1,
          paddingVertical: isSmall ? SPACING.sm + 2 : SPACING.sm + 4,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} size="small" />
      ) : (
        <Text style={[styles.text, { color: textColor, fontSize: isSmall ? 14 : 16 }]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
  },
  text: {
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});

export default Button;
