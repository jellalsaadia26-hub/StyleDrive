import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import MaterialCommunityIcons from '@react-native-vector-icons/material-community';
import { colors, typography, spacing, radius } from '../theme';

const PriceInput = ({
  price,
  onPriceChange,
  minPrice = 20,
  maxPrice = 200,
}) => {
  const increment = () => {
    if (price < maxPrice) {
      onPriceChange(price + 5);
    }
  };

  const decrement = () => {
    if (price > minPrice) {
      onPriceChange(price - 5);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Price Range</Text>
      <View style={styles.priceDisplay}>
        <Text style={styles.priceText}>${price}</Text>
      </View>
      <View style={styles.controlsContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={decrement}
          disabled={price <= minPrice}
        >
          <MaterialCommunityIcons
            name="minus"
            size={20}
            color={price <= minPrice ? colors.text.tertiary : colors.primary}
          />
        </TouchableOpacity>
        <View style={styles.sliderContainer}>
          <Text style={styles.sliderLabel}>Drag to set</Text>
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={increment}
          disabled={price >= maxPrice}
        >
          <MaterialCommunityIcons
            name="plus"
            size={20}
            color={price >= maxPrice ? colors.text.tertiary : colors.primary}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.rangeInfo}>
        <Text style={styles.rangeText}>Min: ${minPrice}</Text>
        <Text style={styles.rangeText}>Max: ${maxPrice}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.heading3,
    color: colors.text.primary,
    marginBottom: spacing.lg,
  },
  priceDisplay: {
    backgroundColor: colors.surfaceLight,
    borderRadius: radius.md,
    paddingVertical: spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  priceText: {
    ...typography.xxxl,
    color: colors.primary,
    fontWeight: '700',
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  button: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  sliderContainer: {
    flex: 1,
    marginHorizontal: spacing.md,
    height: 4,
    backgroundColor: colors.border,
    borderRadius: radius.full,
    justifyContent: 'center',
  },
  sliderLabel: {
    ...typography.caption,
    color: colors.text.tertiary,
    alignSelf: 'center',
  },
  rangeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rangeText: {
    ...typography.caption,
    color: colors.text.tertiary,
  },
});

export default PriceInput;
