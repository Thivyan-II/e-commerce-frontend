import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import api from "../services/api";
import { CartContext } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import CategoryPill from "../components/CategoryPill";
import useDebounce from "../hooks/useDebounce";
import { useTheme } from "../context/ThemeContext";

const CATEGORIES = ["All", "Electronics", "Fashion", "Footwear", "Home"];
const SORTS = [
  { label: "Newest", value: "" },
  { label: "Price: Low", value: "price_asc" },
  { label: "Price: High", value: "price_desc" },
  { label: "Top Rated", value: "rating" },
];

export default function ProductListingScreen({ navigation, route }) {
  const { updateCartItem } = useContext(CartContext);
  const { colors } = useTheme();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(
    route.params?.initialCategory || "All",
  );
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);

  const debouncedSearch = useDebounce(search, 350);

  useEffect(() => {
    if (route.params?.initialCategory) {
      setCategory(route.params.initialCategory);
    }
  }, [route.params?.initialCategory]);

  useEffect(() => {
    const fetchFiltered = async () => {
      try {
        setLoading(true);
        const { data } = await api.get("/products", {
          params: { search: debouncedSearch, category, sort },
        });
        setProducts(data);
      } finally {
        setLoading(false);
      }
    };
    fetchFiltered();
  }, [debouncedSearch, category, sort]);

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <TextInput
        style={[
          styles.searchBox,
          {
            backgroundColor: colors.inputBg,
            borderColor: colors.border,
            color: colors.text,
          },
        ]}
        placeholder="Search products..."
        placeholderTextColor={colors.muted}
        value={search}
        onChangeText={setSearch}
      />

      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
        >
          {CATEGORIES.map((cat) => (
            <CategoryPill
              key={cat}
              label={cat}
              active={category === cat}
              onPress={() => setCategory(cat)}
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.sortRow}>
        {SORTS.map((s) => (
          <TouchableOpacity
            key={s.value}
            onPress={() => setSort(s.value)}
            style={[
              styles.sortChip,
              { backgroundColor: colors.card, borderColor: colors.border },
              sort === s.value && {
                backgroundColor: colors.accent,
                borderColor: colors.accent,
              },
            ]}
          >
            <Text
              style={[
                styles.sortText,
                { color: sort === s.value ? colors.card : colors.text },
              ]}
            >
              {s.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color={colors.primary}
          style={{ marginTop: 40 }}
        />
      ) : (
        <FlatList
          data={products}
          numColumns={2}
          keyExtractor={(item) => item._id}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListEmptyComponent={
            <Text style={[styles.empty, { color: colors.muted }]}>
              No products match your filters.
            </Text>
          }
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() =>
                navigation.navigate("ProductDetails", { productId: item._id })
              }
              onAddToCart={() => updateCartItem(item._id, 1)}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  searchBox: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  filterRow: { marginBottom: 10 },
  sortRow: { flexDirection: "row", gap: 6, marginBottom: 10 },
  sortChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  sortText: { fontSize: 11, fontWeight: "600" },
  empty: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 15,
  },
});
