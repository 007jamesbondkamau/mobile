import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colors, spacing, borderRadius, fontSize } from '../theme';
import { api } from '../api';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const imageUrl = todo.image_url ? api.getImageUrl(todo.image_url) : null;

  return (
    <View style={[styles.container, todo.completed && styles.completedContainer]}>
      {imageUrl && (
        <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
      )}
      <View style={styles.content}>
        <View style={styles.topRow}>
          <TouchableOpacity
            onPress={() => onToggle(todo.id, !todo.completed)}
            style={styles.checkbox}
          >
            <Ionicons
              name={todo.completed ? 'checkmark-circle' : 'ellipse-outline'}
              size={26}
              color={todo.completed ? colors.success : colors.textMuted}
            />
          </TouchableOpacity>
          <View style={styles.textContainer}>
            <Text
              style={[styles.title, todo.completed && styles.completedText]}
              numberOfLines={2}
            >
              {todo.title}
            </Text>
            {todo.description ? (
              <Text style={styles.description} numberOfLines={2}>
                {todo.description}
              </Text>
            ) : null}
          </View>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => onEdit(todo)} style={styles.actionBtn}>
            <Ionicons name="pencil" size={18} color={colors.primaryLight} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onDelete(todo.id)} style={styles.actionBtn}>
            <Ionicons name="trash-outline" size={18} color={colors.danger} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  completedContainer: {
    opacity: 0.7,
  },
  image: {
    width: '100%',
    height: 180,
  },
  content: {
    padding: spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkbox: {
    marginRight: spacing.sm,
    marginTop: 2,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
    lineHeight: 22,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: colors.textMuted,
  },
  description: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  actionBtn: {
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surfaceLight,
  },
});
