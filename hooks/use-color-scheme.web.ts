import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme as useRNColorScheme } from "react-native";

type ThemeScheme = "light" | "dark";

export function useColorScheme() {
  const deviceScheme = (useRNColorScheme() as ThemeScheme) || "light";
  const [hasHydrated, setHasHydrated] = useState(false);
  const [colorScheme, setColorSchemeState] =
    useState<ThemeScheme>(deviceScheme);

  useEffect(() => {
    const loadTheme = async () => {
      const stored = await AsyncStorage.getItem("app-theme");
      if (stored === "light" || stored === "dark") {
        setColorSchemeState(stored);
      } else {
        setColorSchemeState(deviceScheme);
      }
      setHasHydrated(true);
    };
    loadTheme();
  }, [deviceScheme]);

  const setColorScheme = async (scheme: ThemeScheme) => {
    setColorSchemeState(scheme);
    await AsyncStorage.setItem("app-theme", scheme);
  };

  if (!hasHydrated) return { colorScheme: "light", setColorScheme };

  return { colorScheme, setColorScheme };
}
