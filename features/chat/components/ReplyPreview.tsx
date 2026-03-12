import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp, FadeOutDown, LinearTransition } from 'react-native-reanimated';

type ReplyPreviewProps = {
  messageText: string;
  senderLabel: string;
  onCancel: () => void;
};

export function ReplyPreview({ messageText, senderLabel, onCancel }: ReplyPreviewProps) {
  return (
    <Animated.View
      entering={FadeInUp.duration(110)}
      exiting={FadeOutDown.duration(80)}
      layout={LinearTransition.springify().damping(28).stiffness(320).mass(0.6)}
      style={styles.container}>
      <View style={styles.accent} />
      <View style={styles.content}>
        <Text style={styles.label}>Replying to {senderLabel}</Text>
        <Text numberOfLines={1} style={styles.message}>
          {messageText}
        </Text>
      </View>
      <Pressable onPress={onCancel} hitSlop={10} style={styles.cancelButton}>
        <Ionicons name="close" size={18} color="#E5E7EB" />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  accent: {
    backgroundColor: '#D4A574',
    borderRadius: 999,
    width: 4,
  },
  cancelButton: {
    padding: 4,
  },
  container: {
    alignItems: 'center',
    backgroundColor: '#1C1716',
    borderColor: '#3A302B',
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    marginBottom: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  label: {
    color: '#F5D7A1',
    fontSize: 12,
    fontWeight: '700',
  },
  message: {
    color: '#D1D5DB',
    fontSize: 13,
  },
});
