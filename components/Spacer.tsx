import { View } from "react-native";

export function Spacer({ height = 40 }: { height?: number }) {
  return <View style={{ height, width: "100%" }} />;
}
