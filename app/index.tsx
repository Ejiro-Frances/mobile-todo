// export default function HomeScreen() {
//   return (
//     <view>
//       <text>Home</text>
//     </view>
//   );
// }

import React, { useState } from "react";

import { Image } from "expo-image";
import {
  //   // Platform,
  //   // StyleSheet,
  ImageBackground,
  TextInput,
  Text,
  View,
  TouchableOpacity,
} from "react-native";

// import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "../components/themed-view";
import { useColorScheme } from "../hooks/use-color-scheme";
import { GradientCircleButton } from "../components/ui/circle-button";
import { Ionicons } from "@expo/vector-icons";
import { ScrollView } from "react-native-gesture-handler";
// import { Link } from "expo-router";

type Todo = {
  id: string;
  text: string;
  completed?: boolean;
};

export default function HomeScreen() {
  const { colorScheme, setColorScheme } = useColorScheme();

  const [task, setTask] = useState<string>("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  // pick background based on theme
  const backgroundImage =
    colorScheme === "dark"
      ? require("@/assets/images/darkbg.svg")
      : require("@/assets/images/background.svg");

  // pick icon based on theme
  const themeIcon =
    colorScheme === "dark"
      ? require("@/assets/images/light-icon.svg")
      : require("@/assets/images/moon.svg");

  const toggleTheme = () => {
    setColorScheme(colorScheme === "dark" ? "light" : "dark");
  };

  const addTodo = () => {
    if (task.trim()) {
      setTodos([...todos, { id: Date.now().toString(), text: task }]);
      setTask("");
    }
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Filtered list
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <View
      style={
        colorScheme === "dark"
          ? { backgroundColor: "#171823" }
          : { backgroundColor: "#f7f7f8" }
      }
    >
      <ImageBackground
        source={backgroundImage}
        style={{
          width: "100%",
          height: 200,
          flexDirection: "column",
          paddingHorizontal: 20,
        }}
        resizeMode="cover"
      >
        <View
          style={{ maxWidth: 541, width: "100%", marginHorizontal: "auto" }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingTop: 48,
              paddingBottom: 40,
            }}
          >
            <Image
              source={require("@/assets/images/todo.svg")}
              style={{ width: 109, height: 20 }}
              contentFit="contain"
            />

            <TouchableOpacity onPress={toggleTheme}>
              <Image
                source={themeIcon}
                style={{ width: 19.32, height: 20 }}
                contentFit="contain"
              />
            </TouchableOpacity>
          </View>
          <ThemedView
            style={[
              {
                height: 48,
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                borderRadius: 5,
                paddingLeft: 20,
                marginBottom: 16,
              },
              colorScheme === "dark"
                ? { backgroundColor: "#25273D" }
                : { backgroundColor: "#FFFFFF" },
            ]}
          >
            <TouchableOpacity
              onPress={addTodo}
              style={{
                width: 20,
                height: 20,
                borderColor: "#9495A5",
                borderWidth: 1,
                borderRadius: 28,
                justifyContent: "center",
                alignItems: "center",
              }}
            />
            <TextInput
              value={task}
              onChangeText={setTask}
              placeholder="Create a new todo…"
              style={[
                {
                  fontSize: 17,
                  flex: 1,
                  height: 48,
                  borderColor: "transparent",
                  outlineColor: "transparent",
                },
                colorScheme === "dark"
                  ? { color: "#C8CBE7" }
                  : { color: "#494C6B" },
              ]}
            />
          </ThemedView>

          {/* Scrollable todo list */}
          <View
            style={[
              {
                position: "relative",
                height: 368,

                borderTopLeftRadius: 5,
                borderTopRightRadius: 5,
                overflowY: "scroll",
                // marginBottom: 16,
              },
              colorScheme === "dark"
                ? { backgroundColor: "#25273D" }
                : { backgroundColor: "#FFFFFF" },
            ]}
          >
            <ScrollView contentContainerStyle={{ marginBottom: 80 }}>
              {filteredTodos.length === 0 ? (
                <View
                  style={{
                    height: 250,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={[
                      {
                        fontSize: 16,
                        letterSpacing: 1,
                      },
                      {
                        color: colorScheme === "dark" ? "#C8CBE7" : "#494C6B",
                      },
                    ]}
                  >
                    No Todos
                  </Text>
                </View>
              ) : (
                filteredTodos.map((todo) => (
                  <View
                    key={todo.id}
                    style={[
                      {
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 12,
                        paddingHorizontal: 20,
                        paddingVertical: 16,
                        borderBottomWidth: 1,
                      },
                      colorScheme === "dark"
                        ? { borderBottomColor: "#393A4B" }
                        : { borderBottomColor: "#E3E4F1" },
                    ]}
                  >
                    <GradientCircleButton
                      checked={todo.completed}
                      onPress={() => toggleTodo(todo.id)}
                    />
                    <Text
                      style={{
                        color: todo.completed
                          ? colorScheme === "dark"
                            ? "#4D5067" // dark mode completed
                            : "#D1D2DA" // light mode completed
                          : colorScheme === "dark"
                            ? "#C8CBE7" // dark mode active
                            : "#494C6B", // light mode active
                        textDecorationLine: todo.completed
                          ? "line-through"
                          : "none",
                        fontSize: 17,
                      }}
                    >
                      {todo.text}
                    </Text>
                    <TouchableOpacity
                      onPress={() =>
                        setTodos(todos.filter((t) => t.id !== todo.id))
                      }
                      style={{ marginLeft: "auto" }}
                    >
                      <Ionicons
                        name="close"
                        size={20}
                        color={colorScheme === "dark" ? "#494C6B" : "#979797"}
                      />
                    </TouchableOpacity>
                  </View>
                ))
              )}
            </ScrollView>
          </View>
        </View>
        {/* completed task count */}
        <View
          style={{
            width: "100%",
            flexDirection: "row",
            justifyContent: "space-between",
            paddingHorizontal: 20,
            paddingVertical: 16,

            borderBottomLeftRadius: 5,
            borderBottomRightRadius: 5,
            borderTopColor: colorScheme === "dark" ? "#393A4B" : "#E3E4F1",
            backgroundColor: colorScheme === "dark" ? "#25273D" : "#FFFFFF",
          }}
        >
          <Text
            style={{
              color: colorScheme === "dark" ? "#5B5E7E" : "#9495A5",
            }}
          >
            {todos.filter((todo) => !todo.completed).length} items left
          </Text>
          <TouchableOpacity
            onPress={() => setTodos(todos.filter((todo) => !todo.completed))}
          >
            <Text
              style={{
                color: colorScheme === "dark" ? "#5B5E7E" : "#9495A5",
              }}
            >
              Clear Completed
            </Text>
          </TouchableOpacity>
        </View>
        {/* filter buttons */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            gap: 16,
            paddingVertical: 16,
            marginTop: 16,
            backgroundColor: colorScheme === "dark" ? "#25273D" : "#ffffff",
            borderRadius: 5,
          }}
        >
          {["all", "active", "completed"].map((type) => (
            <TouchableOpacity key={type} onPress={() => setFilter(type as any)}>
              <Text
                style={{
                  color:
                    filter === type
                      ? "#3A7CFD" // highlight active filter
                      : colorScheme === "dark"
                        ? "#5B5E7E"
                        : "#9495A5",
                }}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ImageBackground>
    </View>
  );
}

// // const styles = StyleSheet.create({});
