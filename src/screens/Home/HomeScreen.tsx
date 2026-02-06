import React, { useState } from 'react';
import { View, Text, FlatList, Pressable, Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { useTheme } from '../../hooks/useTheme';
import { useCart } from '../../hooks/useCart';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { ThemeToggle } from '../../components/ThemeToggle/ThemeToggle';
import { AddToCartNotification } from '../../components/AddToCartNotif/AddToCartNotification';
import { SuccessToast } from '../../components/AddToCartSuccess/AddToCartSuccess';
import { PRODUCTS } from '../../constants/products';
import { styles } from './HomeScreen.styles';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { theme } = useTheme();
  const { totalItems, pendingItem, setPendingItem, confirmPendingItem, cancelPendingItem } = useCart();
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const handleGoToCart = () => {
    navigation.navigate('Cart');
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (pendingItem && newQuantity > 0) {
      setPendingItem({ ...pendingItem, quantity: newQuantity });
    }
  };

  const handleConfirm = () => {
    confirmPendingItem();
    setShowSuccessToast(true);
  };

  const handleCancel = () => {
    cancelPendingItem();
  };

  const handleHideToast = () => {
    setShowSuccessToast(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleRow}>
          {/* Logo Image */}
          <Image
            source={require('../../../assets/Images/Rosswell_logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <View style={styles.titleContainer}>
            <Text style={[styles.title, { color: theme.colors.text }]}>
              Russ Perfumes 
            </Text>
            <Text style={[styles.subtitle, { color: theme.colors.subText }]}>
              Premium Fragrances for Men
            </Text>
          </View>
        </View>
        <ThemeToggle />
      </View>


      {/* Product List */}
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard product={item} />}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Go to Cart Button */}
      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.cartButton,
            { backgroundColor: theme.colors.primary },
            pressed && styles.cartButtonPressed,
          ]}
          onPress={handleGoToCart}
        >
          <Text style={styles.cartButtonText}>
            🛒 Go to Cart {totalItems > 0 && `(${totalItems})`}
          </Text>
        </Pressable>
      </View>

      {/* Add to Cart Confirmation */}
      <AddToCartNotification
        item={pendingItem}
        visible={!!pendingItem}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
        onQuantityChange={handleQuantityChange}
      />

      {/* Success Toast */}
      <SuccessToast
        visible={showSuccessToast}
        message="Added to Cart"
        onHide={handleHideToast}
      />
    </View>
  );
};
