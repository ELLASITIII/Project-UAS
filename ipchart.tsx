import { View, Text, StyleSheet } from "react-native";

export default function IPChart() {
  const data = [
    { semester: "1", ip: 3.1 },
    { semester: "2", ip: 3.4 },
    { semester: "3", ip: 3.2 },
    { semester: "4", ip: 3.3 },
  ];

  return (
    <View>
      {data.map((item, index) => (
        <View key={index} style={styles.row}>
          <Text>Semester {item.semester}</Text>
          <Text style={styles.ip}>{item.ip}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    borderBottomWidth: 0.5,
    borderColor: "#ddd",
  },
  ip: {
    fontWeight: "bold",
  },
});
