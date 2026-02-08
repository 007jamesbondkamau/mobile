import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colors, spacing, fontSize } from '../theme';

export default function EmptyState() {
  return (
    <View style={styles.container}>
      <Ionicons name="clipboard-outline" size={80} color={colors.textMuted} />
      <Text style={styles.title}>No Todos Yet</Text>
      <Text style={styles.subtitle}>
        Tap the + button to create your first todo.{'\n'}
        You can attach photos from your gallery or camera!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.textSecondary,
    marginTop: spacing.lg,
  },
  subtitle: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
    lineHeight: 22,
  },
});
