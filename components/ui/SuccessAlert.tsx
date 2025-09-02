import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useThemeColor } from '@/hooks/useThemeColor';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withSequence,
  withDelay 
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface SuccessAlertProps {
  visible: boolean;
  title: string;
  message: string;
  onClose: () => void;
}

export default function SuccessAlert({ visible, title, message, onClose }: SuccessAlertProps) {
  const card = useThemeColor({}, 'card' as any);
  const text = useThemeColor({}, 'text');
  const subtleText = useThemeColor({}, 'subtleText' as any);
  
  const scale = useSharedValue(0);
  const checkmarkScale = useSharedValue(0);

  React.useEffect(() => {
    if (visible) {
      scale.value = withSpring(1, { damping: 15, stiffness: 150 });
      checkmarkScale.value = withDelay(200, withSequence(
        withSpring(1.2, { damping: 10, stiffness: 200 }),
        withSpring(1, { damping: 15, stiffness: 150 })
      ));
    } else {
      scale.value = withSpring(0);
      checkmarkScale.value = 0;
    }
  }, [visible]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const checkmarkAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkmarkScale.value }],
  }));

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <BlurView intensity={20} style={styles.overlay}>
        <Animated.View style={[styles.container, animatedStyle]}>
          <View style={[styles.alertBox, { backgroundColor: card }]}>
            {/* Success Icon with Animation */}
            <Animated.View style={[styles.iconContainer, checkmarkAnimatedStyle]}>
              <View style={styles.successCircle}>
                <Ionicons name="checkmark" size={40} color="#FFFFFF" />
              </View>
            </Animated.View>

            {/* Content Section */}
            <View style={styles.content}>
              <Text style={[styles.title, { color: text }]}>{title}</Text>
              <Text style={[styles.message, { color: subtleText }]}>{message}</Text>
            </View>

            {/* Success Button */}
            <TouchableOpacity
              style={styles.successButton}
              onPress={onClose}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Great!</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </BlurView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  container: {
    width: width - 48,
    maxWidth: 340,
  },
  alertBox: {
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  iconContainer: {
    marginBottom: 20,
  },
  successCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#10B981',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  content: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
    letterSpacing: 0.2,
  },
  successButton: {
    backgroundColor: '#10B981',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#10B981',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
