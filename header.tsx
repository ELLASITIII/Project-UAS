import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTheme } from "../app/context/ThemeContext";

type Props = {
  onToggleSidebar: () => void;
};

// Konstanta Warna Sesuai Dashboard Baru (Light Grey & Soft Gold)
const COLORS = {
  TEXT_MAIN: "#2D3436",    // Abu-abu gelap
  SOFT_GOLD: "#C5A059",    // Emas elegan
  BG_LIGHT: "#FFFFFF",     // Putih bersih
  BORDER: "#DFE6ED"        // Abu-abu muda untuk border
};

export default function Header({ onToggleSidebar }: Props) {
  const { theme } = useTheme();

  // Logika warna adaptif tetap dipertahankan
  const isDark = theme === "dark";
  const bg = isDark ? "#1A1A1A" : COLORS.BG_LIGHT;
  const textColor = isDark ? "#FFFFFF" : COLORS.TEXT_MAIN;

  const logout = async () => {
    await AsyncStorage.removeItem("isLogin");
    window.location.href = "/login";
  };

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      {/* KIRI: Menu & Branding */}
      <View style={styles.left}>
        <TouchableOpacity 
          onPress={onToggleSidebar} 
          style={styles.menuIconButton}
          activeOpacity={0.7}
        >
          {/* Icon menu diganti menjadi lebih tipis dan elegan */}
          <Ionicons name="filter-outline" size={24} color={COLORS.SOFT_GOLD} />
        </TouchableOpacity>
        
        <View style={styles.brandContainer}>
          <Text style={[styles.brandMain, { color: textColor }]}>SIAKAD</Text>
          <View style={styles.goldDot} />
          <Text style={styles.brandSub}>UNIVERSITY</Text>
        </View>
      </View>

      {/* KANAN: Logout Minimalis */}
      <TouchableOpacity style={styles.exitButton} onPress={logout} activeOpacity={0.8}>
        <View style={styles.exitIconWrapper}>
           <Ionicons name="power" size={18} color={COLORS.SOFT_GOLD} />
        </View>
        <Text style={[styles.exitText, { color: textColor }]}>EXIT</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 75,
    paddingHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER, // Menggunakan border tipis agar terlihat modern
    zIndex: 100,
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  menuIconButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.BORDER,
  },

  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 5,
  },

  brandMain: {
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: -0.5,
  },

  goldDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.SOFT_GOLD,
    marginHorizontal: 8,
  },

  brandSub: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.SOFT_GOLD,
    letterSpacing: 1.5,
  },

  exitButton: {
    flexDirection: "row-reverse", // Icon di depan, teks di belakang
    alignItems: "center",
    gap: 10,
  },

  exitIconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#F8F9FA",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.BORDER,
  },

  exitText: {
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 1.2,
  },
});