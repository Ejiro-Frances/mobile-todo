import React from "react";
import { TouchableOpacity, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "@/hooks/use-color-scheme";

type GradientCircleButtonProps = {
  onPress?: () => void;
  size?: number;
  style?: ViewStyle;
  checked?: boolean;
};

export function GradientCircleButton({
  onPress,
  size = 24,
  style,
  checked = false,
}: GradientCircleButtonProps) {
  const { colorScheme } = useColorScheme();

  const backgroundColor = colorScheme === "dark" ? "#25273D" : "#FFFFFF"; // adapt background

  return (
    <LinearGradient
      colors={checked ? ["#55DDFF", "#C058F3"] : ["#55DDFF20", "#C058F320"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        padding: 2, // gradient border thickness
      }}
    >
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        style={[
          {
            flex: 1,
            borderRadius: size / 2,
            backgroundColor: checked ? "transparent" : backgroundColor,
            justifyContent: "center",
            alignItems: "center",
          },

          style,
        ]}
      >
        {checked && <Ionicons name="checkmark" size={14} color="#FFF" />}
      </TouchableOpacity>
    </LinearGradient>
  );
}
