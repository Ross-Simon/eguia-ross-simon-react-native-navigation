import React, { useEffect, useRef } from 'react';
import { View, Text, Image, Pressable, Modal, Animated } from 'react-native';
import { CartItem } from '../../types';
import { useTheme } from '../../hooks/useTheme';
import { styles } from './RemoveConfirmation.styles';

interface RemoveConfirmationModalProps {
  item: CartItem | null;
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const RemoveConfirmationModal: React.FC<RemoveConfirmationModalProps> = ({
  item,
  visible,
  onConfirm,
  onCancel,
}) => {
  const { theme } = useTheme();
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Scale up and fade in
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 80,
          friction: 10,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Reset animations
      scaleAnim.setValue(0.8);
      fadeAnim.setValue(0);
    }
  }, [visible]);

  if (!item) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onCancel}
    >
      <Animated.View
        style={[
          styles.overlay,
          {
            opacity: fadeAnim,
          },
        ]}
      >
        <Pressable style={styles.overlayTouchable} onPress={onCancel} />

        <Animated.View
          style={[
            styles.modalContainer,
            {
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={[styles.modalContent, { backgroundColor: theme.colors.card }]}>
            {/* Warning Icon */}
            <View style={[styles.iconContainer, { backgroundColor: theme.colors.danger + '20' }]}>
              <Text style={[styles.warningIcon, { color: theme.colors.danger }]}>!</Text>
            </View>

            {/* Title */}
            <Text style={[styles.title, { color: theme.colors.text }]}>
              Remove Item from Cart?
            </Text>

            {/* Product Info */}
            <View style={styles.productInfo}>
              <View style={[styles.imageContainer, { backgroundColor: theme.colors.background }]}>
                {item.image ? (
                  <Image
                    source={typeof item.image === 'string' ? { uri: item.image } : item.image}
                    style={styles.image}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={[styles.imagePlaceholder, { backgroundColor: theme.colors.border }]}>
                    <Text style={[styles.placeholderText, { color: theme.colors.subText }]}>
                      No Image
                    </Text>
                  </View>
                )}
              </View>

              <View style={styles.productDetails}>
                <Text style={[styles.productName, { color: theme.colors.text }]} numberOfLines={2}>
                  {item.name}
                </Text>
                <Text style={[styles.productQuantity, { color: theme.colors.subText }]}>
                  Quantity: {item.quantity}
                </Text>
                <Text style={[styles.productPrice, { color: theme.colors.text }]}>
                  ₱{(item.price * item.quantity).toFixed(2)}
                </Text>
              </View>
            </View>

            {/* Message */}
            <Text style={[styles.message, { color: theme.colors.subText }]}>
              This item will be removed from your cart.
              Removal of item cannot be undone.
            </Text>

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
              <Pressable
                style={({ pressed }) => [
                  styles.cancelButton,
                  { borderColor: theme.colors.border },
                  pressed && styles.cancelButtonPressed,
                ]}
                onPress={onCancel}
              >
                <Text style={[styles.cancelButtonText, { color: theme.colors.text }]}>
                  Keep Item
                </Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.confirmButton,
                  { backgroundColor: theme.colors.danger },
                  pressed && styles.confirmButtonPressed,
                ]}
                onPress={onConfirm}
              >
                <Text style={styles.confirmButtonText}>Remove</Text>
              </Pressable>
            </View>
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};