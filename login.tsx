import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, StatusBar, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const COLORS = {
  PREMIUM_NAVY: "#001529",
  ACADEMIC_GOLD: "#C5A059",
  PURE_WHITE: "#FFFFFF",
  ERROR_RED: "#FF4D4F",
  SUBTLE_SLATE: "#94A3B8",
  INPUT_BG: "#F8FAFC"
};

export default function Login() {
  const router = useRouter();
  const [nim, setNim] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const checkLogin = async () => {
      const isLogin = await AsyncStorage.getItem("isLogin");
      if (isLogin === "true") router.replace("/dashboard");
    };
    checkLogin();
  }, [router]);

  const handleLogin = async () => {
    const cleanNim = nim.trim();
    setErrorMsg("");
    if (!cleanNim || !password) {
      setErrorMsg("Authentication credentials required.");
      return;
    }
    const emailMahasiswa = cleanNim.includes("@") ? cleanNim : `${cleanNim}@siakad.com`;
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, emailMahasiswa, password);
      await AsyncStorage.setItem("isLogin", "true");
      await AsyncStorage.setItem("userNim", cleanNim);
      setTimeout(() => {
        password === cleanNim ? router.replace("/update-password") : router.replace("/dashboard");
      }, 100);
    } catch (error: any) {
      let errorMessage = "Invalid NIM or unauthorized password.";
      setErrorMsg(errorMessage);
      Alert.alert("Access Denied", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* DECORATIVE BACKGROUND ELEMENTS */}
      <View style={styles.bgGlow} />

      <View style={styles.contentWrapper}>
        {/* BRANDING SECTION */}
        <View style={styles.header}>
          <View style={styles.logoFrame}>
            <Ionicons name="shield-checkmark" size={32} color={COLORS.ACADEMIC_GOLD} />
          </View>
          <Text style={styles.brandTitle}>SIAKAD<Text style={{color: COLORS.ACADEMIC_GOLD}}>CORE</Text></Text>
          <Text style={styles.brandTagline}>MASOEM UNIVERSITY SECURE GATEWAY</Text>
        </View>

        {/* LOGIN FORM CARD */}
        <View style={styles.authCard}>
          <Text style={styles.authTitle}>Sign In</Text>
          <Text style={styles.authDesc}>Please enter your academic credentials to proceed.</Text>

          {errorMsg ? (
            <View style={styles.errorBox}>
              <Ionicons name="alert-circle" size={14} color={COLORS.ERROR_RED} />
              <Text style={styles.errorText}>{errorMsg}</Text>
            </View>
          ) : null}

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>STUDENT ID (NIM)</Text>
            <View style={[styles.field, errorMsg && !nim && styles.fieldError]}>
              <Ionicons name="person-outline" size={18} color={COLORS.PREMIUM_NAVY} style={styles.fieldIcon} />
              <TextInput
                placeholder="Ex: 202401001"
                placeholderTextColor={COLORS.SUBTLE_SLATE}
                style={styles.textInput}
                value={nim}
                onChangeText={(val) => { setNim(val); setErrorMsg(""); }}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>ACCESS KEY</Text>
            <View style={[styles.field, errorMsg && !password && styles.fieldError]}>
              <Ionicons name="key-outline" size={18} color={COLORS.PREMIUM_NAVY} style={styles.fieldIcon} />
              <TextInput
                placeholder="••••••••"
                placeholderTextColor={COLORS.SUBTLE_SLATE}
                secureTextEntry={!showPassword}
                style={styles.textInput}
                value={password}
                onChangeText={(val) => { setPassword(val); setErrorMsg(""); }}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={20} color={COLORS.SUBTLE_SLATE} />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity 
            style={[styles.loginBtn, loading && { opacity: 0.9 }]} 
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.PREMIUM_NAVY} />
            ) : (
              <Text style={styles.loginBtnText}>AUTHENTICATE ACCESS</Text>
            )}
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.helpBtn}>
            <Text style={styles.helpText}>Technical issue? Contact IT Support</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.versionInfo}>SYSTEM SECURED BY MU-TECH • v2026.1</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.PREMIUM_NAVY },
  bgGlow: { position: 'absolute', top: -100, alignSelf: 'center', width: width * 1.5, height: width * 1.5, borderRadius: width, backgroundColor: 'rgba(197, 160, 89, 0.05)' },
  
  contentWrapper: { flex: 1, justifyContent: 'center', paddingHorizontal: 30 },
  
  header: { alignItems: 'center', marginBottom: 40 },
  logoFrame: { width: 64, height: 64, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.03)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', marginBottom: 20 },
  brandTitle: { fontSize: 28, fontWeight: '900', color: COLORS.PURE_WHITE, letterSpacing: 3 },
  brandTagline: { fontSize: 9, color: COLORS.ACADEMIC_GOLD, fontWeight: '800', marginTop: 8, letterSpacing: 1 },

  authCard: { backgroundColor: COLORS.PURE_WHITE, borderRadius: 24, padding: 32, shadowColor: "#000", shadowOpacity: 0.5, shadowRadius: 20, elevation: 20 },
  authTitle: { fontSize: 22, fontWeight: '800', color: COLORS.PREMIUM_NAVY },
  authDesc: { fontSize: 12, color: COLORS.SUBTLE_SLATE, marginTop: 4, marginBottom: 25 },

  errorBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF1F0', padding: 12, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: '#FFA39E', gap: 8 },
  errorText: { color: COLORS.ERROR_RED, fontSize: 11, fontWeight: '700' },

  inputGroup: { marginBottom: 18 },
  inputLabel: { fontSize: 9, fontWeight: '900', color: COLORS.PREMIUM_NAVY, marginBottom: 8, letterSpacing: 0.5 },
  field: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.INPUT_BG, borderRadius: 12, paddingHorizontal: 16, borderWidth: 1, borderColor: '#E2E8F0' },
  fieldError: { borderColor: COLORS.ERROR_RED },
  fieldIcon: { marginRight: 12 },
  textInput: { flex: 1, paddingVertical: 14, color: COLORS.PREMIUM_NAVY, fontSize: 15, fontWeight: '700' },

  loginBtn: { backgroundColor: COLORS.ACADEMIC_GOLD, paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  loginBtnText: { color: COLORS.PREMIUM_NAVY, fontWeight: '900', fontSize: 13, letterSpacing: 1 },
  
  helpBtn: { marginTop: 20, alignItems: 'center' },
  helpText: { color: COLORS.SUBTLE_SLATE, fontSize: 11, fontWeight: '600' },
  
  versionInfo: { textAlign: 'center', color: 'rgba(255,255,255,0.2)', fontSize: 9, fontWeight: '800', marginTop: 40, letterSpacing: 1 }
});