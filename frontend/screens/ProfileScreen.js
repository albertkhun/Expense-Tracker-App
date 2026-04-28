import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useExpenses } from '../context/ExpenseContext';
import { COLORS, SPACING, RADIUS } from '../utils/constants';

const ProfileScreen = () => {
  const { user, logout } = useAuth();
  const { clearExpenses, summary } = useExpenses();

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          clearExpenses();
          await logout();
        },
      },
    ]);
  };

  const menuItems = [
    { icon: 'person-outline', label: 'Full Name', value: user?.name },
    { icon: 'mail-outline', label: 'Email', value: user?.email },
    { icon: 'receipt-outline', label: 'Total Expenses', value: `${summary.count} transactions` },
    { icon: 'cash-outline', label: 'Total Amount', value: `₹${summary.total.toFixed(2)}` },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </Text>
          </View>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
        </View>

        {/* Info Cards */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Account Info</Text>
          {menuItems.map((item, index) => (
            <View key={index} style={styles.infoRow}>
              <View style={styles.infoLeft}>
                <View style={styles.infoIcon}>
                  <Ionicons name={item.icon} size={18} color={COLORS.primary} />
                </View>
                <Text style={styles.infoLabel}>{item.label}</Text>
              </View>
              <Text style={styles.infoValue} numberOfLines={1}>{item.value}</Text>
            </View>
          ))}
        </View>

        {/* App Info */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>App Info</Text>
          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <View style={styles.infoIcon}>
                <Ionicons name="code-slash-outline" size={18} color={COLORS.primary} />
              </View>
              <Text style={styles.infoLabel}>Version</Text>
            </View>
            <Text style={styles.infoValue}>1.0.0 MVP</Text>
          </View>
          <View style={styles.infoRow}>
            <View style={styles.infoLeft}>
              <View style={styles.infoIcon}>
                <Ionicons name="server-outline" size={18} color={COLORS.primary} />
              </View>
              <Text style={styles.infoLabel}>Backend</Text>
            </View>
            <Text style={styles.infoValue}>Node.js + MongoDB</Text>
          </View>
        </View>

        {/* Logout Button */}
        <View style={styles.logoutSection}>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.8}>
            <Ionicons name="log-out-outline" size={20} color={COLORS.danger} />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: SPACING.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.text },
  avatarSection: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 6,
  },
  avatarText: { fontSize: 32, fontWeight: '800', color: COLORS.white },
  userName: { fontSize: 22, fontWeight: '700', color: COLORS.text },
  userEmail: { fontSize: 14, color: COLORS.textSecondary, marginTop: 4 },
  section: {
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textLight,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: SPACING.sm,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.xs,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 1,
  },
  infoLeft: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  infoIcon: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoLabel: { fontSize: 14, color: COLORS.text, fontWeight: '500' },
  infoValue: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '600',
    maxWidth: '45%',
    textAlign: 'right',
  },
  logoutSection: { paddingHorizontal: SPACING.md },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.danger + '15',
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1.5,
    borderColor: COLORS.danger + '30',
  },
  logoutText: { fontSize: 16, fontWeight: '700', color: COLORS.danger },
});

export default ProfileScreen;
