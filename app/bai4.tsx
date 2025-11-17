import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Bai4() {
  const [task, setTask] = useState<string>("");
  const [todos, setTodos] = useState<string[]>([]);
  const [error, setError] = useState<string>("");

  const addTask = () => {
    if (task.trim() === "") {
      setError("Không được để trống!");
      return;
    }

    setError("");
    setTodos([...todos, task]);
    setTask("");
  };

  const removeTask = (index: number) => {
    const newList = todos.filter((_, i) => i !== index);
    setTodos(newList);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nhập công việc…"
        value={task}
        onChangeText={setTask}
      />

      <TouchableOpacity style={styles.button} onPress={addTask}>
        <Text style={styles.buttonText}>Thêm việc</Text>
      </TouchableOpacity>

      {error !== "" && <Text style={styles.error}>{error}</Text>}

      <FlatList
        style={{ marginTop: 20 }}
        data={todos}
        renderItem={({ item, index }) => (
          <TouchableOpacity onPress={() => removeTask(index)}>
            <Text style={styles.item}>{item}</Text>
          </TouchableOpacity>
        )}
        keyExtractor={(_, index) => index.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "flex-start",
    alignItems: "stretch",
    backgroundColor: "#f0f4f7",
    marginTop: 40,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
    color: "#000",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#4e73df",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  item: {
    padding: 12,
    backgroundColor: "#d9e3f0",
    borderRadius: 5,
    marginBottom: 10,
  },
  error: {
    color: "red",
    marginTop: 5,
  },
});
