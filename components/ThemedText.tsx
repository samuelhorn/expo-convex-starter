import { colors } from "@/constants/colors";
import { StyleProp, Text, useColorScheme } from "react-native";

export function ThemedText({
  style,
  children,
  title,
  ...props
}: {
  style?: StyleProp<any>;
  children?: React.ReactNode;
  title?: boolean;
}) {
  const colorScheme = useColorScheme();
  const theme = colors[colorScheme ?? "light"];

  const textColor = title ? theme.title : theme.text;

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
