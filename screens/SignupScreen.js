import React, { useState, useContext } from "react";
import {
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { AuthContext } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function SignupScreen({ navigation }) {
  const { register } = useContext(AuthContext);
  const { colors } = useTheme();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name.trim() || !email.trim() || password.length < 6) {
      return Toast.show({
        type: "error",
        text1: "Enter name, valid email & 6+ char password",
      });
    }
    try {
      setLoading(true);
      await register(name.trim(), email.trim(), password);
    } catch (err) {
      Toast.show({
        type: "error",
        text1: err.response?.data?.message || "Registration failed",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
    >
      <Text style={[styles.title, { color: colors.text }]}>
        Create Account
      </Text>
      <Text style={[styles.subtitle, { color: colors.muted }]}>
        Join Veloura for exclusive deals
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
        value={name}
        onChangeText={setName}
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
        placeholder="Email address"
        placeholderTextColor={colors.muted}
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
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
        placeholder="Password (min 6 chars)"
        placeholderTextColor={colors.muted}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={[styles.btn, { backgroundColor: colors.primary }]}
        onPress={handleSignup}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color={colors.primaryText} />
        ) : (
          <Text style={[styles.btnText, { color: colors.primaryText }]}>
            Create Account
          </Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.footerLink}
      >
        <Text style={[styles.footerText, { color: colors.muted }]}>
          Already have an account?{" "}
          <Text style={[styles.linkBold, { color: colors.primary }]}>
            Sign In
          </Text>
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
  title: { fontSize: 28, fontWeight: "800" },
  subtitle: {
    fontSize: 15,
    marginBottom: 28,
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    marginBottom: 14,
  },
  btn: {
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 6,
  },
  btnText: { fontSize: 16, fontWeight: "700" },
  footerLink: { marginTop: 24, alignItems: "center" },
  footerText: { fontSize: 14 },
  linkBold: { fontWeight: "700" },
});
