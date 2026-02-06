import React from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { useTheme } from '../../hooks/useTheme';
import { useCart } from '../../hooks/useCart';
import { CartItem } from '../../components/CartItem/CartItem';
import { RemoveConfirmationModal } from '../../components/RemoveConfirmation/RemoveConfirmation';
import { styles } from './CartScreen.styles';

type CartScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Cart'>;

interface CartScreenProps {
  navigation: CartScreenNavigationProp;
}

export const CartScreen: React.FC<CartScreenProps> = ({ navigation }) => {
  const { theme } = useTheme();
  const { cartItems, totalPrice, pendingRemovalItem, confirmRemoval, cancelRemoval } = useCart();

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleProceedToCheckout = () => {
    navigation.navigate('Checkout');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.backButtonPressed,
          ]}
          onPress={handleGoBack}
        >
          <Text style={[styles.backButtonText, { color: theme.colors.text }]}>
            ← Back
          </Text>
        </Pressable>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          🛒 Shopping Cart
        </Text>
      </View>

      {/* Cart Items or Empty State */}
      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: theme.colors.subText }]}>
            Your cart is empty
          </Text>
          <Pressable
            style={({ pressed }) => [
              styles.shopButton,
              { backgroundColor: theme.colors.primary },
              pressed && styles.shopButtonPressed,
            ]}
            onPress={handleGoBack}
          >
            <Text style={styles.shopButtonText}>Start Shopping</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <CartItem item={item} />}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />

          {/* Footer with Total and Checkout Button */}
          <View style={[styles.footer, { backgroundColor: theme.colors.card, borderTopColor: theme.colors.border }]}>
            <View style={styles.totalContainer}>
              <Text style={[styles.totalLabel, { color: theme.colors.subText }]}>
                Total:
              </Text>
              <Text style={[styles.totalPrice, { color: theme.colors.text }]}>
                ₱{totalPrice.toFixed(2)}
              </Text>
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.checkoutButton,
                { backgroundColor: theme.colors.primary },
                pressed && styles.checkoutButtonPressed,
              ]}
              onPress={handleProceedToCheckout}
            >
              <Text style={styles.checkoutButtonText}>
                Proceed to Checkout
              </Text>
            </Pressable>
          </View>
        </>
      )}

      {/* Remove Confirmation Modal */}
      <RemoveConfirmationModal
        item={pendingRemovalItem}
        visible={!!pendingRemovalItem}
        onConfirm={confirmRemoval}
        onCancel={cancelRemoval}
      />
    </View>
  );
};