export type ChatSender = 'system' | 'user' | 'ai_astrologer' | 'human_astrologer';

export type ChatMessageType = 'event' | 'text' | 'ai' | 'human';

export type FeedbackType = 'liked' | 'disliked' | null;

export type FeedbackReason = 'Inaccurate' | 'Too Vague' | 'Too Long' | null;

export type ReactionEmoji = '🙏' | '✨' | '🌙';

export type ChatMessage = {
  id: string;
  sender: ChatSender;
  text: string;
  timestamp: number;
  type: ChatMessageType;
  replyTo?: string;
  hasFeedback?: boolean;
  feedbackType?: FeedbackType;
  feedbackReason?: FeedbackReason;
  reaction?: ReactionEmoji;
};
