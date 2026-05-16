import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  Text,
  ActivityIndicator,
} from 'react-native';
import { colors, typography, spacing } from '../theme';

const Button = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
  size = 'md',
  style,
  textStyle,
}) => {
  const isDisabled = disabled || loading;

  const variants = {
    primary: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    secondary: {
      backgroundColor: colors.surface,
      borderColor: colors.primary,
    },
    tertiary: {
      backgroundColor: 'transparent',
      borderColor: colors.text.secondary,
    },
  };

  const sizes = {
    sm: {
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      minHeight: 36,
    },
    md: {
      paddingVertical: spacing.lg,
      paddingHorizontal: spacing.xl,
      minHeight: 48,
    },
    lg: {
      paddingVertical: spacing.xl,
      paddingHorizontal: spacing.xxl,
      minHeight: 56,
    },
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        variants[variant],
        sizes[size],
        isDisabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? colors.background : colors.primary}
          size="small"
        />
      ) : (
        <Text
          style={[
            styles.text,
            {
              color:
                variant === 'primary'
                  ? colors.background
                  : colors.text.primary,
            },
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  text: {
    ...typography.button,
  },
  disabled: {
    opacity: 0.5,
  },
});

export default Button;
