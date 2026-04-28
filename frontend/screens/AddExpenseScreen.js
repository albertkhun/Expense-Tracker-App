import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Alert,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useExpenses } from '../context/ExpenseContext';
import Input from '../components/Input';
import Button from '../components/Button';
import { COLORS, SPACING, RADIUS, CATEGORIES } from '../utils/constants';

const AddExpenseScreen = ({ navigation, route }) => {
  // If editing, expense is passed via route params
  const editingExpense = route?.params?.expense || null;
  const isEditing = !!editingExpense;

  const { addExpense, updateExpense } = useExpenses();
  const { width } = useWindowDimensions();

  const [amount, setAmount] = useState(editingExpense ? String(editingExpense.amount) : '');
  const [category, setCategory] = useState(editingExpense?.category || '');
  const [date, setDate] = useState(
    editingExpense ? editingExpense.date.substring(0, 10) : new Date().toISOString().substring(0, 10)
  );
  const [note, setNote] = useState(editingExpense?.note || '');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      newErrors.amount = 'Enter a valid amount greater than 0';
    }
    if (!category) newErrors.category = 'Please select a category';
    if (!date) newErrors.date = 'Date is required';
    else {
      const d = new Date(date);
      if (isNaN(d.getTime())) newErrors.date = 'Enter a valid date (YYYY-MM-DD)';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const payload = { amount: Number(amount), category, date, note };
      if (isEditing) {
        await updateExpense(editingExpense._id, payload);
        Alert.alert('Success', 'Expense updated!');
      } else {
        await addExpense(payload);
        Alert.alert('Success', 'Expense added!');
      }
      navigation.goBack();
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong. Please try again.';
      Alert.alert('Error', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="close" size={24} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{isEditing ? 'Edit Expense' : 'Add Expense'}</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Amount */}
          <View style={styles.amountContainer}>
            <Text style={styles.amountLabel}>Amount (₹)</Text>
            <Input
              value={amount}
              onChangeText={(t) => { setAmount(t); setErrors((e) => ({ ...e, amount: '' })); }}
              placeholder="0.00"
              keyboardType="decimal-pad"
              error={errors.amount}
            />
          </View>

          {/* Category Selector */}
          <Text style={styles.sectionLabel}>Category</Text>
          {errors.category ? (
            <Text style={styles.fieldError}>{errors.category}</Text>
          ) : null}
          <View style={styles.categoryGrid}>
            {CATEGORIES.map((cat) => {
              const selected = category === cat.label;
              return (
                <TouchableOpacity
                  key={cat.label}
                  style={[
                    styles.catChip,
                    selected && { backgroundColor: cat.color + '30', borderColor: cat.color },
                  ]}
                  onPress={() => { setCategory(cat.label); setErrors((e) => ({ ...e, category: '' })); }}
                  activeOpacity={0.7}
                >
                  <Text style={styles.catEmoji}>{cat.icon}</Text>
                  <Text
                    style={[styles.catLabel, selected && { color: COLORS.text, fontWeight: '700' }]}
                    numberOfLines={1}
                  >
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Date */}
          <Input
            label="Date (YYYY-MM-DD)"
            value={date}
            onChangeText={(t) => { setDate(t); setErrors((e) => ({ ...e, date: '' })); }}
            placeholder="2024-01-15"
            icon="calendar-outline"
            error={errors.date}
          />

          {/* Note */}
          <Input
            label="Note (optional)"
            value={note}
            onChangeText={setNote}
            placeholder="What was this for?"
            icon="create-outline"
            multiline
            numberOfLines={3}
          />

          {/* Submit */}
          <Button
            title={isEditing ? 'Update Expense' : 'Add Expense'}
            onPress={handleSubmit}
            loading={loading}
            style={styles.submitBtn}
          />

          {isEditing && (
            <Button
              title="Cancel"
              onPress={() => navigation.goBack()}
              variant="outline"
              style={styles.cancelBtn}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: COLORS.text },
  scroll: { padding: SPACING.md, paddingBottom: SPACING.xxl },
  amountContainer: { marginBottom: SPACING.sm },
  amountLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  fieldError: {
    fontSize: 12,
    color: COLORS.danger,
    marginBottom: SPACING.sm,
    marginTop: -SPACING.xs,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  catEmoji: { fontSize: 16 },
  catLabel: { fontSize: 13, color: COLORS.textSecondary },
  submitBtn: { marginTop: SPACING.sm },
  cancelBtn: { marginTop: SPACING.sm },
});

export default AddExpenseScreen;
