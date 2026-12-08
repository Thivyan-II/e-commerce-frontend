import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import CategoryPill from "../components/CategoryPill";
import { useTheme } from "../context/ThemeContext";

const CATEGORIES = ["All", "Electronics", "Fashion", "Footwear", "Home"];

export default function HomeScreen({ navigation }) {
  const { user } = useContext(AuthContext);
  const { updateCartItem } = useContext(CartContext);
  const { colors } = useTheme();
  const [products, setProducts] = useState([]);
  const [selectedCat, setSelectedCat] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/products")
      .then((res) => setProducts(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.bg }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const featured = products.filter((p) => p.isFeatured);
  const trending = products.filter((p) => p.isTrending);
  const offers = products.filter((p) => p.isSpecialOffer || p.discountPrice);

  const renderHorizontalSection = (title, data) => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {title}
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate("ExploreTab")}>
          <Text style={[styles.seeAll, { color: colors.accent }]}>
            See All
          </Text>
        </TouchableOpacity>
      </View>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={data}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            horizontal
            onPress={() =>
              navigation.navigate("ProductDetails", { productId: item._id })
            }
            onAddToCart={() => updateCartItem(item._id, 1)}
          />
        )}
      />
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        <View style={styles.header}>
          <Text style={[styles.greeting, { color: colors.muted }]}>
            Hello, {user?.name?.split(" ")[0] || "Shopper"}
          </Text>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Discover New Arrivals
          </Text>
        </View>

        {/* Hero Banner */}
        <View style={[styles.hero, { backgroundColor: colors.primary }]}>
          <Text style={[styles.heroBadge, { color: colors.accent }]}>
            SEASON SALE
          </Text>
          <Text style={[styles.heroTitle, { color: colors.primaryText }]}>
            Up to 30% Off{"\n"}Flagship Gear
          </Text>
          <TouchableOpacity
            style={[styles.heroBtn, { backgroundColor: colors.card }]}
            onPress={() => navigation.navigate("ExploreTab")}
          >
            <Text style={[styles.heroBtnText, { color: colors.primary }]}>
              Shop Now
            </Text>
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.catRow}
        >
          {CATEGORIES.map((cat) => (
            <CategoryPill
              key={cat}
              label={cat}
              active={selectedCat === cat}
              onPress={() => {
                setSelectedCat(cat);
                navigation.navigate("ExploreTab", {
                  screen: "ExploreMain",
                  params: { initialCategory: cat },
                });
              }}
            />
          ))}
        </ScrollView>

        {renderHorizontalSection("Featured Products", featured)}
        {renderHorizontalSection("Trending Now", trending)}
        {renderHorizontalSection("Special Offers", offers)}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: { marginTop: 8, marginBottom: 16 },
  greeting: { fontSize: 13, fontWeight: "600" },
  headerTitle: { fontSize: 24, fontWeight: "800" },
  hero: {
    borderRadius: 18,
    padding: 22,
    marginBottom: 18,
  },
  heroBadge: {
    color: "#60A5FA",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginTop: 6,
    lineHeight: 28,
  },
  heroBtn: {
    alignSelf: "flex-start",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 14,
  },
  heroBtnText: { fontWeight: "700", fontSize: 13 },
  catRow: { marginBottom: 18 },
  section: { marginBottom: 22 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 18, fontWeight: "800" },
  seeAll: { fontSize: 13, fontWeight: "600" },
});
