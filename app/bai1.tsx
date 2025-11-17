import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Bai1() {
  const [text, setText] = useState<string>("");

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nhập nội dung…"
        value={text}
        onChangeText={setText}
      />

      <Text style={styles.output}>
        {text.length === 0 ? "Chưa có nội dung" : text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
    backgroundColor: "#bd3434",
  },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    width: "100%",
    backgroundColor: "#ffffff",
  },
  output: {
    marginTop: 20,
    fontSize: 18,
    color: "#ffffff",
  },
});
