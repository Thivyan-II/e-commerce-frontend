import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Star, Plus } from "lucide-react-native";
import { useTheme } from "../context/ThemeContext";
import { formatPrice } from "../utils/theme";

export default function ProductCard({
  product,
  onPress,
  onAddToCart,
  horizontal = false,
}) {
  const { colors } = useTheme();
  const activePrice = product.discountPrice || product.price;

  return (
    <TouchableOpacity
      style={[
        styles.card,
        horizontal ? styles.horizontalCard : styles.gridCard,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Image
        source={{
          uri: product.images?.[0] || "https://via.placeholder.com/300",
        }}
        style={[styles.image, { backgroundColor: colors.bg }]}
      />
      <View style={styles.info}>
        <Text style={[styles.category, { color: colors.muted }]}>
          {product.category}
        </Text>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
          {product.title}
        </Text>
        <View style={styles.ratingRow}>
          <Star size={13} color="#F59E0B" fill="#F59E0B" />
          <Text style={[styles.rating, { color: colors.muted }]}>
            {product.rating}
          </Text>
        </View>
        <View style={styles.bottomRow}>
          <View>
            <Text style={[styles.price, { color: colors.primary }]}>
              {formatPrice(activePrice)}
            </Text>
            {product.discountPrice && (
              <Text style={[styles.oldPrice, { color: colors.muted }]}>
                {formatPrice(product.price)}
              </Text>
            )}
          </View>
          <TouchableOpacity
            style={[styles.addBtn, { backgroundColor: colors.primary }]}
            onPress={onAddToCart}
          >
            <Plus size={16} color={colors.primaryText} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
  },
  horizontalCard: { width: 175, marginRight: 12 },
  gridCard: { flex: 1, margin: 6 },
  image: { width: "100%", height: 135, backgroundColor: "#F1F5F9" },
  info: { padding: 10 },
  category: {
    fontSize: 11,
    textTransform: "uppercase",
    fontWeight: "600",
  },
  title: { fontSize: 14, fontWeight: "700", marginTop: 2 },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    gap: 4,
  },
  rating: { fontSize: 12, fontWeight: "600" },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  price: { fontSize: 15, fontWeight: "800" },
  oldPrice: {
    fontSize: 11,
    textDecorationLine: "line-through",
  },
  addBtn: { padding: 7, borderRadius: 8 },
});
