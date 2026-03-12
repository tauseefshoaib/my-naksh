import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import Animated, { LinearTransition } from 'react-native-reanimated';

import { ChatMessage } from '@/features/chat/types/chat';

import { ReplyPreview } from './ReplyPreview';

type ChatComposerProps = {
  inputValue: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  replyTarget: ChatMessage | null;
  replyLabel: string;
  onCancelReply: () => void;
};

export function ChatComposer({
  inputValue,
  onChangeText,
  onSubmit,
  replyTarget,
  replyLabel,
  onCancelReply,
}: ChatComposerProps) {
  return (
    <Animated.View
      layout={LinearTransition.springify().damping(28).stiffness(320).mass(0.6)}
      style={styles.wrapper}>
      {replyTarget ? (
        <ReplyPreview
          messageText={replyTarget.text}
          senderLabel={replyLabel}
          onCancel={onCancelReply}
        />
      ) : null}

      <View style={styles.container}>
        <TextInput
          blurOnSubmit={false}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmit}
          placeholder="Type your question..."
          placeholderTextColor="#8B8B95"
          returnKeyType="send"
          style={styles.input}
          value={inputValue}
        />
        <Pressable onPress={onSubmit} style={styles.sendButton}>
          <Ionicons name="arrow-up" size={18} color="#1A120F" />
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#191617',
    borderColor: '#2F2A2B',
    borderRadius: 24,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    paddingBottom: 10,
    paddingLeft: 16,
    paddingRight: 10,
    paddingTop: 10,
  },
  input: {
    color: '#F9FAFB',
    flex: 1,
    fontSize: 15,
    paddingVertical: 6,
  },
  sendButton: {
    alignItems: 'center',
    backgroundColor: '#F2C078',
    borderRadius: 18,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  wrapper: {
    paddingHorizontal: 16,
    paddingTop: 10,
  },
});
