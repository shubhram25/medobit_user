import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useThemeColor } from '@/hooks/useThemeColor';

const { width } = Dimensions.get('window');

interface CustomAlertProps {
  visible: boolean;
  title: string;
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info' | 'logout';
  buttons?: Array<{
    text: string;
    style?: 'default' | 'cancel' | 'destructive';
    onPress?: () => void;
  }>;
  onClose?: () => void;
}

export default function CustomAlert({
  visible,
  title,
  message,
  type = 'info',
  buttons = [{ text: 'OK', style: 'default' }],
  onClose
}: CustomAlertProps) {
  const card = useThemeColor({}, 'card' as any);
  const text = useThemeColor({}, 'text');
  const subtleText = useThemeColor({}, 'subtleText' as any);
  const primary = useThemeColor({}, 'primary');

  const getIconAndColor = () => {
    switch (type) {
      case 'success':
        return { icon: 'checkmark-circle', color: '#10B981', bgColor: '#10B98115' };
      case 'error':
        return { icon: 'close-circle', color: '#EF4444', bgColor: '#EF444415' };
      case 'warning':
        return { icon: 'warning', color: '#F59E0B', bgColor: '#F59E0B15' };
      case 'logout':
        return { icon: 'log-out-outline', color: '#EF4444', bgColor: '#EF444415' };
      default:
        return { icon: 'information-circle', color: primary, bgColor: `${primary}15` };
    }
  };

  const { icon, color, bgColor } = getIconAndColor();

  const handleButtonPress = (button: typeof buttons[0]) => {
    button.onPress?.();
    onClose?.();
  };

  const getButtonStyle = (buttonStyle?: string) => {
    switch (buttonStyle) {
      case 'destructive':
        return { backgroundColor: '#EF4444', color: '#FFFFFF' };
      case 'cancel':
        return { backgroundColor: 'transparent', color: subtleText, borderColor: subtleText };
      default:
        return { backgroundColor: primary, color: '#FFFFFF' };
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <BlurView intensity={20} style={styles.overlay}>
        <View style={styles.container}>
          <View style={[styles.alertBox, { backgroundColor: card }]}>
            {/* Icon Section */}
            <View style={[styles.iconContainer, { backgroundColor: bgColor }]}>
              <Ionicons name={icon as any} size={32} color={color} />
            </View>

            {/* Content Section */}
            <View style={styles.content}>
              <Text style={[styles.title, { color: text }]}>{title}</Text>
              <Text style={[styles.message, { color: subtleText }]}>{message}</Text>
            </View>

            {/* Buttons Section */}
            <View style={styles.buttonContainer}>
              {buttons.map((button, index) => {
                const buttonStyles = getButtonStyle(button.style);
                const isCancel = button.style === 'cancel';
                
                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.button,
                      { backgroundColor: buttonStyles.backgroundColor },
                      isCancel && { borderWidth: 1.5, borderColor: buttonStyles.borderColor },
                      buttons.length === 1 && styles.singleButton,
                      index === 0 && buttons.length > 1 && styles.firstButton,
                      index === buttons.length - 1 && buttons.length > 1 && styles.lastButton
                    ]}
                    onPress={() => handleButtonPress(button)}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.buttonText, { color: buttonStyles.color }]}>
                      {button.text}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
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
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  content: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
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
  buttonContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  singleButton: {
    flex: 1,
  },
  firstButton: {
    // Additional styling for first button if needed
  },
  lastButton: {
    // Additional styling for last button if needed
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
