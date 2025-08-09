import { colors } from "@/constants/colors";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import {
  StyleProp,
  Text,
  TouchableOpacity,
  useColorScheme,
} from "react-native";

export function ThemedButton({
  style,
  onPress,
  title,
  icon,
  iconType = "material",
  iconColor,
  colorOverride,
  children,
  intent = "primary",
  disabled = false,
  ...props
}: {
  style?: StyleProp<any>;
  onPress?: () => void;
  title?: string;
  icon?:
    | keyof typeof MaterialIcons.glyphMap
    | keyof typeof FontAwesome.glyphMap;
  iconType?: "material" | "font-awesome";
  iconColor?: string;
  colorOverride?: {
    bg?: string;
    text?: string;
  };
  children?: React.ReactNode;
  intent?: "primary" | "secondary";
  disabled?: boolean;
}) {
  const colorScheme = useColorScheme();
  const theme = colors[colorScheme ?? "light"];

  return (
    <TouchableOpacity
      style={[
        {
          backgroundColor: colorOverride?.bg
            ? colorOverride.bg
            : intent === "primary"
              ? colors.primary
              : theme.button,
          paddingVertical: 12,
          paddingHorizontal: 16,
          borderRadius: 8,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        },
        style,
      ]}
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      {...props}
    >
      {icon &&
        (iconType === "material" && icon in MaterialIcons.glyphMap ? (
          <MaterialIcons
            name={icon as keyof typeof MaterialIcons.glyphMap}
            size={20}
            color={
              iconColor ??
              colorOverride?.text ??
              (intent === "primary" ? colors.primaryText : theme.buttonText)
            }
          />
        ) : iconType === "font-awesome" && icon in FontAwesome.glyphMap ? (
          <FontAwesome
            name={icon as keyof typeof FontAwesome.glyphMap}
            size={20}
            color={
              iconColor ??
              colorOverride?.text ??
              (intent === "primary" ? colors.primaryText : theme.buttonText)
            }
          />
        ) : null)}
      {children}
      <Text
        style={{
          color:
            colorOverride?.text ??
            (intent === "primary" ? colors.primaryText : theme.buttonText),
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}
