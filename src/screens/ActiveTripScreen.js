import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import MaterialCommunityIcons from '@react-native-vector-icons/material-community';
import { Header, Card, Button, Badge } from '../components';
import { colors, typography, spacing, radius } from '../theme';

const ActiveTripScreen = ({ navigation, route }) => {
  const [tripStatus, setTripStatus] = useState('arriving');
  const [eta, setEta] = useState(8);
  const [expandedSection, setExpandedSection] = useState('barber');
  const [animValue] = useState(new Animated.Value(0));

  const { barber, serviceType = 'haircut' } = route.params || {
    barber: {
      barberName: 'Premium Cuts',
      barberRating: 4.9,
      bidPrice: 38,
      eta: '8 mins away',
      estimatedTime: '20 mins',
      image: null,
    },
  };

  useEffect(() => {
    // Simulate ETA countdown
    const interval = setInterval(() => {
      setEta(prev => {
        if (prev <= 1) {
          setTripStatus('arrived');
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const handleCancelTrip = () => {
    navigation.navigate('ClientHome');
  };

  const handleCompleteService = () => {
    navigation.navigate('Profile');
  };

  const statusSteps = [
    { id: 1, label: 'Accepted', icon: 'check-circle', completed: true },
    { id: 2, label: 'On the way', icon: 'car-arrow-right', completed: tripStatus !== 'arriving' },
    { id: 3, label: 'Arrived', icon: 'map-marker', completed: tripStatus === 'arrived' },
    { id: 4, label: 'In Progress', icon: 'scissors-cutting', completed: false },
  ];

  return (
    <View style={styles.container}>
      <Header
        title="Service in Progress"
        subtitle={`${serviceType.charAt(0).toUpperCase() + serviceType.slice(1)} • ${tripStatus}`}
        rightIcon="close"
        onRightPress={handleCancelTrip}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Live Map Placeholder */}
        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <MaterialCommunityIcons
              name="map"
              size={48}
              color={colors.primary}
            />
            <Text style={styles.mapText}>Live Tracking Map</Text>
            <Text style={styles.mapSubtext}>Real-time location updates</Text>
          </View>
        </View>

        {/* ETA Card */}
        {tripStatus !== 'arrived' && (
          <Card
            title={`${eta} minutes away`}
            badge="EN ROUTE"
            badgeColor={colors.info}
            icon="truck-fast"
            children={
              <View style={styles.etaDetails}>
                <View style={styles.etaRow}>
                  <MaterialCommunityIcons
                    name="map-marker"
                    size={16}
                    color={colors.primary}
                  />
                  <Text style={styles.etaText}>
                    Heading to your location
                  </Text>
                </View>
                <View style={styles.etaRow}>
                  <MaterialCommunityIcons
                    name="timer"
                    size={16}
                    color={colors.primary}
                  />
                  <Text style={styles.etaText}>
                    Service duration: {barber.estimatedTime}
                  </Text>
                </View>
              </View>
            }
            containerStyle={styles.etaCard}
          />
        )}

        {/* Barber Information Card */}
        <TouchableOpacity
          onPress={() =>
            setExpandedSection(expandedSection === 'barber' ? null : 'barber')
          }
        >
          <Card
            title={barber.barberName}
            badge="ASSIGNED"
            badgeColor={colors.success}
            rating={barber.barberRating}
            price={barber.bidPrice}
            children={
              expandedSection === 'barber' && (
                <View style={styles.expandedContent}>
                  <View style={styles.detailRow}>
                    <MaterialCommunityIcons
                      name="phone"
                      size={18}
                      color={colors.primary}
                    />
                    <Button
                      title="Call Barber"
                      onPress={() => console.log('Calling')}
                      variant="primary"
                      size="sm"
                      style={styles.actionButton}
                    />
                  </View>
                  <View style={styles.detailRow}>
                    <MaterialCommunityIcons
                      name="message-text"
                      size={18}
                      color={colors.primary}
                    />
                    <Button
                      title="Send Message"
                      onPress={() => console.log('Messaging')}
                      variant="secondary"
                      size="sm"
                      style={styles.actionButton}
                    />
                  </View>
                </View>
              )
            }
            containerStyle={styles.barberCard}
          />
        </TouchableOpacity>

        {/* Service Details */}
        <TouchableOpacity
          onPress={() =>
            setExpandedSection(expandedSection === 'service' ? null : 'service')
          }
        >
          <Card
            title="Service Details"
            icon="information"
            children={
              <View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Service Type:</Text>
                  <Badge label={serviceType} variant="primary" size="sm" />
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Price:</Text>
                  <Text style={styles.detailValue}>${barber.bidPrice}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Estimated Duration:</Text>
                  <Text style={styles.detailValue}>
                    {barber.estimatedTime}
                  </Text>
                </View>
              </View>
            }
            containerStyle={styles.serviceCard}
          />
        </TouchableOpacity>

        {/* Status Timeline */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Service Progress</Text>
          <View style={styles.timeline}>
            {statusSteps.map((step, index) => (
              <View key={step.id} style={styles.timelineItem}>
                <View
                  style={[
                    styles.timelineCircle,
                    step.completed && styles.timelineCircleCompleted,
                  ]}
                >
                  <MaterialCommunityIcons
                    name={step.icon}
                    size={16}
                    color={
                      step.completed ? colors.background : colors.text.tertiary
                    }
                  />
                </View>
                <Text
                  style={[
                    styles.timelineLabel,
                    step.completed && styles.timelineLabelCompleted,
                  ]}
                >
                  {step.label}
                </Text>
                {index < statusSteps.length - 1 && (
                  <View
                    style={[
                      styles.timelineLine,
                      step.completed && styles.timelineLineCompleted,
                    ]}
                  />
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Payment Summary */}
        <Card
          title="Payment Summary"
          icon="credit-card"
          children={
            <View style={styles.paymentContent}>
              <View style={styles.paymentRow}>
                <Text style={styles.paymentLabel}>Service Fee:</Text>
                <Text style={styles.paymentValue}>${barber.bidPrice}</Text>
              </View>
              <View style={styles.paymentRow}>
                <Text style={styles.paymentLabel}>Tip (optional):</Text>
                <Text style={styles.paymentValue}>+ Add</Text>
              </View>
              <View style={[styles.paymentRow, styles.paymentRowTotal]}>
                <Text style={styles.paymentLabelTotal}>Total:</Text>
                <Text style={styles.paymentValueTotal}>
                  ${barber.bidPrice}
                </Text>
              </View>
            </View>
          }
          containerStyle={styles.paymentCard}
        />

        {/* Action Buttons */}
        {tripStatus === 'arrived' ? (
          <>
            <Button
              title="Service Complete"
              onPress={handleCompleteService}
              style={styles.actionButtonFull}
            />
            <Button
              title="Need More Time"
              onPress={() => console.log('Extend time')}
              variant="secondary"
              style={styles.actionButtonFull}
            />
          </>
        ) : (
          <>
            <Button
              title="Message Barber"
              onPress={() => console.log('Messaging')}
              style={styles.actionButtonFull}
            />
            <Button
              title="Cancel Service"
              onPress={handleCancelTrip}
              variant="tertiary"
              style={styles.actionButtonFull}
            />
          </>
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
    ...typography.heading3,
    color: colors.text.primary,
    marginTop: spacing.md,
  },
  mapSubtext: {
    ...typography.caption,
    color: colors.text.tertiary,
    marginTop: spacing.xs,
  },
  etaCard: {
    marginBottom: spacing.lg,
  },
  etaDetails: {
    marginTop: spacing.md,
    gap: spacing.md,
  },
  etaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  etaText: {
    ...typography.bodySmall,
    color: colors.text.secondary,
    marginLeft: spacing.md,
  },
  barberCard: {
    marginBottom: spacing.lg,
  },
  serviceCard: {
    marginBottom: spacing.lg,
  },
  expandedContent: {
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  detailLabel: {
    ...typography.body,
    color: colors.text.secondary,
  },
  detailValue: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '600',
  },
  actionButton: {
    flex: 1,
    marginLeft: spacing.md,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.heading3,
    color: colors.text.primary,
    marginBottom: spacing.lg,
  },
  timeline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timelineItem: {
    alignItems: 'center',
    flex: 1,
  },
  timelineCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  timelineCircleCompleted: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  timelineLabel: {
    ...typography.caption,
    color: colors.text.tertiary,
    textAlign: 'center',
  },
  timelineLabelCompleted: {
    color: colors.text.primary,
    fontWeight: '600',
  },
  timelineLine: {
    position: 'absolute',
    width: '100%',
    height: 2,
    backgroundColor: colors.border,
    top: 18,
    zIndex: -1,
  },
  timelineLineCompleted: {
    backgroundColor: colors.primary,
  },
  paymentCard: {
    marginBottom: spacing.lg,
  },
  paymentContent: {
    marginTop: spacing.md,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  paymentRowTotal: {
    borderBottomWidth: 0,
    marginBottom: 0,
  },
  paymentLabel: {
    ...typography.body,
    color: colors.text.secondary,
  },
  paymentLabelTotal: {
    ...typography.heading3,
    color: colors.text.primary,
  },
  paymentValue: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '600',
  },
  paymentValueTotal: {
    ...typography.heading2,
    color: colors.primary,
  },
  actionButtonFull: {
    marginBottom: spacing.md,
  },
});

export default ActiveTripScreen;
