import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from '@react-native-vector-icons/material-community';
import { Header, Card, Button, Badge } from '../components';
import { colors, typography, spacing, radius } from '../theme';

const ProfileScreen = ({ navigation }) => {
  const [expandedSection, setExpandedSection] = useState('account');
  const [user] = useState({
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1 (555) 123-4567',
    avatar: 'J',
    rating: 4.7,
    trips: 42,
    joinDate: 'January 2024',
  });

  const [preferences, setPreferences] = useState({
    notifications: true,
    darkMode: true,
    location: true,
  });

  const [paymentMethods] = useState([
    { id: 1, type: 'Visa', lastFour: '4242', default: true },
    { id: 2, type: 'Mastercard', lastFour: '5555', default: false },
  ]);

  const [recentServices] = useState([
    {
      id: 1,
      barber: "John's Barbershop",
      date: 'May 15, 2026',
      amount: 35,
      rating: 5,
    },
    {
      id: 2,
      barber: 'Premium Cuts',
      date: 'May 12, 2026',
      amount: 38,
      rating: 4,
    },
    {
      id: 3,
      barber: 'Style Hub',
      date: 'May 10, 2026',
      amount: 30,
      rating: 4,
    },
  ]);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Logout',
          onPress: () => {
            navigation.reset({
              index: 0,
              routes: [{ name: 'Welcome' }],
            });
          },
        },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action cannot be undone. Are you sure?',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Delete',
          onPress: () => {
            navigation.reset({
              index: 0,
              routes: [{ name: 'Welcome' }],
            });
          },
          style: 'destructive',
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Header
        title="Profile"
        subtitle="Manage your account"
        rightIcon="cog"
        onRightPress={() => console.log('Settings')}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* User Profile Card */}
        <Card
          children={
            <View style={styles.profileHeader}>
              <View style={styles.avatarContainer}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{user.avatar}</Text>
                </View>
              </View>
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{user.name}</Text>
                <Text style={styles.userEmail}>{user.email}</Text>
                <View style={styles.statsContainer}>
                  <View style={styles.stat}>
                    <Text style={styles.statValue}>{user.trips}</Text>
                    <Text style={styles.statLabel}>Trips</Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.stat}>
                    <View style={styles.ratingContainer}>
                      <MaterialCommunityIcons
                        name="star"
                        size={14}
                        color={colors.warning}
                      />
                      <Text style={styles.statValue}> {user.rating}</Text>
                    </View>
                    <Text style={styles.statLabel}>Rating</Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.stat}>
                    <Text style={styles.statValue}>{user.joinDate.split(' ')[0]}</Text>
                    <Text style={styles.statLabel}>Member</Text>
                  </View>
                </View>
              </View>
            </View>
          }
          containerStyle={styles.profileCard}
        />

        {/* Account Settings */}
        <TouchableOpacity
          style={styles.section}
          onPress={() =>
            setExpandedSection(expandedSection === 'account' ? null : 'account')
          }
        >
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="account-circle"
              size={24}
              color={colors.primary}
            />
            <Text style={styles.sectionTitle}>Account Settings</Text>
            <MaterialCommunityIcons
              name={expandedSection === 'account' ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={colors.text.secondary}
            />
          </View>
          {expandedSection === 'account' && (
            <View style={styles.sectionContent}>
              <View style={styles.settingRow}>
                <View>
                  <Text style={styles.settingLabel}>Name</Text>
                  <Text style={styles.settingValue}>{user.name}</Text>
                </View>
                <MaterialCommunityIcons
                  name="pencil"
                  size={18}
                  color={colors.primary}
                />
              </View>
              <View style={styles.settingRow}>
                <View>
                  <Text style={styles.settingLabel}>Email</Text>
                  <Text style={styles.settingValue}>{user.email}</Text>
                </View>
                <MaterialCommunityIcons
                  name="pencil"
                  size={18}
                  color={colors.primary}
                />
              </View>
              <View style={styles.settingRow}>
                <View>
                  <Text style={styles.settingLabel}>Phone</Text>
                  <Text style={styles.settingValue}>{user.phone}</Text>
                </View>
                <MaterialCommunityIcons
                  name="pencil"
                  size={18}
                  color={colors.primary}
                />
              </View>
            </View>
          )}
        </TouchableOpacity>

        {/* Payment Methods */}
        <TouchableOpacity
          style={styles.section}
          onPress={() =>
            setExpandedSection(expandedSection === 'payment' ? null : 'payment')
          }
        >
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="credit-card"
              size={24}
              color={colors.primary}
            />
            <Text style={styles.sectionTitle}>Payment Methods</Text>
            <MaterialCommunityIcons
              name={expandedSection === 'payment' ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={colors.text.secondary}
            />
          </View>
          {expandedSection === 'payment' && (
            <View style={styles.sectionContent}>
              {paymentMethods.map(method => (
                <View key={method.id} style={styles.paymentRow}>
                  <View style={styles.paymentInfo}>
                    <Text style={styles.settingLabel}>{method.type}</Text>
                    <Text style={styles.settingValue}>****{method.lastFour}</Text>
                  </View>
                  {method.default && (
                    <Badge label="Default" variant="success" size="sm" />
                  )}
                </View>
              ))}
              <Button
                title="Add Payment Method"
                onPress={() => console.log('Add payment')}
                variant="secondary"
                size="sm"
                style={styles.addButton}
              />
            </View>
          )}
        </TouchableOpacity>

        {/* Preferences */}
        <TouchableOpacity
          style={styles.section}
          onPress={() =>
            setExpandedSection(expandedSection === 'prefs' ? null : 'prefs')
          }
        >
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="cog"
              size={24}
              color={colors.primary}
            />
            <Text style={styles.sectionTitle}>Preferences</Text>
            <MaterialCommunityIcons
              name={expandedSection === 'prefs' ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={colors.text.secondary}
            />
          </View>
          {expandedSection === 'prefs' && (
            <View style={styles.sectionContent}>
              <View style={styles.toggleRow}>
                <Text style={styles.settingLabel}>Push Notifications</Text>
                <TouchableOpacity
                  style={[
                    styles.toggle,
                    preferences.notifications && styles.toggleActive,
                  ]}
                  onPress={() =>
                    setPreferences({
                      ...preferences,
                      notifications: !preferences.notifications,
                    })
                  }
                >
                  <View
                    style={[
                      styles.toggleDot,
                      preferences.notifications && styles.toggleDotActive,
                    ]}
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.toggleRow}>
                <Text style={styles.settingLabel}>Dark Mode</Text>
                <TouchableOpacity
                  style={[styles.toggle, styles.toggleActive]}
                  disabled
                >
                  <View style={[styles.toggleDot, styles.toggleDotActive]} />
                </TouchableOpacity>
              </View>
              <View style={styles.toggleRow}>
                <Text style={styles.settingLabel}>Location Tracking</Text>
                <TouchableOpacity
                  style={[
                    styles.toggle,
                    preferences.location && styles.toggleActive,
                  ]}
                  onPress={() =>
                    setPreferences({
                      ...preferences,
                      location: !preferences.location,
                    })
                  }
                >
                  <View
                    style={[
                      styles.toggleDot,
                      preferences.location && styles.toggleDotActive,
                    ]}
                  />
                </TouchableOpacity>
              </View>
            </View>
          )}
        </TouchableOpacity>

        {/* Recent Services */}
        <TouchableOpacity
          style={styles.section}
          onPress={() =>
            setExpandedSection(expandedSection === 'history' ? null : 'history')
          }
        >
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="history"
              size={24}
              color={colors.primary}
            />
            <Text style={styles.sectionTitle}>Recent Services</Text>
            <MaterialCommunityIcons
              name={expandedSection === 'history' ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={colors.text.secondary}
            />
          </View>
          {expandedSection === 'history' && (
            <View style={styles.sectionContent}>
              {recentServices.map(service => (
                <View key={service.id} style={styles.historyRow}>
                  <View>
                    <Text style={styles.settingLabel}>{service.barber}</Text>
                    <Text style={styles.settingValue}>{service.date}</Text>
                  </View>
                  <View style={styles.historyRight}>
                    <View style={styles.ratingContainer}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <MaterialCommunityIcons
                          key={i}
                          name={i < service.rating ? 'star' : 'star-outline'}
                          size={12}
                          color={colors.warning}
                        />
                      ))}
                    </View>
                    <Text style={styles.historyPrice}>${service.amount}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </TouchableOpacity>

        {/* Help & Support */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="help-circle"
              size={24}
              color={colors.primary}
            />
            <Text style={styles.sectionTitle}>Help & Support</Text>
          </View>
          <View style={styles.sectionContent}>
            <TouchableOpacity style={styles.helpLink}>
              <Text style={styles.helpLinkText}>FAQ</Text>
              <MaterialCommunityIcons
                name="chevron-right"
                size={18}
                color={colors.text.secondary}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.helpLink}>
              <Text style={styles.helpLinkText}>Contact Support</Text>
              <MaterialCommunityIcons
                name="chevron-right"
                size={18}
                color={colors.text.secondary}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.helpLink}>
              <Text style={styles.helpLinkText}>Terms of Service</Text>
              <MaterialCommunityIcons
                name="chevron-right"
                size={18}
                color={colors.text.secondary}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Action Buttons */}
        <Button
          title="Logout"
          onPress={handleLogout}
          variant="secondary"
          style={styles.logoutButton}
        />
        <Button
          title="Delete Account"
          onPress={handleDeleteAccount}
          variant="tertiary"
          style={styles.deleteButton}
        />

        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>StyleDrive v1.0.0</Text>
        </View>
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
  profileCard: {
    marginBottom: spacing.lg,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatarContainer: {
    marginRight: spacing.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    ...typography.heading1,
    color: colors.background,
    fontWeight: '700',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    ...typography.heading3,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  userEmail: {
    ...typography.caption,
    color: colors.text.tertiary,
    marginBottom: spacing.md,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.border,
  },
  statValue: {
    ...typography.heading3,
    color: colors.primary,
  },
  statLabel: {
    ...typography.caption,
    color: colors.text.tertiary,
    marginTop: spacing.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  section: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
  },
  sectionTitle: {
    ...typography.body,
    color: colors.text.primary,
    flex: 1,
    marginLeft: spacing.md,
    fontWeight: '600',
  },
  sectionContent: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  settingLabel: {
    ...typography.caption,
    color: colors.text.tertiary,
  },
  settingValue: {
    ...typography.body,
    color: colors.text.primary,
    marginTop: spacing.xs,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  paymentInfo: {
    flex: 1,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  toggle: {
    width: 44,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.surfaceLight,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
  },
  toggleActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  toggleDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.text.tertiary,
  },
  toggleDotActive: {
    backgroundColor: colors.background,
    alignSelf: 'flex-end',
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  historyRight: {
    alignItems: 'flex-end',
  },
  historyPrice: {
    ...typography.heading3,
    color: colors.primary,
    marginTop: spacing.xs,
  },
  addButton: {
    marginTop: spacing.md,
  },
  helpLink: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  helpLinkText: {
    ...typography.body,
    color: colors.text.secondary,
  },
  logoutButton: {
    marginBottom: spacing.md,
  },
  deleteButton: {
    marginBottom: spacing.xxl,
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  versionText: {
    ...typography.caption,
    color: colors.text.tertiary,
  },
});

export default ProfileScreen;
