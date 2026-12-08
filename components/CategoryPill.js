import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function CategoryPill({ label, active, onPress }) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.pill,
        { backgroundColor: colors.card, borderColor: colors.border },
        active && { backgroundColor: colors.primary, borderColor: colors.primary },
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.text,
          { color: active ? colors.primaryText : colors.text },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  text: { fontSize: 13, fontWeight: "600" },
});
