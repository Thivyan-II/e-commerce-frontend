import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import Toast from "react-native-toast-message";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { formatPrice } from "../utils/theme";

export default function CheckoutScreen({ navigation }) {
  const { user } = useContext(AuthContext);
  const { cart, clearLocalCart } = useContext(CartContext);
  const { colors } = useTheme();
  const [fullName, setFullName] = useState(user?.name || "");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [submitting, setSubmitting] = useState(false);

  const shippingFee = cart.totalAmount > 100 ? 0 : 9.99;
  const grandTotal = cart.totalAmount + shippingFee;

  const handlePlaceOrder = async () => {
    if (!fullName || !phone || !street || !city || !postalCode) {
      return Toast.show({
        type: "error",
        text1: "Please fill in all shipping fields",
      });
    }
    try {
      setSubmitting(true);
      await api.post("/order", {
        shippingAddress: { fullName, phone, street, city, postalCode },
        paymentMethod,
      });
      clearLocalCart();
      Toast.show({
        type: "success",
        text1: "Order Confirmed!",
        text2: "View details in your Profile",
      });
      navigation.popToTop();
      navigation.navigate("ProfileTab");
    } catch (err) {
      Toast.show({
        type: "error",
        text1: err.response?.data?.message || "Order failed",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={{ padding: 18 }}
    >
      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Shipping Details
      </Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.inputBg,
            borderColor: colors.border,
            color: colors.text,
          },
        ]}
        placeholder="Full Name"
        placeholderTextColor={colors.muted}
        value={fullName}
        onChangeText={setFullName}
      />
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.inputBg,
            borderColor: colors.border,
            color: colors.text,
          },
        ]}
        placeholder="Phone Number"
        placeholderTextColor={colors.muted}
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.inputBg,
            borderColor: colors.border,
            color: colors.text,
          },
        ]}
        placeholder="Street Address"
        placeholderTextColor={colors.muted}
        value={street}
        onChangeText={setStreet}
      />
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.inputBg,
            borderColor: colors.border,
            color: colors.text,
          },
        ]}
        placeholder="City"
        placeholderTextColor={colors.muted}
        value={city}
        onChangeText={setCity}
      />
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: colors.inputBg,
            borderColor: colors.border,
            color: colors.text,
          },
        ]}
        placeholder="Postal / ZIP Code"
        placeholderTextColor={colors.muted}
        value={postalCode}
        onChangeText={setPostalCode}
      />

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Payment Method
      </Text>
      <View style={styles.payRow}>
        {["Cash on Delivery", "Card / UPI"].map((method) => (
          <TouchableOpacity
            key={method}
            style={[
              styles.payChip,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
              paymentMethod === method && {
                backgroundColor: colors.primary,
                borderColor: colors.primary,
              },
            ]}
            onPress={() => setPaymentMethod(method)}
          >
            <Text
              style={[
                styles.payText,
                {
                  color:
                    paymentMethod === method
                      ? colors.primaryText
                      : colors.text,
                },
              ]}
            >
              {method}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View
        style={[
          styles.summaryCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <View style={styles.sumRow}>
          <Text style={[styles.sumLabel, { color: colors.muted }]}>
            Items ({cart.items.length})
          </Text>
          <Text style={[styles.sumVal, { color: colors.text }]}>
            {formatPrice(cart.totalAmount)}
          </Text>
        </View>
        <View style={styles.sumRow}>
          <Text style={[styles.sumLabel, { color: colors.muted }]}>
            Shipping
          </Text>
          <Text style={[styles.sumVal, { color: colors.text }]}>
            {shippingFee === 0 ? "FREE" : formatPrice(shippingFee)}
          </Text>
        </View>
        <View
          style={[
            styles.sumRow,
            { borderTopWidth: 1, borderColor: colors.border, paddingTop: 10 },
          ]}
        >
          <Text style={[styles.grandLabel, { color: colors.text }]}>
            Total Payable
          </Text>
          <Text style={[styles.grandVal, { color: colors.accent }]}>
            {formatPrice(grandTotal)}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.orderBtn, { backgroundColor: colors.primary }]}
        onPress={handlePlaceOrder}
        disabled={submitting}
      >
        {submitting ? (
          <ActivityIndicator color={colors.primaryText} />
        ) : (
          <Text style={[styles.orderBtnText, { color: colors.primaryText }]}>
            Place Order • {formatPrice(grandTotal)}
          </Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 12,
    marginTop: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 13,
    marginBottom: 12,
  },
  payRow: { flexDirection: "row", gap: 10, marginBottom: 20 },
  payChip: {
    flex: 1,
    padding: 13,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
  },
  payText: { fontWeight: "700", fontSize: 13 },
  summaryCard: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 20,
  },
  sumRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  sumLabel: { fontSize: 14 },
  sumVal: { fontWeight: "700" },
  grandLabel: { fontSize: 16, fontWeight: "800" },
  grandVal: { fontSize: 18, fontWeight: "800" },
  orderBtn: {
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 30,
  },
  orderBtnText: { fontWeight: "700", fontSize: 16 },
});
