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
import { View } from "react-native";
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
          <Spacer height={16} />
          <ThemedText
            style={{ fontSize: 20, fontWeight: "bold", textAlign: "center" }}
          >
            {viewer?.name}
          </ThemedText>
          <Spacer height={8} />
          <ThemedText style={{ fontSize: 14, textAlign: "center" }}>
            {viewer?.email}
          </ThemedText>
          <Spacer height={32} />
        </View>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>
    </ThemedView>
  );
}
