import React from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import { Moon } from "lucide-react-native";
import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { isDark, toggleTheme, colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <View style={styles.labelRow}>
        <Moon size={18} color={colors.accent} />
        <Text style={[styles.label, { color: colors.text }]}>Dark Mode</Text>
      </View>
      <Switch
        value={isDark}
        onValueChange={toggleTheme}
        trackColor={{ false: colors.border, true: colors.accent }}
        thumbColor={colors.card}
        accessibilityLabel="Dark mode"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 22,
  },
  labelRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  label: { fontSize: 15, fontWeight: "700" },
});
