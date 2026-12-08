import React, { useState } from "react";
import { Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useTheme } from "../context/ThemeContext";

export default function ForgotPasswordScreen({ navigation }) {
  const { colors } = useTheme();
  const [email, setEmail] = useState("");

  const handleReset = () => {
    if (!email.includes("@")) {
      return Toast.show({
        type: "error",
        text1: "Enter a valid email address",
      });
    }
    Toast.show({
      type: "success",
      text1: "Reset link sent",
      text2: "Check your inbox for instructions",
    });
    navigation.goBack();
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
    >
      <Text style={[styles.title, { color: colors.text }]}>
        Reset Password
      </Text>
      <Text style={[styles.subtitle, { color: colors.muted }]}>
        Enter your account email to receive a password reset link.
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
        placeholder="Email address"
        placeholderTextColor={colors.muted}
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TouchableOpacity
        style={[styles.btn, { backgroundColor: colors.primary }]}
        onPress={handleReset}
      >
        <Text style={[styles.btnText, { color: colors.primaryText }]}>
          Send Reset Link
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backLink}
      >
        <Text style={[styles.backText, { color: colors.accent }]}>
          Back to Login
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  title: { fontSize: 26, fontWeight: "800" },
  subtitle: {
    fontSize: 14,
    marginBottom: 24,
    marginTop: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  btn: {
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  btnText: { fontWeight: "700", fontSize: 15 },
  backLink: { marginTop: 20, alignItems: "center" },
  backText: { fontWeight: "600" },
});
