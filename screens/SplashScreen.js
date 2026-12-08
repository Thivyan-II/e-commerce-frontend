import React, { useEffect, useRef } from "react";
import { View, Text, Animated, StyleSheet } from "react-native";
import { ShoppingBag } from "lucide-react-native";
import { useTheme } from "../context/ThemeContext";

export default function SplashScreen() {
  const { colors } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.primary }]}>
      <Animated.View
        style={[
          styles.logoBox,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <View
          style={[styles.iconCircle, { backgroundColor: colors.accent }]}
        >
          <ShoppingBag size={42} color={colors.primaryText} />
        </View>
        <Text style={[styles.brand, { color: colors.primaryText }]}>
          VELOURA
        </Text>
        <Text style={[styles.tagline, { color: colors.muted }]}>
          Curated Essentials, Delivered Fast
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logoBox: { alignItems: "center" },
  iconCircle: {
    width: 84,
    height: 84,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  brand: { fontSize: 30, fontWeight: "900", letterSpacing: 4 },
  tagline: { fontSize: 13, marginTop: 6 },
});
