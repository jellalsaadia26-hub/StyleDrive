import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import MaterialCommunityIcons from '@react-native-vector-icons/material-community';
import { Header, Card, Input, Badge } from '../components';
import { colors, typography, spacing, radius } from '../theme';

const ClientHomeScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'nearby', label: 'Nearby' },
    { id: 'top-rated', label: 'Top Rated' },
    { id: 'affordable', label: 'Affordable' },
  ];

  const barbers = [
    {
      id: 1,
      name: 'John\'s Barbershop',
      rating: 4.8,
      distance: '0.5 miles away',
      price: 35,
      image: null,
      badge: 'Popular',
    },
    {
      id: 2,
      name: 'Premium Cuts',
      rating: 4.9,
      distance: '1.2 miles away',
      price: 45,
      image: null,
      badge: 'Top Rated',
    },
    {
      id: 3,
      name: 'Style Hub',
      rating: 4.6,
      distance: '0.8 miles away',
      price: 30,
      image: null,
      badge: 'Budget',
    },
    {
      id: 4,
      name: 'Elite Barber Studio',
      rating: 4.7,
      distance: '1.5 miles away',
      price: 50,
      image: null,
      badge: 'Premium',
    },
  ];

  const offers = [
    {
      id: 1,
      title: 'First Time Discount',
      description: '20% off on your first booking',
      badge: '20%',
      icon: 'tag-multiple',
    },
    {
      id: 2,
      title: 'Loyalty Rewards',
      description: 'Earn points on every booking',
      badge: 'EARN',
      icon: 'star-circle',
    },
    {
      id: 3,
      title: 'Weekend Special',
      description: 'Saturday & Sunday discounts',
      badge: 'SAVE',
      icon: 'calendar-check',
    },
  ];

  const filteredBarbers = barbers.filter(barber =>
    barber.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Header
        title="StyleDrive"
        subtitle="Find your perfect barber"
        rightIcon="bell"
        onRightPress={() => console.log('Notifications')}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Input
            placeholder="Search barbers or services..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            icon="magnify"
            containerStyle={styles.searchInput}
          />
        </View>

        {/* Location & Map Section */}
        <TouchableOpacity style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <MaterialCommunityIcons
              name="map"
              size={40}
              color={colors.primary}
            />
            <Text style={styles.mapText}>Tap to view map</Text>
          </View>
        </TouchableOpacity>

        {/* Filter Section */}
        <View style={styles.filterContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterScroll}
          >
            {filters.map(filter => (
              <TouchableOpacity
                key={filter.id}
                style={[
                  styles.filterButton,
                  activeFilter === filter.id && styles.filterButtonActive,
                ]}
                onPress={() => setActiveFilter(filter.id)}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    activeFilter === filter.id &&
                      styles.filterButtonTextActive,
                  ]}
                >
                  {filter.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Offers Section */}
        <Text style={styles.sectionTitle}>Special Offers</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.offersScroll}
        >
          {offers.map(offer => (
            <TouchableOpacity
              key={offer.id}
              style={styles.offerCard}
              onPress={() => console.log('Offer tapped')}
            >
              <View style={styles.offerHeader}>
                <MaterialCommunityIcons
                  name={offer.icon}
                  size={24}
                  color={colors.primary}
                />
                <Badge
                  label={offer.badge}
                  variant="primary"
                  size="sm"
                  style={styles.offerBadge}
                />
              </View>
              <Text style={styles.offerTitle}>{offer.title}</Text>
              <Text style={styles.offerDescription}>{offer.description}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Barbers List */}
        <Text style={styles.sectionTitle}>Available Barbers</Text>
        {filteredBarbers.map(barber => (
          <Card
            key={barber.id}
            title={barber.name}
            badge={barber.badge}
            rating={barber.rating}
            distance={barber.distance}
            price={barber.price}
            onPress={() =>
              navigation.navigate('CreateRequest', { barberId: barber.id })
            }
          />
        ))}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CreateRequest')}
      >
        <MaterialCommunityIcons
          name="plus"
          size={28}
          color={colors.background}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  searchContainer: {
    marginBottom: spacing.lg,
  },
  searchInput: {},
  mapContainer: {
    marginBottom: spacing.lg,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  mapPlaceholder: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapText: {
    ...typography.body,
    color: colors.text.secondary,
    marginTop: spacing.md,
  },
  filterContainer: {
    marginBottom: spacing.lg,
  },
  filterScroll: {
    gap: spacing.md,
  },
  filterButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterButtonText: {
    ...typography.bodySmall,
    color: colors.text.secondary,
  },
  filterButtonTextActive: {
    color: colors.background,
  },
  sectionTitle: {
    ...typography.heading3,
    color: colors.text.primary,
    marginBottom: spacing.lg,
    marginTop: spacing.lg,
  },
  offersScroll: {
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  offerCard: {
    width: 160,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  offerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  offerBadge: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  offerTitle: {
    ...typography.heading3,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  offerDescription: {
    ...typography.caption,
    color: colors.text.tertiary,
  },
  fab: {
    position: 'absolute',
    bottom: spacing.xl,
    right: spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});

export default ClientHomeScreen;
