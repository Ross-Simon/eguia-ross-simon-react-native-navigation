import React from 'react';
import { View, Text, FlatList, Pressable, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { useTheme } from '../../hooks/useTheme';
import { useCart } from '../../hooks/useCart';
import { styles } from './CheckoutScreen.styles';

type CheckoutScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Checkout'>;

interface CheckoutScreenProps {
  navigation: CheckoutScreenNavigationProp;
}

export const CheckoutScreen: React.FC<CheckoutScreenProps> = ({ navigation }) => {
  const { theme } = useTheme();
  const { cartItems, totalPrice, clearCart } = useCart();

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleCheckout = () => {
    Alert.alert(
      'Checkout Successful',
      'Your order has been placed successfully!',
      [
        {
          text: 'OK',
          onPress: () => {
            clearCart();
            navigation.reset({
              index: 0,
              routes: [{ name: 'Home' }],
            });
          },
        },
      ]
    );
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
          🧾 Checkout
        </Text>
      </View>

      {/* Order Summary */}
      <View style={styles.content}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Order Summary
        </Text>

        <FlatList
          data={cartItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[styles.itemRow, { borderBottomColor: theme.colors.border }]}>
              <View style={styles.itemInfo}>
                <Text style={[styles.itemName, { color: theme.colors.text }]} numberOfLines={2}>
                  {item.name}
                </Text>
                <Text style={[styles.itemQuantity, { color: theme.colors.subText }]}>
                  Qty: {item.quantity} × ₱{item.price.toFixed(2)}
                </Text>
              </View>
              <Text style={[styles.itemTotal, { color: theme.colors.text }]}>
                ₱{(item.price * item.quantity).toFixed(2)}
              </Text>
            </View>
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />

        {/* Price Breakdown */}
        <View style={[styles.priceBreakdown, { borderTopColor: theme.colors.border }]}>
          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: theme.colors.subText }]}>
              Subtotal:
            </Text>
            <Text style={[styles.priceValue, { color: theme.colors.text }]}>
              ₱{totalPrice.toFixed(2)}
            </Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: theme.colors.subText }]}>
              Shipping:
            </Text>
            <Text style={[styles.priceValue, { color: theme.colors.success }]}>
              Free
            </Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: theme.colors.subText }]}>
              Location: 
            </Text>
            <Text style={[styles.priceValue, { color: theme.colors.text }]}>
              Brgy. Calingatan, Mataasnakahoy
            </Text>
          </View>

          <View style={[styles.totalRow, { borderTopColor: theme.colors.border }]}>
            <Text style={[styles.totalLabel, { color: theme.colors.text }]}>
              Total:
            </Text>
            <Text style={[styles.totalValue, { color: theme.colors.text }]}>
              ₱{totalPrice.toFixed(2)}
            </Text>
          </View>
        </View>
      </View>

      {/* Checkout Button */}
      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.checkoutButton,
            { backgroundColor: theme.colors.primary },
            pressed && styles.checkoutButtonPressed,
          ]}
          onPress={handleCheckout}
        >
          <Text style={styles.checkoutButtonText}>
            Complete Checkout
          </Text>
        </Pressable>
      </View>
    </View>
  );
};