// App-wide constants

export const COLORS = {
  primary: '#6C63FF',
  primaryDark: '#5A52D5',
  primaryLight: '#8B85FF',
  secondary: '#FF6584',
  background: '#F8F9FF',
  card: '#FFFFFF',
  text: '#1A1A2E',
  textSecondary: '#6B7280',
  textLight: '#9CA3AF',
  border: '#E5E7EB',
  success: '#10B981',
  danger: '#EF4444',
  warning: '#F59E0B',
  white: '#FFFFFF',
  shadow: 'rgba(108, 99, 255, 0.15)',
};

export const CATEGORIES = [
  { label: 'Food', icon: '🍔', color: '#FF6B6B' },
  { label: 'Transport', icon: '🚗', color: '#4ECDC4' },
  { label: 'Shopping', icon: '🛍️', color: '#45B7D1' },
  { label: 'Entertainment', icon: '🎬', color: '#96CEB4' },
  { label: 'Health', icon: '💊', color: '#FFEAA7' },
  { label: 'Education', icon: '📚', color: '#DDA0DD' },
  { label: 'Bills', icon: '📄', color: '#98D8C8' },
  { label: 'Other', icon: '💰', color: '#F7DC6F' },
];

export const getCategoryInfo = (label) => {
  return CATEGORIES.find((c) => c.label === label) || CATEGORIES[7];
};

export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};
