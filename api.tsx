import { View, Text, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";

export default function Api() {
  const router = useRouter();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(json => {
        setData(json);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Data API Mahasiswa</Text>

      <FlatList
        data={data}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>{item.email}</Text>
          </View>
        )}
      />

      {/* ✅ TOMBOL KEMBALI KE DASHBOARD */}
      <TouchableOpacity style={styles.button} onPress={() => router.push("/dashboard")}>
        <Text style={styles.buttonText}>Kembali ke Dashboard</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:20, backgroundColor:"#E8F0F7" },
  title:{ fontSize:22, fontWeight:"bold", marginBottom:15, textAlign:"center" },
  card:{ backgroundColor:"#fff", padding:12, borderRadius:8, marginBottom:10 },
  name:{ fontWeight:"bold" },

  button:{
    backgroundColor:"#007AFF",
    padding:15,
    borderRadius:10,
    marginTop:15
  },
  buttonText:{
    color:"#fff",
    textAlign:"center",
    fontWeight:"bold"
  },
  loading:{
    flex:1,
    justifyContent:"center",
    alignItems:"center"
  }
});
