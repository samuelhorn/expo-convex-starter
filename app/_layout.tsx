import { ConvexProvider } from "@/providers/ConvexProvider";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

// Load dev helpers in development
if (__DEV__) {
  require("../dev-helpers");
}

export const unstable_settings = {
  initialRouteName: "index",
};

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <ConvexProvider>
        <Stack>
          <Stack.Screen
            name="index"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="(auth)"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="onboarding"
            options={{
              presentation: "modal",
              headerShown: false,
            }}
          />
        </Stack>
      </ConvexProvider>
    </>
  );
}
