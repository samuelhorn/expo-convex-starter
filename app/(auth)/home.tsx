import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";

export default function HomeScreen() {
  const viewer = useQuery(api.users.viewer);

  return (
    <ThemedView
      style={{
        flex: 1,
        padding: 24,
        gap: 16,
      }}
    >
      <ThemedText
        style={{
          fontSize: 24,
          fontWeight: "bold",
        }}
      >
        Hello {viewer?.name}
      </ThemedText>
    </ThemedView>
  );
}
