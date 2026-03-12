import { Ionicons } from '@expo/vector-icons';
import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector, GestureType } from 'react-native-gesture-handler';
import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { FEEDBACK_REASONS } from '@/features/chat/data/mockMessages';
import { ChatMessage, FeedbackReason, FeedbackType, ReactionEmoji } from '@/features/chat/types/chat';
import { formatChatTime } from '@/features/chat/utils/format';

import { ReactionEmoji as ReactionEmojiAsset } from './ReactionEmoji';
import { ReactionPicker } from './ReactionPicker';

type MessageBubbleProps = {
  isReactionPickerVisible: boolean;
  message: ChatMessage;
  onLongPress: (messageId: string) => void;
  onReactionSelect: (messageId: string, emoji: ReactionEmoji) => void;
  onReply: (messageId: string) => void;
  onUpdateFeedback: (messageId: string, feedbackType: FeedbackType, reason?: FeedbackReason) => void;
  replyPreviewText?: string;
  scrollGesture: GestureType;
};

const REPLY_TRIGGER = 72;
const SNAPPY_LAYOUT_SPRING = LinearTransition.springify().damping(28).stiffness(320).mass(0.6);
function MessageBubbleComponent({
  isReactionPickerVisible,
  message,
  onLongPress,
  onReactionSelect,
  onReply,
  onUpdateFeedback,
  replyPreviewText,
  scrollGesture,
}: MessageBubbleProps) {
  const translateX = useSharedValue(0);

  const isUser = message.sender === 'user';
  const isSystem = message.type === 'event';
  const isAI = message.sender === 'ai_astrologer';

  const bubbleAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const replyIconAnimatedStyle = useAnimatedStyle(() => ({
    opacity: Math.min(translateX.value / 44, 1),
    transform: [{ scale: 0.92 + Math.min(translateX.value / 120, 0.12) }],
  }));

  const panGesture = Gesture.Pan()
    .enabled(!isSystem)
    .activeOffsetX([24, 999])
    .failOffsetY([-8, 8])
    .simultaneousWithExternalGesture(scrollGesture)
    .onUpdate((event) => {
      translateX.value = Math.max(0, Math.min(event.translationX, 92));
    })
    .onEnd(() => {
      const shouldReply = translateX.value > REPLY_TRIGGER;
      translateX.value = withSpring(0, {
        damping: 20,
        stiffness: 360,
        mass: 0.55,
      });

      if (shouldReply) {
        runOnJS(onReply)(message.id);
      }
    });

  const longPressGesture = Gesture.LongPress()
    .enabled(!isSystem)
    .minDuration(220)
    .maxDistance(18)
    .simultaneousWithExternalGesture(scrollGesture)
    .onStart(() => {
      runOnJS(onLongPress)(message.id);
    });

  const composedGesture = Gesture.Race(panGesture, longPressGesture);

  const containerStyle = [
    styles.row,
    isSystem ? styles.systemRow : isUser ? styles.userRow : styles.otherRow,
  ];

  const bubbleStyle = [
    styles.bubble,
    isSystem ? styles.systemBubble : isUser ? styles.userBubble : styles.otherBubble,
  ];

  const messageColumnStyle = [
    styles.messageColumn,
    isSystem ? styles.systemColumn : isUser ? styles.userColumn : styles.otherColumn,
  ];

  return (
    <Animated.View entering={FadeIn.duration(120)} layout={SNAPPY_LAYOUT_SPRING}>
      <View style={containerStyle}>
        {!isSystem ? (
          <Animated.View pointerEvents="none" style={[styles.replyIconWrap, replyIconAnimatedStyle]}>
            <Ionicons name="arrow-undo" size={18} color="#F2C078" />
          </Animated.View>
        ) : null}

        <GestureDetector gesture={composedGesture}>
          <Animated.View style={[messageColumnStyle, bubbleAnimatedStyle]}>
            {isReactionPickerVisible ? (
              <ReactionPicker onSelect={(emoji) => onReactionSelect(message.id, emoji)} />
            ) : null}

            <Pressable>
              <View style={bubbleStyle}>
                {replyPreviewText ? (
                  <View style={styles.replySnippet}>
                    <Text numberOfLines={2} style={styles.replySnippetText}>
                      {replyPreviewText}
                    </Text>
                  </View>
                ) : null}

                <Text style={[styles.messageText, isSystem && styles.systemMessageText]}>{message.text}</Text>

                <View style={styles.footerRow}>
                  <Text style={styles.timeText}>{formatChatTime(message.timestamp)}</Text>
                </View>
              </View>
            </Pressable>

            {message.reaction ? (
              <Animated.View entering={FadeIn.duration(90)} exiting={FadeOut.duration(80)} style={styles.reactionTag}>
                <ReactionEmojiAsset emoji={message.reaction} size={18} />
              </Animated.View>
            ) : null}

            {isAI ? (
              <Animated.View layout={SNAPPY_LAYOUT_SPRING} style={styles.feedbackWrap}>
                <View style={styles.feedbackToggleRow}>
                  <Pressable
                    onPress={() => onUpdateFeedback(message.id, message.feedbackType === 'liked' ? null : 'liked')}
                    style={[
                      styles.feedbackButton,
                      message.feedbackType === 'liked' && styles.feedbackButtonActive,
                    ]}>
                    <Ionicons
                      color={message.feedbackType === 'liked' ? '#1C1917' : '#D1D5DB'}
                      name="thumbs-up"
                      size={14}
                    />
                    <Text
                      style={[
                        styles.feedbackLabel,
                        message.feedbackType === 'liked' && styles.feedbackLabelActive,
                      ]}>
                      Like
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={() =>
                      onUpdateFeedback(message.id, message.feedbackType === 'disliked' ? null : 'disliked')
                    }
                    style={[
                      styles.feedbackButton,
                      message.feedbackType === 'disliked' && styles.feedbackDislikeActive,
                    ]}>
                    <Ionicons
                      color={message.feedbackType === 'disliked' ? '#1C1917' : '#D1D5DB'}
                      name="thumbs-down"
                      size={14}
                    />
                    <Text
                      style={[
                        styles.feedbackLabel,
                        message.feedbackType === 'disliked' && styles.feedbackLabelActive,
                      ]}>
                      Dislike
                    </Text>
                  </Pressable>
                </View>

                {message.feedbackType === 'disliked' ? (
                  <Animated.View
                    entering={FadeIn.duration(110)}
                    exiting={FadeOut.duration(80)}
                    layout={SNAPPY_LAYOUT_SPRING}
                    style={styles.feedbackChipsRow}>
                    {FEEDBACK_REASONS.map((reason) => {
                      const active = message.feedbackReason === reason;
                      return (
                        <Pressable
                          key={reason}
                          onPress={() => onUpdateFeedback(message.id, 'disliked', reason)}
                          style={[styles.feedbackChip, active && styles.feedbackChipActive]}>
                          <Text style={[styles.feedbackChipText, active && styles.feedbackChipTextActive]}>
                            {reason}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </Animated.View>
                ) : null}
              </Animated.View>
            ) : null}
          </Animated.View>
        </GestureDetector>
      </View>
    </Animated.View>
  );
}

export const MessageBubble = memo(MessageBubbleComponent);

const styles = StyleSheet.create({
  bubble: {
    borderRadius: 24,
    maxWidth: '88%',
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  feedbackButton: {
    alignItems: 'center',
    backgroundColor: '#221F20',
    borderColor: '#3A3436',
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  feedbackButtonActive: {
    backgroundColor: '#F5D7A1',
    borderColor: '#F5D7A1',
  },
  feedbackChip: {
    backgroundColor: '#1F1A1B',
    borderColor: '#393033',
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  feedbackChipActive: {
    backgroundColor: '#F2C078',
    borderColor: '#F2C078',
  },
  feedbackChipText: {
    color: '#D6D3D1',
    fontSize: 12,
    fontWeight: '600',
  },
  feedbackChipTextActive: {
    color: '#1C1917',
  },
  feedbackChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  feedbackDislikeActive: {
    backgroundColor: '#F0B47A',
    borderColor: '#F0B47A',
  },
  feedbackLabel: {
    color: '#E5E7EB',
    fontSize: 12,
    fontWeight: '700',
  },
  feedbackLabelActive: {
    color: '#1C1917',
  },
  feedbackToggleRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  feedbackWrap: {
    marginTop: 6,
  },
  footerRow: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  messageColumn: {
    maxWidth: '88%',
  },
  messageText: {
    color: '#F9FAFB',
    fontSize: 15,
    lineHeight: 22,
  },
  otherBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#241C1B',
    borderColor: '#3A2F2D',
    borderWidth: 1,
  },
  otherRow: {
    justifyContent: 'flex-start',
  },
  reactionTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#161214',
    borderColor: '#31292C',
    borderRadius: 999,
    borderWidth: 1,
    marginLeft: 8,
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  replyIconWrap: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    left: 10,
    position: 'absolute',
    top: 10,
    width: 32,
    zIndex: 0,
  },
  replySnippet: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderLeftColor: '#F2C078',
    borderLeftWidth: 3,
    borderRadius: 12,
    marginBottom: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  replySnippetText: {
    color: '#D6D3D1',
    fontSize: 12,
    lineHeight: 18,
  },
  row: {
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  systemBubble: {
    alignSelf: 'center',
    backgroundColor: '#1B1718',
    borderColor: '#2B2527',
    borderWidth: 1,
    maxWidth: '100%',
  },
  systemMessageText: {
    color: '#D6D3D1',
    textAlign: 'center',
  },
  systemColumn: {
    alignItems: 'center',
    alignSelf: 'center',
    maxWidth: '100%',
  },
  systemRow: {
    justifyContent: 'center',
  },
  timeText: {
    color: '#A8A29E',
    fontSize: 11,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#5B3418',
    borderBottomRightRadius: 8,
  },
  userColumn: {
    alignItems: 'flex-end',
    alignSelf: 'flex-end',
  },
  userRow: {
    justifyContent: 'flex-end',
  },
  otherColumn: {
    alignItems: 'flex-start',
    alignSelf: 'flex-start',
  },
});
