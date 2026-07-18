import { Ionicons } from "@expo/vector-icons"; // Built-in Expo icon framework
import { useRouter } from "expo-router";
import React, { useState } from "react"; // Imported useState to track visibility
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
  const router = useRouter();

  // State to track password visibility
  const [showPassword, setShowPassword] = useState(false);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.keyboardView}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          bounces={false}
          keyboardShouldPersistTaps="handled"
        >
          <SafeAreaView style={styles.container}>
            <View style={styles.box1}></View>
            <View style={styles.box2}></View>

            <View style={styles.logoContainer}>
              <Image
                source={require("../../assets/images/logo.png")}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>

            <View style={styles.header}>
              <Text style={styles.welcomeMess}>Welcome Back</Text>
              <Text style={styles.description}>
                Fill in the forms below to access your storeroom account
              </Text>
            </View>

            <View style={styles.form}>
              <View style={styles.field}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                  placeholder="example@example.com"
                  placeholderTextColor="#a0a0a0"
                  style={styles.input}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Password</Text>
                {/* Wrapped input and eye button in a container to position the icon */}
                <View style={styles.passwordInputContainer}>
                  <TextInput
                    placeholder="***************"
                    placeholderTextColor="#a0a0a0"
                    style={styles.passwordInput}
                    secureTextEntry={!showPassword} // Inverted boolean logic control
                    autoCapitalize="none"
                  />
                  <Pressable
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eyeIconContainer}
                  >
                    <Ionicons
                      name={showPassword ? "eye-off" : "eye"}
                      size={24}
                      color="orangered"
                    />
                  </Pressable>
                </View>
              </View>

              <Pressable
                onPress={() => router.push("/(auth)/forgot-password")}
                style={({ pressed }) => [
                  styles.forgotPasswordContainer,
                  pressed && styles.linkPressed,
                ]}
              >
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
              </Pressable>
            </View>

            <View>
              <Pressable style={styles.button}>
                <Text style={styles.bText}>Login</Text>
              </Pressable>
            </View>
          </SafeAreaView>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
    backgroundColor: "white",
  },
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    minHeight: 720,
  },
  logoContainer: {
    marginBottom: 15,
    zIndex: 1,
  },
  logoImage: {
    width: 120,
    height: 120,
  },
  header: {
    alignItems: "center",
    gap: 5,
    marginBottom: 25,
    zIndex: 1,
  },
  welcomeMess: {
    fontSize: 50,
    fontWeight: "700",
    color: "orangered",
  },
  description: {
    fontSize: 18,
    textAlign: "center",
    color: "#666666",
  },
  form: {
    gap: 20,
    zIndex: 1,
  },
  field: {
    width: 330,
    gap: 10,
  },
  label: {
    fontSize: 18,
    fontWeight: "500",
    color: "orangered",
  },
  input: {
    padding: 15,
    fontSize: 18,
    height: 60,
    borderWidth: 1.5,
    borderColor: "orangered",
    backgroundColor: "#fffdfb",
    color: "black",
    borderRadius: 11,
  },
  // Row wrapper layouts to align input and button horizontally
  passwordInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "orangered",
    backgroundColor: "#fffdfb",
    borderRadius: 11,
    height: 60,
    position: "relative",
  },
  passwordInput: {
    flex: 1,
    padding: 15,
    fontSize: 18,
    color: "black",
    height: "100%",
  },
  eyeIconContainer: {
    paddingHorizontal: 15,
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
  },
  forgotPasswordContainer: {
    alignSelf: "flex-end",
    paddingVertical: 4,
  },
  forgotPasswordText: {
    color: "orangered",
    fontSize: 16,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
  linkPressed: {
    opacity: 0.5,
  },
  button: {
    width: 170,
    height: 55,
    marginTop: 30,
    backgroundColor: "orangered",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 9,
    zIndex: 1,
    shadowColor: "orangered",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  bText: {
    fontSize: 25,
    color: "white",
    fontWeight: "700",
  },
  box1: {
    width: 200,
    height: 200,
    borderRadius: 500,
    position: "absolute",
    top: -40,
    left: -40,
    backgroundColor: "rgba(255, 69, 0, 0.07)",
  },
  box2: {
    width: 200,
    height: 200,
    borderRadius: 500,
    position: "absolute",
    bottom: -40,
    right: -30,
    backgroundColor: "rgba(255, 69, 0, 0.07)",
  },
});
