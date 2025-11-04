// import {
//   DarkTheme,
//   DefaultTheme,
//   ThemeProvider,
// } from "@react-navigation/native";
// import { useColorScheme } from "../hooks/use-color-scheme";
// import { ConvexProvider, ConvexReactClient } from "convex/react";
// import { Stack } from "expo-router";
// import { StatusBar } from "expo-status-bar";

// const convex = new ConvexReactClient(
//   "https://astute-caterpillar-962.convex.cloud",
//   {
//     unsavedChangesWarning: false,
//   }
// );
// // const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!, {
// //   unsavedChangesWarning: false,
// // });

// export default function RootLayout() {
//   const { colorScheme } = useColorScheme();

//   return (
//     // <ConvexProvider client={convex}>
//     <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
//       <Stack>
//         <Stack.Screen name="index" />
//       </Stack>
//       <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
//     </ThemeProvider>
//     // </ConvexProvider>
//   );
// }

import React from "react";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
//  import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-reanimated";

//  import { ConvexProvider, ConvexReactClient } from "convex/react";
import { useColorScheme } from "../hooks/use-color-scheme";

// const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!);

// // const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!, {
// //   unsavedChangesWarning: false,
// // });

export default function RootLayout() {
  const { colorScheme } = useColorScheme();

  return (
    //     <GestureHandlerRootView style={{ flex: 1 }}>
    //       <ConvexProvider client={convex}>
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            title: "My Todos",
            headerShown: false,
            headerTitleAlign: "center",
          }}
        />
      </Stack>

      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
    </ThemeProvider>
    //       </ConvexProvider>
    //     </GestureHandlerRootView>
  );
}

// // import React from "react";
// // import {
// //   DarkTheme,
// //   DefaultTheme,
// //   ThemeProvider,
// // } from "@react-navigation/native";
// // import { Stack } from "expo-router";
// // import { StatusBar } from "expo-status-bar";
// // import { GestureHandlerRootView } from "react-native-gesture-handler"; // ✅ import this
// // import "react-native-reanimated";

// // import { useColorScheme } from "@/hooks/use-color-scheme";

// // export default function RootLayout() {
// //   const { colorScheme } = useColorScheme();

// //   return (
// //     // 👇 Wrap the entire app with GestureHandlerRootView
// //     <GestureHandlerRootView style={{ flex: 1 }}>
// //       <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
// //         <Stack>
// //           <Stack.Screen
// //             name="index"
// //             options={{
// //               title: "My Todos",
// //               headerShown: false,
// //               headerTitleAlign: "center",
// //             }}
// //           />
// //         </Stack>

// //         <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
// //       </ThemeProvider>
// //     </GestureHandlerRootView>
// //   );
// // }
