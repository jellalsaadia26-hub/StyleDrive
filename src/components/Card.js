import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import MaterialCommunityIcons from '@react-native-vector-icons/material-community';
import { colors, typography, spacing, radius } from '../theme';

const Card = ({
  title,
  subtitle,
  description,
  onPress,
  badge,
  badgeColor = colors.primary,
  icon,
  image,
  rating,
  distance,
  price,
  children,
  style,
  containerStyle,
}) => {
  return (
    <TouchableOpacity
      style={[styles.container, containerStyle]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {image && (
        <ImageBackground source={image} style={styles.image}>
          {badge && (
            <View
              style={[
                styles.badge,
                { backgroundColor: badgeColor },
              ]}
            >
              <Text style={styles.badgeText}>{badge}</Text>
            </View>
          )}
        </ImageBackground>
      )}
      {!image && badge && (
        <View style={[styles.badge, { backgroundColor: badgeColor }]}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      )}
      <View style={[styles.content, !image && styles.contentFull]}>
        {icon && (
          <MaterialCommunityIcons
            name={icon}
            size={24}
            color={colors.primary}
            style={styles.icon}
          />
        )}
        {title && <Text style={styles.title}>{title}</Text>}
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        {description && (
          <Text style={styles.description}>{description}</Text>
        )}
        {rating && (
          <View style={styles.ratingContainer}>
            <MaterialCommunityIcons
              name="star"
              size={14}
              color={colors.warning}
            />
            <Text style={styles.ratingText}> {rating}</Text>
          </View>
        )}
        {distance && (
          <View style={styles.distanceContainer}>
            <MaterialCommunityIcons
              name="map-marker"
              size={14}
              color={colors.text.secondary}
            />
            <Text style={styles.distanceText}> {distance}</Text>
          </View>
        )}
        {price && (
          <Text style={styles.price}>${price}</Text>
        )}
        {children}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  image: {
    width: '100%',
    height: 180,
    justifyContent: 'flex-start',
    paddingTop: spacing.md,
    paddingRight: spacing.md,
  },
  badge: {
    alignSelf: 'flex-end',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
  },
  badgeText: {
    ...typography.caption,
    color: colors.background,
    fontWeight: '600',
  },
  content: {
    padding: spacing.lg,
    paddingTop: spacing.md,
  },
  contentFull: {
    paddingTop: spacing.lg,
  },
  icon: {
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.heading3,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.text.secondary,
    marginBottom: spacing.md,
  },
  description: {
    ...typography.bodySmall,
    color: colors.text.tertiary,
    marginBottom: spacing.md,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  ratingText: {
    ...typography.bodySmall,
    color: colors.text.secondary,
  },
  distanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  distanceText: {
    ...typography.caption,
    color: colors.text.tertiary,
  },
  price: {
    ...typography.heading3,
    color: colors.primary,
    marginTop: spacing.md,
  },
});

export default Card;
