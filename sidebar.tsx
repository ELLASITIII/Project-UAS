import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, usePathname } from "expo-router";
import { useTheme } from "../app/context/ThemeContext";

// Konstanta Warna Sesuai Dashboard Baru
const COLORS = {
  SOFT_GOLD: "#C5A059",    // Emas Champagne
  TEXT_MAIN: "#2D3436",    // Abu-abu gelap
  TEXT_SUB: "#94A3B8",     // Abu-abu muda
  BG_LIGHT: "#FFFFFF",
  BG_DARK: "#1A1A1A",
  BORDER: "#DFE6ED",
  ACCENT_GREY: "#F8F9FA"   // Abu-abu sangat muda untuk hover/active
};

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";
  const sidebarBg = isDark ? COLORS.BG_DARK : COLORS.BG_LIGHT;
  const textColor = isDark ? "#E2E8F0" : COLORS.TEXT_MAIN;
  const activeBg = isDark ? "rgba(197, 160, 89, 0.15)" : COLORS.ACCENT_GREY;
  const activeContent = COLORS.SOFT_GOLD; 
  const borderColor = isDark ? "#333" : COLORS.BORDER;

  const menu = [
    { label: "Dashboard", icon: "grid", path: "/dashboard" },
    { label: "Profil", icon: "person", path: "/profile" },
    { label: "Biodata", icon: "document-text", path: "/form" },
    { label: "Tugas", icon: "checkbox", path: "/tugas" },
    { label: "KHS", icon: "school", path: "/khs" },
    { label: "Announcements", icon: "megaphone", path: "/announcements" },
    { label: "About", icon: "information-circle", path: "/about" },
  ];

  return (
    <View style={[styles.sidebar, { backgroundColor: sidebarBg, borderRightColor: borderColor }]}>
      <View style={styles.header}>
        <Text style={styles.headerLabel}>MAIN CONSOLE</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.menuContainer}>
        {menu.map((item) => {
          const active = pathname === item.path;

          return (
            <TouchableOpacity
              key={item.path}
              style={[
                styles.menuItem,
                active && { backgroundColor: activeBg },
              ]}
              onPress={() => router.push(item.path as any)}
            >
              {/* Indikator Aktif: Berbentuk Kapsul Kecil */}
              {active && <View style={styles.goldPill} />}
              
              <Ionicons
                name={active ? (item.icon as any) : (`${item.icon}-outline` as any)}
                size={20}
                color={active ? activeContent : textColor}
              />
              <Text
                style={[
                  styles.menuText,
                  { 
                    color: active ? activeContent : textColor, 
                    fontWeight: active ? "800" : "500" 
                  },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Footer: Theme Toggle & University Branding */}
      <View style={[styles.footer, { borderTopColor: borderColor }]}>
        <TouchableOpacity style={[styles.themeBox, {backgroundColor: isDark ? '#333' : '#F2F4F7'}]} onPress={toggleTheme}>
           <Ionicons 
              name={isDark ? "sunny-sharp" : "moon-sharp"} 
              size={18} 
              color={isDark ? COLORS.SOFT_GOLD : COLORS.TEXT_MAIN} 
            />
          <Text style={[styles.themeText, { color: textColor }]}>
            {isDark ? "LIGHT" : "DARK"} MODE
          </Text>
        </TouchableOpacity>
        
        <View style={styles.branding}>
            <View style={styles.goldLine} />
            <Text style={styles.versionText}>MASOEM v2.0</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: 250,
    height: "100%",
    borderRightWidth: 1,
  },
  header: {
    paddingVertical: 30,
    paddingHorizontal: 25,
  },
  headerLabel: {
    fontSize: 10,
    fontWeight: "900",
    color: COLORS.SOFT_GOLD,
    letterSpacing: 2,
  },
  menuContainer: {
    paddingHorizontal: 15,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    paddingVertical: 14,
    paddingHorizontal: 15,
    borderRadius: 15,
    marginBottom: 4,
    position: 'relative',
  },
  goldPill: {
    position: 'absolute',
    left: -5,
    width: 4,
    height: 20,
    backgroundColor: COLORS.SOFT_GOLD,
    borderRadius: 2,
  },
  menuText: {
    fontSize: 14,
    letterSpacing: 0.3,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
  },
  themeBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: 'center',
    padding: 12,
    borderRadius: 14,
    gap: 12,
  },
  themeText: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },
  branding: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  goldLine: {
    width: 20,
    height: 1,
    backgroundColor: COLORS.SOFT_GOLD,
  },
  versionText: {
    fontSize: 9,
    fontWeight: "700",
    color: COLORS.TEXT_SUB,
    letterSpacing: 1,
  },
});