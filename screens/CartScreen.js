import React, { useContext } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Trash2, Plus, Minus } from "lucide-react-native";
import { CartContext } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { formatPrice } from "../utils/theme";

export default function CartScreen({ navigation }) {
  const { cart, updateCartItem, removeItem } = useContext(CartContext);
  const { colors } = useTheme();

  if (!cart.items.length) {
    return (
      <View style={[styles.emptyBox, { backgroundColor: colors.bg }]}>
        <Text style={[styles.emptyTitle, { color: colors.text }]}>
          Your cart is empty
        </Text>
        <Text style={[styles.emptySub, { color: colors.muted }]}>
          Explore products and add items to begin.
        </Text>
        <TouchableOpacity
          style={[styles.shopBtn, { backgroundColor: colors.primary }]}
          onPress={() => navigation.navigate("ExploreTab")}
        >
          <Text style={[styles.shopBtnText, { color: colors.primaryText }]}>
            Browse Products
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <FlatList
        data={cart.items}
        keyExtractor={(item) => item.productId._id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => {
          const prod = item.productId;
          const unitPrice = prod.discountPrice || prod.price;
          return (
            <View
              style={[
                styles.row,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <Image
                source={{ uri: prod.images?.[0] }}
                style={[styles.thumb, { backgroundColor: colors.bg }]}
              />
              <View style={styles.details}>
                <Text
                  style={[styles.title, { color: colors.text }]}
                  numberOfLines={1}
                >
                  {prod.title}
                </Text>
                <Text style={[styles.price, { color: colors.accent }]}>
                  {formatPrice(unitPrice * item.quantity)}
                </Text>
                <View style={styles.qtyRow}>
                  <TouchableOpacity
                    style={[
                      styles.qtyBtn,
                      { borderColor: colors.border },
                    ]}
                    onPress={() => updateCartItem(prod._id, -1, false)}
                  >
                    <Minus size={14} color={colors.text} />
                  </TouchableOpacity>
                  <Text style={[styles.qty, { color: colors.text }]}>
                    {item.quantity}
                  </Text>
                  <TouchableOpacity
                    style={[
                      styles.qtyBtn,
                      { borderColor: colors.border },
                    ]}
                    onPress={() => updateCartItem(prod._id, 1, false)}
                  >
                    <Plus size={14} color={colors.text} />
                  </TouchableOpacity>
                </View>
              </View>
              <TouchableOpacity
                onPress={() => removeItem(prod._id)}
                style={{ padding: 6 }}
              >
                <Trash2 size={18} color={colors.danger} />
              </TouchableOpacity>
            </View>
          );
        }}
      />

      <View
        style={[
          styles.summary,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <View style={styles.totalRow}>
          <Text style={[styles.totalLabel, { color: colors.muted }]}>
            Subtotal
          </Text>
          <Text style={[styles.totalValue, { color: colors.text }]}>
            {formatPrice(cart.totalAmount)}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.checkoutBtn, { backgroundColor: colors.primary }]}
          onPress={() => navigation.navigate("Checkout")}
        >
          <Text style={[styles.checkoutText, { color: colors.primaryText }]}>
            Proceed to Checkout
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  emptyBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  emptyTitle: { fontSize: 20, fontWeight: "800" },
  emptySub: {
    fontSize: 14,
    marginTop: 6,
    marginBottom: 20,
  },
  shopBtn: {
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 10,
  },
  shopBtnText: { fontWeight: "700" },
  row: {
    flexDirection: "row",
    padding: 12,
    borderRadius: 14,
    marginBottom: 12,
    alignItems: "center",
    borderWidth: 1,
  },
  thumb: {
    width: 68,
    height: 68,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
  },
  details: { flex: 1, marginLeft: 12 },
  title: { fontSize: 15, fontWeight: "700" },
  price: {
    fontSize: 14,
    fontWeight: "800",
    marginTop: 4,
  },
  qtyRow: { flexDirection: "row", alignItems: "center", marginTop: 8, gap: 12 },
  qtyBtn: {
    borderWidth: 1,
    padding: 5,
    borderRadius: 6,
  },
  qty: { fontSize: 14, fontWeight: "700" },
  summary: {
    padding: 18,
    borderTopWidth: 1,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  totalLabel: { fontSize: 16, fontWeight: "600" },
  totalValue: { fontSize: 20, fontWeight: "800" },
  checkoutBtn: {
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  checkoutText: { fontSize: 16, fontWeight: "700" },
});
