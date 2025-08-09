import { Spacer } from "@/components/Spacer";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { api } from "@/convex/_generated/api";
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import { useQuery } from "convex/react";
import { router } from "expo-router";
import { TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Avatar } from "./Avatar";

export function CustomDrawerContent(props: DrawerContentComponentProps) {
  const viewer = useQuery(api.users.viewer);
  const insets = useSafeAreaInsets();

  return (
    <ThemedView style={{ flex: 1 }}>
      <DrawerContentScrollView {...props} scrollEnabled={false}>
        <View style={{ flex: 1 }}>
          <Avatar
            image={viewer?.image}
            size={100}
            name={viewer?.name ?? viewer?.email}
          />
          <Spacer height={8} />
          <ThemedText
            style={{ fontSize: 20, fontWeight: "bold", textAlign: "center" }}
          >
            {viewer?.name}
          </ThemedText>
          <Spacer height={24} />
        </View>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      <View style={{ padding: 16, paddingBottom: insets.bottom + 16 }}>
        <TouchableOpacity
          onPress={() => router.push("/onboarding")}
          style={{
            marginTop: 24,
            opacity: 0.2,
            width: "100%",
          }}
        >
          <ThemedText style={{ textAlign: "center" }}>
            Launch Onboarding Modal
          </ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}
