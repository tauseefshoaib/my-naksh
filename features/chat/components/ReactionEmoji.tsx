import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { ReactionEmoji as ReactionEmojiType } from '@/features/chat/types/chat';

const EMOJI_IMAGE_MAP: Record<ReactionEmojiType, string> = {
  '🙏': 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f64f.png',
  '✨': 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/2728.png',
  '🌙': 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f319.png',
};

type ReactionEmojiProps = {
  emoji: ReactionEmojiType;
  size?: number;
};

export function ReactionEmoji({ emoji, size = 22 }: ReactionEmojiProps) {
  return (
    <View style={[styles.frame, { height: size, width: size }]}>
      <Image
        contentFit="contain"
        source={{ uri: EMOJI_IMAGE_MAP[emoji] }}
        style={{ height: size, width: size }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
