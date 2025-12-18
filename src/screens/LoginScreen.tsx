import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
 
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../hooks/useAuth";





export default function LoginScreen() {
  const { login, register } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleLogin() {
    try {
      setError(null);
      setSubmitting(true);
      await login(email.trim(), password);
    } catch (e) {
      setError("Login failed. Check email/password.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSignUp() {
    try {
      setError(null);
      setSubmitting(true);
      await register(email.trim(), password);
      // user will be logged in automatically after sign up
    } catch (e) {
      setError("Sign up failed. Maybe email is already used?");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Login</Text>

        {error && <Text style={styles.errorText}>{error}</Text>}

        <Text style={styles.label}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
        />

        <View style={styles.buttonRow}>
          <Button
            title={submitting ? "Working..." : "Login"}
            onPress={handleLogin}
            disabled={submitting}
          />
        </View>

        <View style={styles.buttonRow}>
          <Button
            title="Sign up"
            onPress={handleSignUp}
            disabled={submitting}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "white",
  },
  container: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
    marginBottom: 16,
  },
  label: {
    color: "black",
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    padding: 8,
    marginTop: 4,
    backgroundColor: "white",
    color: "black",
  },
  errorText: {
    color: "red",
    marginBottom: 8,
  },
  buttonRow: {
    marginTop: 16,
  },
});