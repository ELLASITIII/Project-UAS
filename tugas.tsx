import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

// PALETTE: Modern Corporate
const COLORS = {
  NAVY: "#1E272E",
  GOLD: "#C5A059",
  WHITE: "#FFFFFF",
  BG: "#F2F4F7",
  SLATE: "#94A3B8",
  DANGER: "#FF5E57",
  SUCCESS: "#05C46B"
};

type Tugas = {
  id: string;
  judul: string;
  deadline: string;
  kategori: string;
};

export default function TugasScreen() {
  const router = useRouter();
  const [tugas, setTugas] = useState<Tugas[]>([]);
  const [judul, setJudul] = useState("");
  const [deadline, setDeadline] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [editJudul, setEditJudul] = useState("");
  const [addModalVisible, setAddModalVisible] = useState(false);

  useEffect(() => { loadTugas(); }, []);

  const loadTugas = async () => {
    const data = await AsyncStorage.getItem("tugas");
    if (data) setTugas(JSON.parse(data));
  };

  const saveTugas = async (data: Tugas[]) => {
    setTugas(data);
    await AsyncStorage.setItem("tugas", JSON.stringify(data));
  };

  const tambahTugas = () => {
    if (!judul.trim()) return;
    const dataBaru = [
      { id: Date.now().toString(), judul, deadline: deadline || "No Deadline", kategori: "Academic" },
      ...tugas,
    ];
    saveTugas(dataBaru);
    setJudul("");
    setDeadline("");
    setAddModalVisible(false);
  };

  const hapusTugas = (id: string) => {
    const dataBaru = tugas.filter((item) => item.id !== id);
    saveTugas(dataBaru);
  };

  const simpanEdit = () => {
    const dataBaru = tugas.map((item) =>
      item.id === editId ? { ...item, judul: editJudul } : item
    );
    saveTugas(dataBaru);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* 1. MINIMALIST TOP NAV */}
      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconCircle}>
          <Ionicons name="arrow-back" size={22} color={COLORS.NAVY} />
        </TouchableOpacity>
        <Text style={styles.navTitle}>TASK TRACKER</Text>
        <TouchableOpacity style={styles.iconCircle}>
          <Ionicons name="filter-outline" size={22} color={COLORS.NAVY} />
        </TouchableOpacity>
      </View>

      {/* 2. STATS OVERVIEW CARD */}
      <View style={styles.headerCard}>
        <View>
          <Text style={styles.welcomeText}>Your Productivity</Text>
          <Text style={styles.taskCount}>{tugas.length} Active Tasks</Text>
        </View>
        <View style={styles.progressCircle}>
           <Ionicons name="bookmarks" size={24} color={COLORS.GOLD} />
        </View>
      </View>

      {/* 3. LIST OF TASKS */}
      <FlatList
        data={tugas}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="cafe-outline" size={80} color={COLORS.SLATE} opacity={0.3} />
            <Text style={styles.emptyText}>All caught up! Time for a break.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.taskCard}>
            <View style={styles.categoryTag}>
              <View style={styles.dot} />
              <Text style={styles.categoryText}>{item.kategori}</Text>
            </View>
            <View style={styles.cardMain}>
              <View style={{ flex: 1 }}>
                <Text style={styles.taskTitle}>{item.judul}</Text>
                <View style={styles.deadlineRow}>
                  <Ionicons name="time-outline" size={14} color={COLORS.GOLD} />
                  <Text style={styles.deadlineText}>{item.deadline}</Text>
                </View>
              </View>
              <View style={styles.actionRow}>
                <TouchableOpacity onPress={() => { setEditId(item.id); setEditJudul(item.judul); setModalVisible(true); }}>
                  <View style={styles.smallIconBtn}><Ionicons name="create-outline" size={18} color={COLORS.NAVY} /></View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => hapusTugas(item.id)}>
                  <View style={[styles.smallIconBtn, {backgroundColor: '#FFF1F1'}]}><Ionicons name="trash-outline" size={18} color={COLORS.DANGER} /></View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      {/* 4. FLOATING ACTION BUTTON */}
      <TouchableOpacity style={styles.fab} onPress={() => setAddModalVisible(true)}>
        <Ionicons name="add" size={32} color={COLORS.WHITE} />
      </TouchableOpacity>

      {/* MODAL ADD TASK */}
      <Modal visible={addModalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.bottomSheet}>
            <View style={styles.sheetHandle} />
            <Text style={styles.modalTitle}>Create New Task</Text>
            <TextInput
              placeholder="What needs to be done?"
              style={styles.inputField}
              value={judul}
              onChangeText={setJudul}
              placeholderTextColor={COLORS.SLATE}
            />
            <TextInput
              placeholder="Deadline (e.g. 24 Oct)"
              style={styles.inputField}
              value={deadline}
              onChangeText={setDeadline}
              placeholderTextColor={COLORS.SLATE}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.btnCancel} onPress={() => setAddModalVisible(false)}>
                <Text style={styles.btnCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btnConfirm} onPress={tambahTugas}>
                <Text style={styles.btnConfirmText}>Add Task</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* MODAL EDIT (Minimalist) */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.centerModal}>
          <View style={styles.editCard}>
            <Text style={styles.modalTitle}>Rename Task</Text>
            <TextInput
              style={styles.inputField}
              value={editJudul}
              onChangeText={setEditJudul}
              autoFocus
            />
            <TouchableOpacity style={styles.btnConfirm} onPress={simpanEdit}>
              <Text style={styles.btnConfirmText}>Update Title</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG },
  
  // Nav
  navBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 50, paddingBottom: 20 },
  navTitle: { fontSize: 12, fontWeight: '900', letterSpacing: 2, color: COLORS.NAVY },
  iconCircle: { width: 45, height: 45, borderRadius: 22, backgroundColor: COLORS.WHITE, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0' },

  // Header Card
  headerCard: { 
    flexDirection: 'row', 
    backgroundColor: COLORS.WHITE, 
    marginHorizontal: 20, 
    padding: 25, 
    borderRadius: 30, 
    alignItems: 'center', 
    justifyContent: 'space-between',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 15
  },
  welcomeText: { color: COLORS.SLATE, fontSize: 13, fontWeight: '600' },
  taskCount: { fontSize: 24, fontWeight: '800', color: COLORS.NAVY, marginTop: 5 },
  progressCircle: { width: 55, height: 55, borderRadius: 27, backgroundColor: COLORS.NAVY, justifyContent: 'center', alignItems: 'center' },

  // List
  listContainer: { padding: 20, paddingBottom: 120 },
  taskCard: { backgroundColor: COLORS.WHITE, borderRadius: 25, padding: 18, marginBottom: 15, borderWidth: 1, borderColor: '#E2E8F0' },
  categoryTag: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.GOLD, marginRight: 8 },
  categoryText: { fontSize: 10, fontWeight: '900', color: COLORS.SLATE, letterSpacing: 1 },
  cardMain: { flexDirection: 'row', alignItems: 'center' },
  taskTitle: { fontSize: 16, fontWeight: '700', color: COLORS.NAVY },
  deadlineRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 5 },
  deadlineText: { fontSize: 12, color: COLORS.GOLD, fontWeight: '600' },
  actionRow: { flexDirection: 'row', gap: 10 },
  smallIconBtn: { width: 38, height: 38, borderRadius: 12, backgroundColor: COLORS.BG, justifyContent: 'center', alignItems: 'center' },

  // FAB
  fab: { position: 'absolute', bottom: 30, right: 30, width: 65, height: 65, borderRadius: 32, backgroundColor: COLORS.NAVY, justifyContent: 'center', alignItems: 'center', elevation: 10, shadowColor: COLORS.NAVY, shadowOpacity: 0.4, shadowRadius: 10 },

  // Modals
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  bottomSheet: { backgroundColor: COLORS.WHITE, borderTopLeftRadius: 40, borderTopRightRadius: 40, padding: 30, paddingBottom: 50 },
  sheetHandle: { width: 40, height: 5, backgroundColor: '#E2E8F0', borderRadius: 10, alignSelf: 'center', marginBottom: 20 },
  centerModal: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 30 },
  editCard: { backgroundColor: COLORS.WHITE, borderRadius: 30, padding: 25 },
  modalTitle: { fontSize: 20, fontWeight: '800', color: COLORS.NAVY, marginBottom: 20 },
  inputField: { backgroundColor: COLORS.BG, borderRadius: 18, padding: 18, fontSize: 14, color: COLORS.NAVY, fontWeight: '600', marginBottom: 15 },
  modalActions: { flexDirection: 'row', gap: 12, marginTop: 10 },
  btnCancel: { flex: 1, height: 60, borderRadius: 18, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0' },
  btnCancelText: { fontWeight: '700', color: COLORS.SLATE },
  btnConfirm: { flex: 2, height: 60, borderRadius: 18, backgroundColor: COLORS.NAVY, justifyContent: 'center', alignItems: 'center' },
  btnConfirmText: { fontWeight: '900', color: COLORS.GOLD },

  emptyState: { alignItems: 'center', marginTop: 100 },
  emptyText: { color: COLORS.SLATE, marginTop: 20, fontWeight: '600' }
});