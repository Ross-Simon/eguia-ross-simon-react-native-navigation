import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { Product } from '../../types';
import { useTheme } from '../../hooks/useTheme';
import { useCart } from '../../hooks/useCart';
import { styles } from './ProductCard.styles';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { theme } = useTheme();
  const { setPendingItem } = useCart();

  const handleAddToCart = () => {
    // Create pending item with quantity 1
    setPendingItem({ ...product, quantity: 1 });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.card }]}>
      {/* Product Image */}
      <View style={[styles.imageContainer, { backgroundColor: theme.colors.background }]}>
        {product.image ? (
          <Image
            source={typeof product.image === 'string' ? { uri: product.image } : product.image}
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
          {product.name}
        </Text>

        {product.description && (
          <Text style={[styles.description, { color: theme.colors.subText }]} numberOfLines={2}>
            {product.description}
          </Text>
        )}

        <View style={styles.bottomRow}>
          <Text style={[styles.price, { color: theme.colors.text }]}>
            ₱{product.price.toFixed(2)}
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.addButton,
              { backgroundColor: theme.colors.primary },
              pressed && styles.addButtonPressed,
            ]}
            onPress={handleAddToCart}
          >
            <Text style={styles.addButtonText}>Add</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};