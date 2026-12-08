import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  ScrollView,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { Star } from "lucide-react-native";
import api from "../services/api";
import { CartContext } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import { useTheme } from "../context/ThemeContext";
import { formatPrice } from "../utils/theme";

const { width } = Dimensions.get("window");

export default function ProductDetailsScreen({ route, navigation }) {
  const { productId } = route.params;
  const { updateCartItem } = useContext(CartContext);
  const { colors } = useTheme();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/products/${productId}`)
      .then((res) => {
        setProduct(res.data.product);
        setRelated(res.data.related || []);
      })
      .finally(() => setLoading(false));
  }, [productId]);

  if (loading || !product) {
    return (
      <View style={[styles.center, { backgroundColor: colors.bg }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const images = product.images?.length
    ? product.images
    : ["https://via.placeholder.com/400"];
  const activePrice = product.discountPrice || product.price;

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Carousel */}
        <FlatList
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          data={images}
          keyExtractor={(_, idx) => String(idx)}
          onMomentumScrollEnd={(e) => {
            const idx = Math.round(e.nativeEvent.contentOffset.x / width);
            setActiveSlide(idx);
          }}
          renderItem={({ item }) => (
            <Image
              source={{ uri: item }}
              style={[styles.carouselImg, { backgroundColor: colors.bg }]}
            />
          )}
        />
        <View style={styles.dots}>
          {images.map((_, idx) => (
            <View
              key={idx}
              style={[
                styles.dot,
                { backgroundColor: colors.border },
                activeSlide === idx && {
                  ...styles.activeDot,
                  backgroundColor: colors.primary,
                },
              ]}
            />
          ))}
        </View>

        <View style={styles.body}>
          <Text style={[styles.category, { color: colors.accent }]}>
            {product.category}
          </Text>
          <Text style={[styles.title, { color: colors.text }]}>
            {product.title}
          </Text>

          <View style={styles.ratingRow}>
            <Star size={16} color="#F59E0B" fill="#F59E0B" />
            <Text style={[styles.rating, { color: colors.muted }]}>
              {product.rating} ({product.reviewsCount || 12} reviews)
            </Text>
          </View>

          <Text style={[styles.description, { color: colors.text }]}>
            {product.description}
          </Text>

          {related.length > 0 && (
            <View style={{ marginTop: 24 }}>
              <Text style={[styles.relatedTitle, { color: colors.text }]}>
                Related Products
              </Text>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={related}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                  <ProductCard
                    product={item}
                    horizontal
                    onPress={() =>
                      navigation.push("ProductDetails", { productId: item._id })
                    }
                    onAddToCart={() => updateCartItem(item._id, 1)}
                  />
                )}
              />
            </View>
          )}
        </View>
      </ScrollView>

      {/* Sticky Bottom CTA */}
      <View
        style={[
          styles.footer,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <View>
          <Text style={[styles.priceLabel, { color: colors.muted }]}>
            Total Price
          </Text>
          <Text style={[styles.price, { color: colors.primary }]}>
            {formatPrice(activePrice)}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.cartBtn, { backgroundColor: colors.primary }]}
          onPress={() => updateCartItem(product._id, 1)}
        >
          <Text style={[styles.cartBtnText, { color: colors.primaryText }]}>
            Add to Cart
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  carouselImg: { width, height: 300, backgroundColor: "#E2E8F0" },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
    gap: 6,
  },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#CBD5E1" },
  activeDot: { width: 18 },
  body: { padding: 18 },
  category: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  title: { fontSize: 22, fontWeight: "800", marginTop: 4 },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 8,
  },
  rating: { fontSize: 14, fontWeight: "600" },
  description: {
    fontSize: 15,
    lineHeight: 22,
    marginTop: 14,
  },
  relatedTitle: {
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 12,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderTopWidth: 1,
  },
  priceLabel: { fontSize: 12 },
  price: { fontSize: 20, fontWeight: "800" },
  cartBtn: {
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 12,
  },
  cartBtnText: { fontWeight: "700", fontSize: 15 },
});
