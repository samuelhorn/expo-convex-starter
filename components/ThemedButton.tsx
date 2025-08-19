import { colors } from "@/constants/colors";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import {
  StyleProp,
  Text,
  TouchableOpacity,
  useColorScheme,
} from "react-native";

const Icon = ({
  icon,
  iconType,
  iconColor,
  colorOverride,
  intent,
}: {
  icon: string;
  iconType: "material" | "font-awesome";
  iconColor?: string;
  colorOverride?: { bg?: string; text?: string };
  intent: "primary" | "secondary";
}) => {
  const colorScheme = useColorScheme();
  const theme = colors[colorScheme ?? "light"];

  return iconType === "material" && icon in MaterialIcons.glyphMap ? (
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
  ) : null;
};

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
  iconPosition = "left",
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
  iconPosition?: "left" | "right";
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
      {icon && iconPosition === "left" && (
        <Icon
          icon={icon}
          iconType={iconType}
          iconColor={iconColor}
          colorOverride={colorOverride}
          intent={intent}
        />
      )}
      {children}
      <Text
        style={{
          lineHeight: 20,
          fontSize: 14,
          fontWeight: "500",
          color:
            colorOverride?.text ??
            (intent === "primary" ? colors.primaryText : theme.buttonText),
        }}
      >
        {title}
      </Text>
      {icon && iconPosition === "right" && (
        <Icon
          icon={icon}
          iconType={iconType}
          iconColor={iconColor}
          colorOverride={colorOverride}
          intent={intent}
        />
      )}
    </TouchableOpacity>
  );
}
