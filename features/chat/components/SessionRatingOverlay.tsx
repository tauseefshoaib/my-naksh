import { Ionicons } from '@expo/vector-icons';
import { Alert, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeOut,
  FadeOutDown,
  LinearTransition,
} from 'react-native-reanimated';

type SessionRatingOverlayProps = {
  onClose: () => void;
  rating: number;
  onSelectRating: (rating: number) => void;
  visible: boolean;
};

export function SessionRatingOverlay({
  onClose,
  rating,
  onSelectRating,
  visible,
}: SessionRatingOverlayProps) {
  const handleSubmit = () => {
    Alert.alert('Rating captured', `You rated this session ${rating || 0} out of 5 stars.`);
    onClose();
  };

  return (
    <Modal animationType="none" transparent visible={visible}>
      <Animated.View entering={FadeIn.duration(110)} exiting={FadeOut.duration(90)} style={styles.root}>
        <Pressable onPress={onClose} style={StyleSheet.absoluteFill} />
        <View style={styles.backdropGlow} />
        <Animated.View
          entering={FadeInDown.duration(120)}
          exiting={FadeOutDown.duration(90)}
          layout={LinearTransition.springify().damping(28).stiffness(320).mass(0.6)}
          style={styles.card}>
          <Text style={styles.kicker}>Session Complete</Text>
          <Text style={styles.title}>Thank you for trusting MyNaksh</Text>
          <Text style={styles.body}>
            Your feedback helps us refine both the AI astrologer and live guidance experience.
          </Text>

          <Animated.View
            layout={LinearTransition.springify().damping(30).stiffness(340).mass(0.55)}
            style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((value) => (
              <Pressable key={value} onPress={() => onSelectRating(value)} style={styles.starButton}>
                <Ionicons
                  color={value <= rating ? '#F4C979' : '#6B7280'}
                  name={value <= rating ? 'star' : 'star-outline'}
                  size={34}
                />
              </Pressable>
            ))}
          </Animated.View>

          <Pressable onPress={handleSubmit} style={styles.submitButton}>
            <Text style={styles.submitLabel}>Submit Rating</Text>
          </Pressable>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdropGlow: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(12, 10, 9, 0.76)',
  },
  body: {
    color: '#D6D3D1',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
  card: {
    backgroundColor: 'rgba(28, 25, 23, 0.95)',
    borderColor: 'rgba(245, 215, 161, 0.18)',
    borderRadius: 30,
    borderWidth: 1,
    marginHorizontal: 24,
    paddingHorizontal: 24,
    paddingVertical: 28,
  },
  kicker: {
    color: '#F5D7A1',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 10,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  root: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  starButton: {
    padding: 4,
  },
  starsRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
    justifyContent: 'center',
    marginTop: 20,
  },
  submitButton: {
    alignItems: 'center',
    backgroundColor: '#F2C078',
    borderRadius: 999,
    marginTop: 24,
    paddingVertical: 14,
  },
  submitLabel: {
    color: '#1C1917',
    fontSize: 14,
    fontWeight: '800',
  },
  title: {
    color: '#FAFAF9',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 10,
    textAlign: 'center',
  },
});
