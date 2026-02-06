import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { CartItem as CartItemType } from '../../types';
import { useTheme } from '../../hooks/useTheme';
import { useCart } from '../../hooks/useCart';
import { styles } from './CartItem.styles';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { theme } = useTheme();
  const { incrementQuantity, decrementQuantity, setPendingRemovalItem } = useCart();

  const itemTotal = (item.price * item.quantity).toFixed(2);

  const handleRemove = () => {
    setPendingRemovalItem(item);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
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
              onPress={() => decrementQuantity(item.id)}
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
              onPress={() => incrementQuantity(item.id)}
            >
              <Text style={styles.quantityButtonText}>+</Text>
            </Pressable>
          </View>

          <Text style={[styles.itemTotal, { color: theme.colors.text }]}>
            ₱{itemTotal}
          </Text>
        </View>

        {/* Remove Button */}
        <Pressable
          style={({ pressed }) => [
            styles.removeButton,
            pressed && styles.removeButtonPressed,
          ]}
          onPress={handleRemove}
        >
          <Text style={[styles.removeButtonText, { color: theme.colors.danger }]}>
            Remove
          </Text>
        </Pressable>
      </View>
    </View>
  );
};