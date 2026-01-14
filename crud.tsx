import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useState } from "react";

export default function Crud() {
  const [nama, setNama] = useState("");

  const simpanData = () => {
    if (!nama) {
      Alert.alert("Error", "Nama wajib diisi");
      return;
    }

    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: nama }),
    }).then(() => Alert.alert("Sukses", "Data berhasil disimpan"));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CRUD Mahasiswa</Text>

      <TextInput
        placeholder="Nama Mahasiswa"
        style={styles.input}
        value={nama}
        onChangeText={setNama}
      />

      <TouchableOpacity style={styles.button} onPress={simpanData}>
        <Text style={styles.buttonText}>Simpan</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,justifyContent:"center",padding:20},
  title:{fontSize:22,fontWeight:"bold",marginBottom:20,textAlign:"center"},
  input:{backgroundColor:"#fff",padding:12,borderRadius:10,marginBottom:15},
  button:{backgroundColor:"#28A745",padding:15,borderRadius:10},
  buttonText:{color:"#fff",textAlign:"center",fontWeight:"bold"},
});
