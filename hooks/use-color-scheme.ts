import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme as useDeviceColorScheme } from "react-native";
import { useState, useEffect } from "react";

type ThemeScheme = "light" | "dark";

export function useColorScheme() {
  const deviceScheme = useDeviceColorScheme() as ThemeScheme | null;
  const [colorScheme, setColorSchemeState] = useState<ThemeScheme>(
    deviceScheme ?? "light"
  );

  // Load stored theme OR default to system
  useEffect(() => {
    const loadStoredTheme = async () => {
      try {
        const storedTheme = await AsyncStorage.getItem("app-theme");
        if (storedTheme === "light" || storedTheme === "dark") {
          setColorSchemeState(storedTheme);
        } else if (deviceScheme) {
          setColorSchemeState(deviceScheme);
        }
      } catch (err) {
        console.warn("Failed to load theme:", err);
      }
    };
    loadStoredTheme();
  }, [deviceScheme]);

  // Update if system theme changes and no stored override
  useEffect(() => {
    const syncWithSystem = async () => {
      const storedTheme = await AsyncStorage.getItem("app-theme");
      if (!storedTheme && deviceScheme) {
        setColorSchemeState(deviceScheme);
      }
    };
    syncWithSystem();
  }, [deviceScheme]);

  const setColorScheme = async (scheme: ThemeScheme): Promise<void> => {
    try {
      setColorSchemeState(scheme);
      await AsyncStorage.setItem("app-theme", scheme);
    } catch (err) {
      console.warn("Failed to save theme:", err);
    }
  };

  return { colorScheme, setColorScheme };
}
