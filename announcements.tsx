import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, StyleSheet, Platform, SafeAreaView, StatusBar, Dimensions } from "react-native";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "expo-router";
import { ref, onValue, onChildAdded } from "firebase/database"; 
import { db } from "../firebase"; 
import * as Notifications from "expo-notifications"; 
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

// ACADEMIC MINIMALIST PALETTE
const COLORS = {
  NAVY: "#002347",
  GOLD: "#C5A059",
  PAPER: "#FFFFFF",
  WHITE: "#FFFFFF",
  BG: "#F4F7F9",
  TEXT_MAIN: "#1E293B",
  TEXT_MUTED: "#64748B",
  BORDER: "#E2E8F0"
};

export default function Announcements() {
  const router = useRouter();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const triggerNotification = useCallback(async (title: string, body: string) => {
    if (Platform.OS === "web") {
      alert(`📢 Info Baru:\n${title}`);
      return;
    }
    await Notifications.scheduleNotificationAsync({
      content: { title: `🎓 Masoem Info: ${title}`, body: body, sound: true },
      trigger: null,
    });
  }, []);

  useEffect(() => {
    if (Platform.OS !== "web") Notifications.requestPermissionsAsync();
    const annRef = ref(db, "announcements");

    const unsubscribe = onValue(annRef, (snapshot) => {
      const val = snapshot.val();
      if (val) {
        const arr = Object.keys(val).map(key => ({ id: key, ...val[key] })).reverse(); 
        setData(arr);
      }
      setLoading(false);
    });

    let isInitialLoaded = false;
    onValue(annRef, () => { isInitialLoaded = true; }, { onlyOnce: true });
    const unsubscribeChild = onChildAdded(annRef, (snapshot) => {
      if (isInitialLoaded) {
        const newAnn = snapshot.val();
        if (newAnn) triggerNotification(newAnn.title, newAnn.body);
      }
    });

    return () => { unsubscribe(); unsubscribeChild(); };
  }, [triggerNotification]);

  if (loading) return (
    <View style={styles.center}><ActivityIndicator color={COLORS.NAVY} /></View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* 1. SIMPLE ACADEMIC HEADER */}
      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <Ionicons name="chevron-back" size={24} color={COLORS.NAVY} />
        </TouchableOpacity>
        <View style={styles.navTitleBox}>
            <Text style={styles.navTitle}>NEWS & UPDATES</Text>
            <Text style={styles.navStatus}>{data.length} Information available</Text>
        </View>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="notifications-outline" size={22} color={COLORS.NAVY} />
        </TouchableOpacity>
      </View>

      {/* 2. BULLETIN LIST */}
      <FlatList
        data={data}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.newsItem}>
            <View style={styles.dateColumn}>
              <Text style={styles.dateDay}>{item.date?.split(' ')[0] || 'NEW'}</Text>
              <Text style={styles.dateMonth}>{item.date?.split(' ')[1] || 'INFO'}</Text>
            </View>
            
            <View style={styles.contentColumn}>
              <View style={styles.tagRow}>
                <Text style={styles.categoryLabel}>ACADEMIC NEWS</Text>
                <View style={styles.dot} />
                <Text style={styles.timeLabel}>Just Now</Text>
              </View>
              
              <Text style={styles.newsTitle}>{item.title}</Text>
              <Text style={styles.newsBody} numberOfLines={2}>{item.body}</Text>
              
              <TouchableOpacity style={styles.detailLink}>
                <Text style={styles.detailLinkText}>View Detail</Text>
                <Ionicons name="arrow-forward" size={12} color={COLORS.GOLD} />
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}><Text>No announcements available.</Text></View>
        }
      />

      {/* 3. HOME INDICATOR */}
      <View style={styles.bottomBar}>
        <TouchableOpacity 
          style={styles.homeBtn} 
          onPress={() => router.replace("/dashboard")}
        >
          <Ionicons name="grid-outline" size={18} color={COLORS.WHITE} />
          <Text style={styles.homeBtnText}>BACK TO CAMPUS</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.PAPER },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  
  // Header
  navBar: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER
  },
  iconBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  navTitleBox: { flex: 1, alignItems: 'center' },
  navTitle: { fontSize: 12, fontWeight: '900', color: COLORS.NAVY, letterSpacing: 1 },
  navStatus: { fontSize: 10, color: COLORS.GOLD, fontWeight: '700', marginTop: 2 },

  // List Item
  list: { padding: 20 },
  newsItem: { 
    flexDirection: 'row', 
    marginBottom: 30,
    gap: 15
  },
  dateColumn: { 
    width: 50, 
    alignItems: 'center', 
    paddingTop: 5 
  },
  dateDay: { fontSize: 18, fontWeight: '900', color: COLORS.NAVY },
  dateMonth: { fontSize: 10, fontWeight: '700', color: COLORS.GOLD, textTransform: 'uppercase' },
  
  contentColumn: { 
    flex: 1, 
    backgroundColor: COLORS.BG, 
    padding: 15, 
    borderRadius: 15,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.NAVY
  },
  tagRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 6 },
  categoryLabel: { fontSize: 9, fontWeight: '800', color: COLORS.NAVY, letterSpacing: 0.5 },
  dot: { width: 3, height: 3, borderRadius: 2, backgroundColor: COLORS.BORDER },
  timeLabel: { fontSize: 9, color: COLORS.TEXT_MUTED, fontWeight: '600' },
  
  newsTitle: { fontSize: 15, fontWeight: '800', color: COLORS.TEXT_MAIN, lineHeight: 20, marginBottom: 6 },
  newsBody: { fontSize: 12, color: COLORS.TEXT_MUTED, lineHeight: 18, marginBottom: 12 },
  
  detailLink: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  detailLinkText: { fontSize: 11, fontWeight: '900', color: COLORS.GOLD },

  // Bottom Navigation
  bottomBar: { 
    padding: 20, 
    borderTopWidth: 1, 
    borderTopColor: COLORS.BORDER,
    backgroundColor: COLORS.PAPER
  },
  homeBtn: { 
    backgroundColor: COLORS.NAVY, 
    flexDirection: 'row', 
    height: 55, 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center',
    gap: 10
  },
  homeBtnText: { color: COLORS.WHITE, fontWeight: '900', fontSize: 12, letterSpacing: 1 },

  empty: { alignItems: 'center', marginTop: 100 }
});