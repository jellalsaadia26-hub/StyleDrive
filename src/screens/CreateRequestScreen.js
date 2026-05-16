import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import MaterialCommunityIcons from '@react-native-vector-icons/material-community';
import { Header, Button, PriceInput, Card } from '../components';
import { colors, typography, spacing, radius } from '../theme';

const CreateRequestScreen = ({ navigation, route }) => {
  const [serviceType, setServiceType] = useState('haircut');
  const [price, setPrice] = useState(40);
  const [specialRequests, setSpecialRequests] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [loading, setLoading] = useState(false);

  const serviceTypes = [
    { id: 'haircut', label: 'Haircut', icon: 'scissors-cutting' },
    { id: 'beard', label: 'Beard Trim', icon: 'face-man' },
    { id: 'shave', label: 'Shave', icon: 'razor-double-edge' },
    { id: 'combo', label: 'Combo', icon: 'plus' },
  ];

  const times = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '1:00 PM',
    '2:00 PM',
    '3:00 PM',
    '4:00 PM',
  ];

  const handleSubmitRequest = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('LiveBidding', {
        serviceType,
        price,
        specialRequests,
      });
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <Header
        title="Create Request"
        subtitle="Set your preferences"
        leftIcon="arrow-left"
        onLeftPress={() => navigation.goBack()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Service Type Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Service Type</Text>
          <View style={styles.serviceGrid}>
            {serviceTypes.map(service => (
              <TouchableOpacity
                key={service.id}
                style={[
                  styles.serviceCard,
                  serviceType === service.id && styles.serviceCardActive,
                ]}
                onPress={() => setServiceType(service.id)}
              >
                <MaterialCommunityIcons
                  name={service.icon}
                  size={28}
                  color={
                    serviceType === service.id
                      ? colors.background
                      : colors.primary
                  }
                />
                <Text
                  style={[
                    styles.serviceLabel,
                    serviceType === service.id &&
                      styles.serviceLabelActive,
                  ]}
                >
                  {service.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Price Input */}
        <View style={styles.section}>
          <PriceInput
            price={price}
            onPriceChange={setPrice}
            minPrice={20}
            maxPrice={200}
          />
        </View>

        {/* Special Requests */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Special Requests</Text>
          <View style={styles.requestInputContainer}>
            <TextInput
              style={styles.requestInput}
              placeholder="e.g., fade on sides, specific style reference..."
              placeholderTextColor={colors.text.tertiary}
              value={specialRequests}
              onChangeText={setSpecialRequests}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>
        </View>

        {/* Date & Time Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferred Time</Text>
          <Text style={styles.subsectionTitle}>Select Time Slot</Text>
          <View style={styles.timeGrid}>
            {times.map((time, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.timeSlot,
                  selectedTime === time && styles.timeSlotActive,
                ]}
                onPress={() => setSelectedTime(time)}
              >
                <Text
                  style={[
                    styles.timeSlotText,
                    selectedTime === time && styles.timeSlotTextActive,
                  ]}
                >
                  {time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Summary Card */}
        <View style={styles.section}>
          <Card
            title="Request Summary"
            icon="information"
            children={
              <View style={styles.summaryContent}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Service:</Text>
                  <Text style={styles.summaryValue}>
                    {serviceTypes.find(s => s.id === serviceType)?.label}
                  </Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Price Offer:</Text>
                  <Text style={styles.summaryValueHighlight}>${price}</Text>
                </View>
                {selectedTime && (
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Time:</Text>
                    <Text style={styles.summaryValue}>{selectedTime}</Text>
                  </View>
                )}
              </View>
            }
          />
        </View>

        {/* Action Buttons */}
        <Button
          title="Submit Request"
          onPress={handleSubmitRequest}
          loading={loading}
          style={styles.submitButton}
        />
        <Button
          title="Cancel"
          onPress={() => navigation.goBack()}
          variant="secondary"
          style={styles.cancelButton}
        />
      </ScrollView>
    </KeyboardAvoidingView>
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
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.heading3,
    color: colors.text.primary,
    marginBottom: spacing.lg,
  },
  subsectionTitle: {
    ...typography.body,
    color: colors.text.secondary,
    marginBottom: spacing.md,
  },
  serviceGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  serviceCard: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  serviceCardActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  serviceLabel: {
    ...typography.bodySmall,
    color: colors.text.secondary,
    marginTop: spacing.md,
  },
  serviceLabelActive: {
    color: colors.background,
    fontWeight: '600',
  },
  requestInputContainer: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  requestInput: {
    color: colors.text.primary,
    ...typography.body,
    minHeight: 100,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  timeSlot: {
    width: '23%',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  timeSlotActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  timeSlotText: {
    ...typography.caption,
    color: colors.text.secondary,
  },
  timeSlotTextActive: {
    color: colors.background,
    fontWeight: '600',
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
    ...typography.body,
    color: colors.text.primary,
  },
  summaryValueHighlight: {
    ...typography.heading3,
    color: colors.primary,
  },
  submitButton: {
    marginBottom: spacing.md,
  },
  cancelButton: {
    marginBottom: spacing.xxl,
  },
});

export default CreateRequestScreen;
