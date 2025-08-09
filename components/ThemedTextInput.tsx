import { colors } from "@/constants/colors";
import {
  StyleProp,
  TextInput,
  TextInputProps,
  useColorScheme,
} from "react-native";

export function ThemedTextInput({
  style,
  ...props
}: TextInputProps & {
  style?: StyleProp<any>;
}) {
  const colorScheme = useColorScheme();
  const theme = colors[colorScheme ?? "light"];

  return (
    <TextInput
      style={[
        {
          borderWidth: 1,
          borderColor: theme.inputBorder,
          borderRadius: 8,
          padding: 12,
          backgroundColor: theme.inputBackground,
          color: theme.inputText,
        },
        style,
      ]}
      {...props}
    />
  );
}
