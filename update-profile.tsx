import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  StyleSheet, 
  ScrollView, 
  Alert, 
  ActivityIndicator,
  Platform,
  SafeAreaView
} from "react-native";
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { db } from "../firebase";
import { ref, update, get } from "firebase/database";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const COLORS = {
  BG_PAGE: "#F2F4F7",
  WHITE: "#FFFFFF",
  SOFT_GOLD: "#C5A059",
  TEXT_MAIN: "#2D3436",
  TEXT_SUB: "#94A3B8",
  BORDER: "#DFE6ED",
  DARK_ACCENT: "#1E272E"
};

export default function UpdateProfile() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState({ 
    nama: "", 
    email: "", 
    alamat: "", 
    prodi: "",
    foto: "" 
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const nim = await AsyncStorage.getItem("userNim");
        if (nim) {
          const snapshot = await get(ref(db, `mahasiswa/${nim}`));
          if (snapshot.exists()) {
            setForm(snapshot.val());
          }
        }
      } catch (e) {
        console.error("Gagal load data:", e);
      } finally {
        setFetching(false);
      }
    };
    loadData();
  }, []);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.2,
      base64: true, 
    });

    if (!result.canceled && result.assets[0].base64) {
      const base64Image = `data:image/jpeg;base64,${result.assets[0].base64}`;
      setForm({ ...form, foto: base64Image });
    }
  };

  const handleUpdate = async () => {
    if (!form.nama) {
      alert("Nama tidak boleh kosong!");
      return;
    }
    setLoading(true);
    try {
      const nim = await AsyncStorage.getItem("userNim");
      if (nim) {
        await update(ref(db, `mahasiswa/${nim}`), form);
        if (Platform.OS === 'web') {
          alert("Profil Berhasil Diperbarui!");
          router.replace("/profile");
        } else {
          Alert.alert("Sukses", "Profil berhasil diperbarui!", [
            { text: "OK", onPress: () => router.replace("/profile") }
          ]);
        }
      }
    } catch (e) {
      console.error(e);
      alert("Gagal menyimpan data.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return (
    <View style={styles.center}><ActivityIndicator size="large" color={COLORS.SOFT_GOLD} /></View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. STICKY TOP HEADER */}
      <View style={styles.headerNav}>
        <TouchableOpacity style={styles.backCircle} onPress={() => router.back()}>
          <Ionicons name="close-outline" size={24} color={COLORS.TEXT_MAIN} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>EDIT PROFILE</Text>
        <TouchableOpacity onPress={handleUpdate} disabled={loading}>
          {loading ? <ActivityIndicator size="small" color={COLORS.SOFT_GOLD} /> : 
            <Text style={styles.saveTextTop}>SAVE</Text>
          }
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* 2. AVATAR PICKER SECTION */}
        <View style={styles.avatarSection}>
          <TouchableOpacity onPress={pickImage} activeOpacity={0.9} style={styles.avatarContainer}>
            {form.foto ? (
              <Image source={{ uri: form.foto }} style={styles.avatarImage} />
            ) : (
              <View style={styles.placeholderBox}>
                <Ionicons name="camera-outline" size={32} color={COLORS.TEXT_SUB} />
              </View>
            )}
            <View style={styles.editIconBadge}>
              <Ionicons name="add" size={20} color={COLORS.WHITE} />
            </View>
          </TouchableOpacity>
          <Text style={styles.avatarHint}>Tap to change profile picture</Text>
        </View>

        {/* 3. INPUT FIELDS */}
        <View style={styles.formSection}>
          <View style={styles.inputGroup}>
            <Text style={styles.fieldLabel}>FULL NAME</Text>
            <View style={styles.inputWrapper}>
               <TextInput 
                 style={styles.textInput}
                 value={form.nama}
                 onChangeText={(t) => setForm({...form, nama: t})}
                 placeholderTextColor={COLORS.TEXT_SUB}
               />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.fieldLabel}>EMAIL ADDRESS</Text>
            <View style={styles.inputWrapper}>
               <TextInput 
                 style={styles.textInput}
                 value={form.email}
                 onChangeText={(t) => setForm({...form, email: t})}
                 keyboardType="email-address"
                 autoCapitalize="none"
               />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.fieldLabel}>STUDY PROGRAM</Text>
            <View style={styles.inputWrapper}>
               <TextInput 
                 style={styles.textInput}
                 value={form.prodi}
                 onChangeText={(t) => setForm({...form, prodi: t})}
               />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.fieldLabel}>DOMICILE ADDRESS</Text>
            <View style={[styles.inputWrapper, styles.textAreaWrapper]}>
               <TextInput 
                 style={[styles.textInput, styles.textArea]}
                 value={form.alamat}
                 onChangeText={(t) => setForm({...form, alamat: t})}
                 multiline
                 numberOfLines={4}
                 textAlignVertical="top"
               />
            </View>
          </View>
        </View>

        

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG_PAGE },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  // Header
  headerNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    height: 70,
    backgroundColor: COLORS.BG_PAGE,
  },
  headerTitle: { fontSize: 12, fontWeight: '900', color: COLORS.TEXT_MAIN, letterSpacing: 2 },
  backCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.WHITE, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.BORDER },
  saveTextTop: { color: COLORS.SOFT_GOLD, fontWeight: '900', fontSize: 13 },

  // Avatar
  avatarSection: { alignItems: 'center', paddingVertical: 30 },
  avatarContainer: { width: 120, height: 120, borderRadius: 45, backgroundColor: COLORS.WHITE, elevation: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, padding: 8 },
  avatarImage: { width: '100%', height: '100%', borderRadius: 38 },
  placeholderBox: { width: '100%', height: '100%', borderRadius: 38, backgroundColor: COLORS.BG_PAGE, justifyContent: 'center', alignItems: 'center', borderStyle: 'dashed', borderWidth: 1, borderColor: COLORS.TEXT_SUB },
  editIconBadge: { position: 'absolute', bottom: 5, right: 5, backgroundColor: COLORS.DARK_ACCENT, width: 34, height: 34, borderRadius: 17, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: COLORS.WHITE },
  avatarHint: { marginTop: 15, fontSize: 11, color: COLORS.TEXT_SUB, fontWeight: '600', letterSpacing: 0.5 },

  // Form
  formSection: { paddingHorizontal: 25 },
  inputGroup: { marginBottom: 25 },
  fieldLabel: { fontSize: 10, fontWeight: '900', color: COLORS.TEXT_MAIN, marginBottom: 10, letterSpacing: 1.5 },
  inputWrapper: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    paddingHorizontal: 18,
  },
  textInput: { height: 55, fontSize: 14, color: COLORS.TEXT_MAIN, fontWeight: '700' },
  textAreaWrapper: { paddingVertical: 15 },
  textArea: { height: 100 },

  // Footer
  footer: { paddingHorizontal: 25, marginTop: 10 },
  mainBtn: {
    backgroundColor: COLORS.DARK_ACCENT,
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: COLORS.DARK_ACCENT,
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  mainBtnText: { color: COLORS.WHITE, fontWeight: '900', letterSpacing: 1, fontSize: 14 },
  securityText: { textAlign: 'center', marginTop: 20, fontSize: 11, color: COLORS.TEXT_SUB, fontWeight: '500' }
});