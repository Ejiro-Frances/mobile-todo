import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { GradientCircleButton } from "./ui/circle-button";
import type { LocalTodo } from "@/types/type";

interface TodoItemProps {
  todo: LocalTodo;
  onToggle: (id: string) => void;
  onDelete: (convexId: any) => void; // will receive Convex _id
  colorScheme: "light" | "dark";
}

export function TodoItem({
  todo,
  onToggle,
  onDelete,
  colorScheme,
}: TodoItemProps) {
  return (
    <View
      style={[
        styles.todoContainer,
        colorScheme === "dark"
          ? { borderBottomColor: "#393A4B" }
          : { borderBottomColor: "#E3E4F1" },
      ]}
    >
      <GradientCircleButton
        checked={todo.completed}
        onPress={() => onToggle(todo.id)}
      />

      <Text
        style={{
          color: todo.completed
            ? colorScheme === "dark"
              ? "#4D5067"
              : "#D1D2DA"
            : colorScheme === "dark"
              ? "#C8CBE7"
              : "#494C6B",
          textDecorationLine: todo.completed ? "line-through" : "none",
          fontSize: 17,
        }}
      >
        {todo.text}
      </Text>

      <TouchableOpacity
        onPress={() => onDelete(todo._id)}
        style={{ marginLeft: "auto" }}
      >
        <Ionicons
          name="close"
          size={20}
          color={colorScheme === "dark" ? "#494C6B" : "#979797"}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  todoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
});
