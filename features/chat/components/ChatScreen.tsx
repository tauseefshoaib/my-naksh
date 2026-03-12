import { useMemo, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Gesture } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, LinearTransition } from 'react-native-reanimated';

import { ChatComposer } from '@/features/chat/components/ChatComposer';
import { ChatHeader } from '@/features/chat/components/ChatHeader';
import { MessageBubble } from '@/features/chat/components/MessageBubble';
import { SessionRatingOverlay } from '@/features/chat/components/SessionRatingOverlay';
import { INITIAL_MESSAGES } from '@/features/chat/data/mockMessages';
import { ChatMessage, FeedbackReason, FeedbackType, ReactionEmoji } from '@/features/chat/types/chat';

const SENDER_LABELS: Record<ChatMessage['sender'], string> = {
  ai_astrologer: 'AI Astrologer',
  human_astrologer: 'Astrologer Vikram',
  system: 'System',
  user: 'You',
};

const SNAPPY_LAYOUT_SPRING = LinearTransition.springify().damping(28).stiffness(320).mass(0.6);

export function ChatScreen() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [activeReactionMessageId, setActiveReactionMessageId] = useState<string | null>(null);
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [isRatingVisible, setIsRatingVisible] = useState(false);
  const [rating, setRating] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const scrollGesture = Gesture.Native();

  const messagesById = useMemo(
    () => Object.fromEntries(messages.map((message) => [message.id, message])),
    [messages]
  );

  const replyTarget = replyingToId ? messagesById[replyingToId] ?? null : null;

  const handleReactionSelect = (messageId: string, emoji: ReactionEmoji) => {
    setMessages((currentMessages) =>
      currentMessages.map((message) =>
        message.id === messageId ? { ...message, reaction: message.reaction === emoji ? undefined : emoji } : message
      )
    );
    setActiveReactionMessageId(null);
  };

  const handleReply = (messageId: string) => {
    setReplyingToId(messageId);
    setActiveReactionMessageId(null);
  };

  const handleUpdateFeedback = (
    messageId: string,
    feedbackType: FeedbackType,
    reason: FeedbackReason = null
  ) => {
    setMessages((currentMessages) =>
      currentMessages.map((message) => {
        if (message.id !== messageId) {
          return message;
        }

        return {
          ...message,
          feedbackReason: feedbackType === 'disliked' ? reason : null,
          feedbackType,
          hasFeedback: feedbackType !== null,
        };
      })
    );
  };

  const handleSendMessage = () => {
    const trimmedValue = inputValue.trim();

    if (!trimmedValue) {
      return;
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: `${Date.now()}`,
        sender: 'user',
        text: trimmedValue,
        timestamp: Date.now(),
        type: 'text',
        ...(replyingToId ? { replyTo: replyingToId } : {}),
      },
    ]);
    setInputValue('');
    setReplyingToId(null);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.select({ ios: 'padding', default: undefined })}
        keyboardVerticalOffset={16}
        style={styles.container}>
        <ChatHeader onEndChat={() => setIsRatingVisible(true)} />

        <View style={styles.body}>
          <FlatList
            contentContainerStyle={styles.listContent}
            data={messages}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
            onScrollBeginDrag={() => setActiveReactionMessageId(null)}
            renderItem={({ item }) => (
              <MessageBubble
                isReactionPickerVisible={activeReactionMessageId === item.id}
                message={item}
                onLongPress={(messageId) =>
                  setActiveReactionMessageId((currentId) => (currentId === messageId ? null : messageId))
                }
                onReactionSelect={handleReactionSelect}
                onReply={handleReply}
                scrollGesture={scrollGesture}
                onUpdateFeedback={handleUpdateFeedback}
                replyPreviewText={item.replyTo ? messagesById[item.replyTo]?.text : undefined}
              />
            )}
            showsVerticalScrollIndicator={false}
          />

          <Animated.View entering={FadeIn.duration(120)} layout={SNAPPY_LAYOUT_SPRING}>
            <View style={styles.quickActions}>
              {['Career clarity', 'Saturn remedies', 'Today Panchang'].map((label) => (
                <Pressable key={label} style={styles.quickActionChip}>
                  <Text style={styles.quickActionLabel}>{label}</Text>
                </Pressable>
              ))}
            </View>

            <ChatComposer
              inputValue={inputValue}
              onChangeText={setInputValue}
              onSubmit={handleSendMessage}
              onCancelReply={() => setReplyingToId(null)}
              replyLabel={replyTarget ? SENDER_LABELS[replyTarget.sender] : ''}
              replyTarget={replyTarget}
            />
          </Animated.View>
        </View>
      </KeyboardAvoidingView>

      <SessionRatingOverlay
        onClose={() => setIsRatingVisible(false)}
        onSelectRating={setRating}
        rating={rating}
        visible={isRatingVisible}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    justifyContent: 'space-between',
  },
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 16,
    paddingTop: 8,
  },
  quickActionChip: {
    backgroundColor: '#171314',
    borderColor: '#2E2628',
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  quickActionLabel: {
    color: '#D6D3D1',
    fontSize: 12,
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 16,
  },
  safeArea: {
    backgroundColor: '#0C0A09',
    flex: 1,
  },
});
