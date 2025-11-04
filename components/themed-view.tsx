import React from "react";
import { View, type ViewProps, StyleProp, ViewStyle } from "react-native";
import { useColorScheme } from "@/hooks/use-color-scheme";

export type ThemedViewProps = ViewProps & {
  /**
   * Optional override for light mode background.
   */
  lightColor?: string;

  /**
   * Optional override for dark mode background.
   */
  darkColor?: string;

  /**
   * Optional custom style for the view.
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Optional semantic type.
   * “completed” can have a slightly dimmed tone if you want.
   */
  type?: "background" | "completed";
};

export function ThemedView({
  style,
  lightColor,
  darkColor,
  type = "background",
  ...otherProps
}: ThemedViewProps) {
  const { colorScheme } = useColorScheme();

  // You can define your base colors here
  const backgroundColor =
    colorScheme === "dark"
      ? darkColor ?? (type === "completed" ? "#3A3B5A" : "#25273D")
      : lightColor ?? (type === "completed" ? "#E4E5F1" : "#FFFFFF");

  return <View style={[{ backgroundColor }, style]} {...otherProps} />;
}
