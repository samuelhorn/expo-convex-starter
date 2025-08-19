import { CustomDrawerContent } from "@/components/CustomDrawerContent";
import { colors } from "@/constants/colors";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Drawer } from "expo-router/drawer";
import { TouchableOpacity, useColorScheme } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function AuthLayout() {
  const colorScheme = useColorScheme();
  const theme = colors[colorScheme ?? "light"];

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        drawerContent={CustomDrawerContent}
        screenOptions={({ navigation }) => ({
          drawerPosition: "right",
          headerStyle: {
            backgroundColor: theme.cardBackground,
            borderBottomWidth: 1,
            borderBottomColor: theme.cardBorder,
          },
          headerShadowVisible: false,
          headerTintColor: theme.text,
          headerRight: () => (
            <TouchableOpacity
              onPress={navigation.toggleDrawer}
              style={{ marginRight: 16 }}
            >
              <MaterialIcons name="menu" size={24} color={theme.text} />
            </TouchableOpacity>
          ),
          drawerHideStatusBarOnOpen: true,
          drawerItemStyle: {
            borderRadius: 8,
          },
          drawerActiveBackgroundColor: theme.button,
          drawerActiveTintColor: theme.buttonText,
          drawerInactiveTintColor: theme.text,
          drawerInactiveBackgroundColor: theme.background,
        })}
      >
        <Drawer.Screen
          name="home"
          options={{
            headerTitle: "Home",
            drawerLabel: "Home",
            drawerIcon: ({ color }) => (
              <MaterialIcons name="home" size={20} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="profile"
          options={{
            headerTitle: "Profile",
            drawerLabel: "Profile",
            drawerIcon: ({ color }) => (
              <MaterialIcons
                name="admin-panel-settings"
                size={20}
                color={color}
              />
            ),
          }}
        />
        {/* Add more drawer screens here as needed */}
      </Drawer>
    </GestureHandlerRootView>
  );
}
