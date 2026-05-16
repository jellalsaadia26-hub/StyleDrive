import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Animated,
} from 'react-native';
import MaterialCommunityIcons from '@react-native-vector-icons/material-community';
import { Header, Card, Button, Badge } from '../components';
import { colors, typography, spacing, radius } from '../theme';

const LiveBiddingScreen = ({ navigation, route }) => {
  const [bids, setBids] = useState([]);
  const [selectedBid, setSelectedBid] = useState(null);
  const [loading, setLoading] = useState(true);
  const [acceptingBid, setAcceptingBid] = useState(false);

  const { serviceType = 'haircut', price = 40 } = route.params || {};

  useEffect(() => {
    // Simulate incoming bids
    setTimeout(() => {
      setBids([
        {
          id: 1,
          barberName: 'John\'s Barbershop',
          barberRating: 4.8,
          reviewCount: 125,
          bidPrice: 35,
          originalPrice: 45,
          estimatedTime: '15 mins',
          distance: '0.5 miles',
          image: null,
          eta: '5 mins away',
          acceptedCount: 342,
          responseTime: 'Responds within 2 mins',
        },
        {
          id: 2,
          barberName: 'Premium Cuts',
          barberRating: 4.9,
          reviewCount: 203,
          bidPrice: 38,
          originalPrice: 50,
          estimatedTime: '20 mins',
          distance: '1.2 miles',
          image: null,
          eta: '8 mins away',
          acceptedCount: 518,
          responseTime: 'Responds within 1 min',
        },
        {
          id: 3,
          barberName: 'Style Hub',
          barberRating: 4.6,
          reviewCount: 89,
          bidPrice: 30,
          originalPrice: 35,
          estimatedTime: '25 mins',
          distance: '0.8 miles',
          image: null,
          eta: '6 mins away',
          acceptedCount: 156,
          responseTime: 'Responds within 3 mins',
        },
        {
          id: 4,
          barberName: 'Elite Barber Studio',
          barberRating: 4.7,
          reviewCount: 178,
          bidPrice: 42,
          originalPrice: 55,
          estimatedTime: '18 mins',
          distance: '1.5 miles',
          image: null,
          eta: '12 mins away',
          acceptedCount: 267,
          responseTime: 'Responds within 5 mins',
        },
      ]);
      setLoading(false);
    }, 1200);
  }, []);

  const handleAcceptBid = (bid) => {
    setAcceptingBid(true);
    setSelectedBid(bid.id);
    setTimeout(() => {
      setAcceptingBid(false);
      navigation.navigate('ActiveTrip', {
        barber: bid,
        serviceType,
      });
    }, 1500);
  };

  const BidItem = ({ bid, isSelected }) => (
    <TouchableOpacity
      style={[styles.bidCard, isSelected && styles.bidCardSelected]}
      onPress={() => setSelectedBid(isSelected ? null : bid.id)}
      activeOpacity={0.7}
    >
      <View style={styles.bidHeader}>
        <View style={styles.barberInfo}>
          <View style={styles.barberAvatar}>
            <Text style={styles.avatarText}>
              {bid.barberName.charAt(0)}
            </Text>
          </View>
          <View style={styles.barberDetails}>
            <Text style={styles.barberName}>{bid.barberName}</Text>
            <View style={styles.ratingContainer}>
              <MaterialCommunityIcons
                name="star"
                size={14}
                color={colors.warning}
              />
              <Text style={styles.ratingText}>
                {bid.barberRating} ({bid.reviewCount} reviews)
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.priceContainer}>
          <Text style={styles.bidPrice}>${bid.bidPrice}</Text>
          <Text style={styles.originalPrice}>${bid.originalPrice}</Text>
        </View>
      </View>

      {isSelected && (
        <>
          <View style={styles.bidDivider} />
          <View style={styles.bidDetails}>
            <View style={styles.detailRow}>
              <View style={styles.detailItem}>
                <MaterialCommunityIcons
                  name="clock"
                  size={16}
                  color={colors.primary}
                />
                <Text style={styles.detailText}>{bid.eta}</Text>
              </View>
              <View style={styles.detailItem}>
                <MaterialCommunityIcons
                  name="timer"
                  size={16}
                  color={colors.primary}
                />
                <Text style={styles.detailText}>{bid.estimatedTime}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailItem}>
                <MaterialCommunityIcons
                  name="map-marker"
                  size={16}
                  color={colors.primary}
                />
                <Text style={styles.detailText}>{bid.distance}</Text>
              </View>
              <View style={styles.detailItem}>
                <MaterialCommunityIcons
                  name="check-circle"
                  size={16}
                  color={colors.success}
                />
                <Text style={styles.detailText}>{bid.acceptedCount} jobs</Text>
              </View>
            </View>

            <View style={styles.responseTimeContainer}>
              <MaterialCommunityIcons
                name="lightning-bolt"
                size={14}
                color={colors.warning}
              />
              <Text style={styles.responseTimeText}>
                {bid.responseTime}
              </Text>
            </View>

            <View style={styles.actionButtons}>
              <Button
                title="Accept Bid"
                onPress={() => handleAcceptBid(bid)}
                loading={acceptingBid && selectedBid === bid.id}
                style={styles.acceptButton}
              />
              <Button
                title="More Info"
                onPress={() => console.log('More info')}
                variant="secondary"
                style={styles.moreInfoButton}
              />
            </View>
          </View>
        </>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Live Bidding"
        subtitle={`${bids.length} barbers bidding`}
        leftIcon="arrow-left"
        onLeftPress={() => navigation.goBack()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Live Indicator */}
        <View style={styles.liveIndicator}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>Live • {bids.length} active bids</Text>
        </View>

        {/* Service Summary */}
        <Card
          title="Your Request"
          icon="information"
          children={
            <View style={styles.summaryContent}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Service:</Text>
                <Badge label={serviceType} variant="primary" size="sm" />
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Your offer:</Text>
                <Text style={styles.summaryValue}>${price}</Text>
              </View>
              <Text style={styles.summaryHint}>
                Barbers can respond with their bids. Accept the best offer!
              </Text>
            </View>
          }
          containerStyle={styles.summaryCard}
        />

        {/* Bids List */}
        {!loading && bids.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons
              name="inbox-multiple"
              size={48}
              color={colors.text.tertiary}
            />
            <Text style={styles.emptyStateText}>No bids yet</Text>
            <Text style={styles.emptyStateSubtext}>
              Waiting for barbers to respond...
            </Text>
          </View>
        ) : (
          <View>
            {bids.map(bid => (
              <BidItem
                key={bid.id}
                bid={bid}
                isSelected={selectedBid === bid.id}
              />
            ))}
          </View>
        )}
      </ScrollView>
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
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    marginBottom: spacing.lg,
    borderLeftWidth: 3,
    borderLeftColor: colors.error,
  },
  liveDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.error,
    marginRight: spacing.md,
  },
  liveText: {
    ...typography.bodySmall,
    color: colors.text.secondary,
    fontWeight: '600',
  },
  summaryCard: {
    marginBottom: spacing.lg,
  },
  summaryContent: {
    marginTop: spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  summaryLabel: {
    ...typography.body,
    color: colors.text.secondary,
  },
  summaryValue: {
    ...typography.heading3,
    color: colors.primary,
  },
  summaryHint: {
    ...typography.caption,
    color: colors.text.tertiary,
    fontStyle: 'italic',
  },
  bidCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  bidCardSelected: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  bidHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  barberInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  barberAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    ...typography.heading3,
    color: colors.background,
    fontWeight: '700',
  },
  barberDetails: {
    flex: 1,
  },
  barberName: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    ...typography.caption,
    color: colors.text.tertiary,
    marginLeft: spacing.xs,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  bidPrice: {
    ...typography.heading2,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  originalPrice: {
    ...typography.caption,
    color: colors.text.tertiary,
    textDecorationLine: 'line-through',
  },
  bidDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.lg,
  },
  bidDetails: {
    gap: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: spacing.md,
  },
  detailText: {
    ...typography.bodySmall,
    color: colors.text.secondary,
    marginLeft: spacing.sm,
  },
  responseTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceLight,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    marginVertical: spacing.md,
  },
  responseTimeText: {
    ...typography.bodySmall,
    color: colors.text.secondary,
    marginLeft: spacing.md,
  },
  actionButtons: {
    gap: spacing.md,
    marginTop: spacing.md,
  },
  acceptButton: {
    marginBottom: spacing.sm,
  },
  moreInfoButton: {},
  emptyState: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
  },
  emptyStateText: {
    ...typography.heading3,
    color: colors.text.secondary,
    marginTop: spacing.lg,
  },
  emptyStateSubtext: {
    ...typography.body,
    color: colors.text.tertiary,
    marginTop: spacing.md,
  },
});

export default LiveBiddingScreen;
