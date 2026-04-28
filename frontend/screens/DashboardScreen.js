import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useExpenses } from '../context/ExpenseContext';
import { COLORS, SPACING, RADIUS, getCategoryInfo } from '../utils/constants';

const DashboardScreen = ({ navigation }) => {
  const { user } = useAuth();
  const { expenses, summary, loading, fetchExpenses } = useExpenses();
  const { width } = useWindowDimensions();

  useEffect(() => {
    fetchExpenses();
  }, []);

  // Get recent 3 expenses
  const recentExpenses = expenses.slice(0, 3);

  // Calculate this month's total
  const now = new Date();
  const monthlyTotal = expenses
    .filter((e) => {
      const d = new Date(e.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((sum, e) => sum + e.amount, 0);

  const isTablet = width > 600;
  const cardWidth = isTablet ? (width - SPACING.md * 3) / 2 : '100%';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={fetchExpenses}
            tintColor={COLORS.primary}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, {user?.name?.split(' ')[0]} 👋</Text>
            <Text style={styles.subGreeting}>Here's your spending overview</Text>
          </View>
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => navigation.navigate('AddExpense')}
          >
            <Ionicons name="add" size={24} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        {/* Total Card */}
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>Total Expenses</Text>
          <Text style={styles.totalAmount}>₹{summary.total.toFixed(2)}</Text>
          <View style={styles.totalRow}>
            <View style={styles.totalBadge}>
              <Ionicons name="receipt-outline" size={14} color={COLORS.white} />
              <Text style={styles.totalBadgeText}>{summary.count} transactions</Text>
            </View>
            <View style={styles.totalBadge}>
              <Ionicons name="calendar-outline" size={14} color={COLORS.white} />
              <Text style={styles.totalBadgeText}>₹{monthlyTotal.toFixed(0)} this month</Text>
            </View>
          </View>
        </View>

        {/* Category Summary */}
        {summary.categorySummary.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Category Breakdown</Text>
            <View style={[styles.categoryGrid, isTablet && styles.categoryGridTablet]}>
              {summary.categorySummary.map((item) => {
                const info = getCategoryInfo(item.category);
                const percentage =
                  summary.total > 0
                    ? ((item.amount / summary.total) * 100).toFixed(0)
                    : 0;
                return (
                  <View
                    key={item.category}
                    style={[styles.categoryCard, { width: isTablet ? cardWidth : '48%' }]}
                  >
                    <View style={[styles.catIcon, { backgroundColor: info.color + '25' }]}>
                      <Text style={styles.catEmoji}>{info.icon}</Text>
                    </View>
                    <Text style={styles.catName} numberOfLines={1}>{item.category}</Text>
                    <Text style={styles.catAmount}>₹{item.amount.toFixed(0)}</Text>
                    {/* Progress bar */}
                    <View style={styles.progressBg}>
                      <View
                        style={[
                          styles.progressFill,
                          {
                            width: `${percentage}%`,
                            backgroundColor: info.color,
                          },
                        ]}
                      />
                    </View>
                    <Text style={styles.catPercent}>{percentage}%</Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Recent Expenses */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Expenses')}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          {recentExpenses.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyEmoji}>🎉</Text>
              <Text style={styles.emptyText}>No expenses yet!</Text>
              <Text style={styles.emptySubText}>Tap + to add your first expense</Text>
            </View>
          ) : (
            recentExpenses.map((e) => {
              const info = getCategoryInfo(e.category);
              return (
                <View key={e._id} style={styles.recentItem}>
                  <View style={[styles.recentIcon, { backgroundColor: info.color + '25' }]}>
                    <Text style={{ fontSize: 18 }}>{info.icon}</Text>
                  </View>
                  <View style={styles.recentInfo}>
                    <Text style={styles.recentCat}>{e.category}</Text>
                    {e.note ? <Text style={styles.recentNote} numberOfLines={1}>{e.note}</Text> : null}
                  </View>
                  <Text style={styles.recentAmount}>₹{e.amount.toFixed(2)}</Text>
                </View>
              );
            })
          )}
        </View>

        <View style={{ height: SPACING.xl }} />
      </ScrollView>

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddExpense')}
        activeOpacity={0.85}
      >
        <Ionicons name="add" size={28} color={COLORS.white} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  greeting: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  subGreeting: { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  totalCard: {
    margin: SPACING.md,
    marginTop: SPACING.sm,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 20,
    elevation: 8,
  },
  totalLabel: { fontSize: 13, color: 'rgba(255,255,255,0.8)', letterSpacing: 0.5 },
  totalAmount: { fontSize: 40, fontWeight: '800', color: COLORS.white, marginVertical: SPACING.sm },
  totalRow: { flexDirection: 'row', gap: SPACING.sm, flexWrap: 'wrap' },
  totalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    gap: 4,
  },
  totalBadgeText: { fontSize: 12, color: COLORS.white, fontWeight: '600' },
  section: { paddingHorizontal: SPACING.md, marginBottom: SPACING.md },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.md },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.text },
  seeAll: { fontSize: 14, color: COLORS.primary, fontWeight: '600' },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  categoryGridTablet: { justifyContent: 'space-between' },
  categoryCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  catIcon: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  catEmoji: { fontSize: 20 },
  catName: { fontSize: 13, color: COLORS.textSecondary, marginBottom: 2 },
  catAmount: { fontSize: 16, fontWeight: '700', color: COLORS.text, marginBottom: SPACING.sm },
  progressBg: {
    height: 4,
    backgroundColor: COLORS.border,
    borderRadius: RADIUS.full,
    marginBottom: 4,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: RADIUS.full },
  catPercent: { fontSize: 11, color: COLORS.textLight },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
  },
  emptyEmoji: { fontSize: 40, marginBottom: SPACING.sm },
  emptyText: { fontSize: 16, fontWeight: '600', color: COLORS.text },
  emptySubText: { fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 1,
  },
  recentIcon: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  recentInfo: { flex: 1 },
  recentCat: { fontSize: 14, fontWeight: '600', color: COLORS.text },
  recentNote: { fontSize: 12, color: COLORS.textSecondary },
  recentAmount: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  fab: {
    position: 'absolute',
    right: SPACING.md,
    bottom: SPACING.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 8,
  },
});

export default DashboardScreen;
