import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, getCategoryInfo } from '../utils/constants';

const ExpenseCard = ({ expense, onEdit, onDelete }) => {
  const catInfo = getCategoryInfo(expense.category);

  const formattedDate = new Date(expense.date).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const handleDelete = () => {
    Alert.alert(
      'Delete Expense',
      'Are you sure you want to delete this expense?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete(expense._id) },
      ]
    );
  };

  return (
    <View style={styles.card}>
      {/* Left: Category Icon */}
      <View style={[styles.iconContainer, { backgroundColor: catInfo.color + '25' }]}>
        <Text style={styles.icon}>{catInfo.icon}</Text>
      </View>

      {/* Middle: Info */}
      <View style={styles.info}>
        <Text style={styles.category}>{expense.category}</Text>
        {expense.note ? (
          <Text style={styles.note} numberOfLines={1}>{expense.note}</Text>
        ) : null}
        <Text style={styles.date}>{formattedDate}</Text>
      </View>

      {/* Right: Amount + Actions */}
      <View style={styles.right}>
        <Text style={styles.amount}>₹{expense.amount.toFixed(2)}</Text>
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => onEdit(expense)} style={styles.actionBtn}>
            <Ionicons name="pencil-outline" size={16} color={COLORS.primary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete} style={styles.actionBtn}>
            <Ionicons name="trash-outline" size={16} color={COLORS.danger} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  icon: {
    fontSize: 22,
  },
  info: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  category: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  note: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  date: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  right: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 6,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    padding: 4,
  },
});

export default ExpenseCard;
