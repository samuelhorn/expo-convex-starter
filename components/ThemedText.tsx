import { colors } from "@/constants/colors";
import { StyleProp, Text, useColorScheme } from "react-native";

export function ThemedText({
  style,
  children,
  secondary,
  ...props
}: {
  style?: StyleProp<any>;
  children?: React.ReactNode;
  secondary?: boolean;
}) {
  const colorScheme = useColorScheme();
  const theme = colors[colorScheme ?? "light"];

  const textColor = secondary ? theme.textSecondary : theme.text;

  return (
    <Text
      style={[
        {
          color: textColor,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}
