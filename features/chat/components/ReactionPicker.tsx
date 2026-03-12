import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, FadeOutUp, LinearTransition } from 'react-native-reanimated';

import { REACTION_EMOJIS } from '@/features/chat/data/mockMessages';
import { ReactionEmoji } from '@/features/chat/types/chat';

import { ReactionEmoji as ReactionEmojiAsset } from './ReactionEmoji';

type ReactionPickerProps = {
  onSelect: (emoji: ReactionEmoji) => void;
};

export function ReactionPicker({ onSelect }: ReactionPickerProps) {
  return (
    <Animated.View
      entering={FadeInDown.duration(100)}
      exiting={FadeOutUp.duration(80)}
      layout={LinearTransition.springify().damping(28).stiffness(320).mass(0.6)}
      style={styles.container}>
      {REACTION_EMOJIS.map((emoji) => (
        <Pressable key={emoji} onPress={() => onSelect(emoji)} style={styles.emojiButton}>
          <ReactionEmojiAsset emoji={emoji} />
        </Pressable>
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
    backgroundColor: '#241713',
    borderColor: '#4A332B',
    borderRadius: 24,
    borderWidth: 1,
    elevation: 8,
    flexDirection: 'row',
    marginBottom: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    zIndex: 10,
  },
  emojiButton: {
    paddingHorizontal: 8,
  },
});
