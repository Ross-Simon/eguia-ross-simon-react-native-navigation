import React, { useEffect, useRef } from 'react';
import { View, Text, Image, Pressable, Animated } from 'react-native';
import { CartItem } from '../../types';
import { useTheme } from '../../hooks/useTheme';
import { styles } from './AddToCartNotification.styles';

interface AddToCartNotificationProps {
  item: CartItem | null;
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  onQuantityChange: (newQuantity: number) => void;
}

export const AddToCartNotification: React.FC<AddToCartNotificationProps> = ({
  item,
  visible,
  onConfirm,
  onCancel,
  onQuantityChange,
}) => {
  const { theme } = useTheme();
  const slideAnim = useRef(new Animated.Value(200)).current;

  useEffect(() => {
    if (visible && item) {
      // Slide up
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      }).start();
    } else {
      // Slide down
      Animated.timing(slideAnim, {
        toValue: 200,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, item]);

  const handleIncrement = () => {
    if (item) {
      onQuantityChange(item.quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (item && item.quantity > 1) {
      onQuantityChange(item.quantity - 1);
    }
  };

  if (!item) return null;

  const itemTotal = (item.price * item.quantity).toFixed(2);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <View style={[styles.content, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerText, { color: theme.colors.text }]}>
            Confirm Order
          </Text>
          <Pressable
            style={({ pressed }) => [
              styles.dismissButton,
              pressed && styles.dismissButtonPressed,
            ]}
            onPress={onCancel}
          >
            <Text style={[styles.dismissButtonText, { color: theme.colors.subText }]}>✕</Text>
          </Pressable>
        </View>

        <View style={styles.itemContainer}>
          {/* Product Image */}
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

          {/* Product Details */}
          <View style={styles.detailsContainer}>
            <Text style={[styles.productName, { color: theme.colors.text }]} numberOfLines={2}>
              {item.name}
            </Text>

            <Text style={[styles.price, { color: theme.colors.subText }]}>
              ₱{item.price.toFixed(2)} each
            </Text>

            {/* Quantity Controls */}
            <View style={styles.quantityRow}>
              <View style={styles.quantityControls}>
                <Pressable
                  style={({ pressed }) => [
                    styles.quantityButton,
                    { backgroundColor: theme.colors.danger },
                    pressed && styles.quantityButtonPressed,
                  ]}
                  onPress={handleDecrement}
                >
                  <Text style={styles.quantityButtonText}>-</Text>
                </Pressable>

                <Text style={[styles.quantity, { color: theme.colors.text }]}>
                  {item.quantity}
                </Text>

                <Pressable
                  style={({ pressed }) => [
                    styles.quantityButton,
                    { backgroundColor: theme.colors.success },
                    pressed && styles.quantityButtonPressed,
                  ]}
                  onPress={handleIncrement}
                >
                  <Text style={styles.quantityButtonText}>+</Text>
                </Pressable>
              </View>

              <Text style={[styles.itemTotal, { color: theme.colors.text }]}>
                ₱{itemTotal}
              </Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <Pressable
            style={({ pressed }) => [
              styles.cancelButton,
              { borderColor: theme.colors.border },
              pressed && styles.cancelButtonPressed,
            ]}
            onPress={onCancel}
          >
            <Text style={[styles.cancelButtonText, { color: theme.colors.text }]}>
              Cancel
            </Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.confirmButton,
              { backgroundColor: theme.colors.primary },
              pressed && styles.confirmButtonPressed,
            ]}
            onPress={onConfirm}
          >
            <Text style={styles.confirmButtonText}>
              Add to Cart
            </Text>
          </Pressable>
        </View>
      </View>
    </Animated.View>
  );
};