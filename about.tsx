import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

// Branding Masoem University - Modern Minimalist
const NAVY = "#1E293B"; 
const GOLD = "#EAB308"; 
const SLATE = "#64748B";
const OFF_WHITE = "#F8FAFC";

export default function About() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* BACKGROUND DECOR */}
      <View style={styles.topLight} />

      <View style={styles.content}>
        {/* LOGO SECTION */}
        <View style={styles.heroSection}>
          <View style={styles.iconBox}>
            <Ionicons name="flash" size={40} color={NAVY} />
          </View>
          <Text style={styles.appVersion}>BETA VERSION 1.0.4</Text>
        </View>

        {/* INFORMATION CARD */}
        <View style={styles.mainCard}>
          <Text style={styles.cardTitle}>SIAKAD Mobile</Text>
          <Text style={styles.cardSubtitle}>Masoem University Digital Ecosystem</Text>
          
          <Text style={styles.bodyText}>
            Menghubungkan mahasiswa dengan data akademik melalui pengalaman antarmuka yang intuitif dan responsif.
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
                <Text style={styles.statNumber}>100%</Text>
                <Text style={styles.statLabel}>Cloud</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
                <Text style={styles.statNumber}>Fast</Text>
                <Text style={styles.statLabel}>Response</Text>
            </View>
          </View>
        </View>

        {/* DEVELOPER BOX */}
        <View style={styles.devCard}>
          <View style={styles.devIcon}>
            <Ionicons name="terminal" size={20} color={NAVY} />
          </View>
          <View>
            <Text style={styles.devBy}>CRAFTED BY</Text>
            <Text style={styles.devTeam}>IT Creative Team 2024</Text>
          </View>
        </View>

        {/* ACTION BUTTON */}
        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={() => router.replace("/dashboard")}
        >
          <Text style={styles.actionButtonText}>Back to Home</Text>
          <Ionicons name="arrow-forward" size={18} color="#FFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  
  topLight: {
    position: 'absolute',
    top: -100,
    alignSelf: 'center',
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: '#F1F5F9',
    opacity: 0.8,
  },

  content: { flex: 1, paddingHorizontal: 35, justifyContent: 'center' },

  heroSection: { alignItems: 'center', marginBottom: 30 },
  iconBox: {
    width: 85,
    height: 85,
    borderRadius: 25,
    backgroundColor: GOLD, // Mengganti LinearGradient dengan warna solid
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: GOLD,
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  appVersion: { fontSize: 10, fontWeight: '700', color: '#94A3B8', marginTop: 20, letterSpacing: 1.5 },

  mainCard: {
    backgroundColor: '#FFF',
    borderRadius: 32,
    padding: 25,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 20,
  },
  cardTitle: { fontSize: 28, fontWeight: '800', color: NAVY, textAlign: 'center' },
  cardSubtitle: { fontSize: 13, color: GOLD, fontWeight: '600', textAlign: 'center', marginTop: 5 },
  bodyText: { fontSize: 14, color: SLATE, textAlign: 'center', marginTop: 20, lineHeight: 22 },

  statsRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    marginTop: 25, 
    paddingTop: 20, 
    borderTopWidth: 1, 
    borderTopColor: '#F8FAFC' 
  },
  statItem: { alignItems: 'center' },
  statNumber: { fontSize: 18, fontWeight: '800', color: NAVY },
  statLabel: { fontSize: 10, color: '#94A3B8', fontWeight: '700', textTransform: 'uppercase' },
  statDivider: { width: 1, height: 30, backgroundColor: '#E2E8F0' },

  devCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: OFF_WHITE,
    padding: 15,
    borderRadius: 20,
    marginTop: 30,
    gap: 15
  },
  devIcon: { backgroundColor: '#FFF', padding: 10, borderRadius: 12 },
  devBy: { fontSize: 9, fontWeight: '800', color: '#94A3B8', letterSpacing: 1 },
  devTeam: { fontSize: 14, fontWeight: '700', color: NAVY },

  actionButton: { 
    backgroundColor: NAVY, 
    flexDirection: 'row',
    height: 60, 
    borderRadius: 20, 
    marginTop: 40,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  actionButtonText: { color: '#FFF', fontWeight: '700', fontSize: 16 },
});