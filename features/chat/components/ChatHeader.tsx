import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type ChatHeaderProps = {
  onEndChat: () => void;
};

export function ChatHeader({ onEndChat }: ChatHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.titleGroup}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>VK</Text>
        </View>
        <View>
          <Text style={styles.title}>Astrologer Vikram</Text>
          <Text style={styles.subtitle}>AI + human guidance</Text>
        </View>
      </View>

      <Pressable onPress={onEndChat} style={styles.endButton}>
        <Ionicons name="close-circle-outline" size={18} color="#FFF7ED" />
        <Text style={styles.endButtonText}>End Chat</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    backgroundColor: '#32211A',
    borderColor: '#8F6840',
    borderWidth: 1,
    height: 42,
    justifyContent: 'center',
    width: 42,
    borderRadius: 21,
  },
  avatarText: {
    color: '#F8E7C8',
    fontSize: 14,
    fontWeight: '700',
  },
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 16,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  endButton: {
    alignItems: 'center',
    backgroundColor: '#7C2D12',
    borderRadius: 999,
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  endButtonText: {
    color: '#FFF7ED',
    fontSize: 13,
    fontWeight: '700',
  },
  subtitle: {
    color: '#A7A29A',
    fontSize: 12,
  },
  title: {
    color: '#F9FAFB',
    fontSize: 16,
    fontWeight: '700',
  },
  titleGroup: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
  },
});
