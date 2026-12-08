import React, { useState, useContext, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import { LogOut, Package } from "lucide-react-native";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { formatPrice } from "../utils/theme";
import ThemeToggle from "../components/ThemeToggle";

export default function ProfileScreen() {
  const { user, logout } = useContext(AuthContext);
  const { colors } = useTheme();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      api
        .get("/order")
        .then((res) => setOrders(res.data))
        .finally(() => setLoading(false));
    }, []),
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      {/* User Header Card */}
      <View
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <Text style={[styles.avatarText, { color: colors.primaryText }]}>
            {user?.name?.[0]?.toUpperCase() || "U"}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.name, { color: colors.text }]}>
            {user?.name}
          </Text>
          <Text style={[styles.email, { color: colors.muted }]}>
            {user?.email}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.logoutBtn, { backgroundColor: colors.dangerBg }]}
          onPress={logout}
        >
          <LogOut size={18} color={colors.danger} />
        </TouchableOpacity>
      </View>

      <ThemeToggle />

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Order History
      </Text>

      {loading ? (
        <ActivityIndicator
          size="large"
          color={colors.primary}
          style={{ marginTop: 30 }}
        />
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item._id}
          ListEmptyComponent={
            <Text style={[styles.empty, { color: colors.muted }]}>
              No orders placed yet.
            </Text>
          }
          renderItem={({ item }) => (
            <View
              style={[
                styles.orderCard,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <View style={styles.orderHeader}>
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
                >
                  <Package size={16} color={colors.accent} />
                  <Text style={[styles.orderId, { color: colors.text }]}>
                    Order #{item._id.slice(-6).toUpperCase()}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.badge,
                    {
                      backgroundColor: colors.badgeBg,
                      color: colors.badgeText,
                    },
                  ]}
                >
                  {item.status}
                </Text>
              </View>
              <Text style={[styles.orderMeta, { color: colors.muted }]}>
                {item.items.length} item(s) •{" "}
                {new Date(item.createdAt).toLocaleDateString()}
              </Text>
              <Text style={[styles.orderTotal, { color: colors.primary }]}>
                {formatPrice(item.totalAmount)}
              </Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  avatarText: { fontSize: 20, fontWeight: "800" },
  name: { fontSize: 17, fontWeight: "800" },
  email: { fontSize: 13, marginTop: 2 },
  logoutBtn: { padding: 10, borderRadius: 10 },
  sectionTitle: { fontSize: 18, fontWeight: "800", marginBottom: 12 },
  empty: { textAlign: "center", marginTop: 30 },
  orderCard: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderId: { fontWeight: "800", fontSize: 14 },
  badge: {
    fontSize: 11,
    fontWeight: "700",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  orderMeta: { fontSize: 12, marginTop: 6 },
  orderTotal: { fontSize: 16, fontWeight: "800", marginTop: 8 },
});
