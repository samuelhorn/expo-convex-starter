import { colors } from "@/constants/colors";
import { StyleProp, useColorScheme, View } from "react-native";

export function ThemedCard({
  style,
  children,
  ...props
}: {
  style?: StyleProp<any>;
  children?: React.ReactNode;
}) {
  const colorScheme = useColorScheme();
  const theme = colors[colorScheme ?? "light"];

  return (
    <View
      style={[
        {
          backgroundColor: theme.cardBackground,
          borderRadius: 16,
          borderWidth: 1,
          borderColor: theme.cardBorder,
          padding: 16,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}
