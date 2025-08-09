import { colors } from "@/constants/colors";
import { Image, useColorScheme, View } from "react-native";
import { ThemedText } from "./ThemedText";

export function Avatar({
  image,
  size = 100,
  name,
}: {
  image: string | undefined;
  size?: number;
  name?: string;
}) {
  const colorScheme = useColorScheme();
  const theme = colors[colorScheme ?? "light"];

  if (!image) {
    return (
      <View
        style={{
          borderRadius: 100,
          borderWidth: 1,
          borderColor: theme.inputBorder,
          backgroundColor: theme.inputBackground,
          overflow: "hidden",
          width: size,
          height: size,
          justifyContent: "center",
          alignItems: "center",
          alignSelf: "center",
        }}
      >
        <ThemedText
          style={{
            fontSize: size / 1.5,
            fontWeight: "bold",
            opacity: 0.1,
          }}
        >
          {name?.charAt(0).toUpperCase() || "👤"}
        </ThemedText>
      </View>
    );
  }

  return (
    <View
      style={{
        borderRadius: size / 2,
        borderWidth: 1,
        borderColor: theme.inputBorder,
        overflow: "hidden",
        width: size,
        height: size,
        alignSelf: "center",
      }}
    >
      <Image
        source={{ uri: image }}
        style={{
          width: size,
          height: size,
          alignSelf: "center",
        }}
      />
    </View>
  );
}
