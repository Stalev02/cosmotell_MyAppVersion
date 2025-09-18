import React from "react";
import { Button } from "react-native-paper"; // добавил импорт Button из react-native-paper
import { View, Text, StyleSheet } from "react-native"; // убрал Button, он не нужен

export default function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
        <Text style={styles.title}>Profile Screen</Text>

        <Button
        mode="contained"
        onPress={() => alert("Нажато!")}
        style={{ marginTop: 20 }}
      >
        Paper Button
      </Button>

      <Button
              mode="outlined"
              onPress={() => navigation.goBack()}
              style={{ marginTop: 10 }}
            >
              Go Back
            </Button>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
