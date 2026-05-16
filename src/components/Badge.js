import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { colors, typography, spacing, radius } from '../theme';

const Badge = ({
  label,
  variant = 'primary',
  size = 'md',
  style,
}) => {
  const variants = {
    primary: { backgroundColor: colors.primary },
    success: { backgroundColor: colors.success },
    error: { backgroundColor: colors.error },
    warning: { backgroundColor: colors.warning },
    info: { backgroundColor: colors.info },
    secondary: { backgroundColor: colors.surface },
  };

  const sizes = {
    sm: {
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.sm,
    },
    md: {
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
    },
    lg: {
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
    },
  };

  const textColor = variant === 'secondary' ? colors.text.primary : colors.background;

  return (
    <View style={[styles.badge, variants[variant], sizes[size], style]}>
      <Text style={[styles.text, { color: textColor }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    ...typography.caption,
    fontWeight: '600',
  },
});

export default Badge;
