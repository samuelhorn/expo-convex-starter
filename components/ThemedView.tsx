import { colors } from "@/constants/colors";
import { StyleProp, View, ViewStyle, useColorScheme } from "react-native";

export function ThemedView({
  style,
  children,
  ...props
}: {
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}) {
  const colorScheme = useColorScheme();
  const theme = colors[colorScheme ?? "light"];

  return (
    <View
      style={[
        {
          backgroundColor: theme.background,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}
