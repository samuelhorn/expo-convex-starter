// Development helpers - import this in any component for quick testing
import AsyncStorage from "@react-native-async-storage/async-storage";

export const devHelpers = {
  // Reset onboarding state
  resetOnboarding: async () => {
    try {
      await AsyncStorage.removeItem("onboarding_completed");
      console.log("✅ Onboarding reset from dev helpers!");
      return true;
    } catch (error) {
      console.error("❌ Error resetting onboarding:", error);
      return false;
    }
  },

  // Check current onboarding state
  checkOnboardingState: async () => {
    try {
      const value = await AsyncStorage.getItem("onboarding_completed");
      console.log(
        "🔍 Current onboarding state:",
        value === "true" ? "COMPLETED" : "NOT COMPLETED"
      );
      return value === "true";
    } catch (error) {
      console.error("❌ Error checking onboarding state:", error);
      return null;
    }
  },

  // View all AsyncStorage keys (helpful for debugging)
  getAllStorageKeys: async () => {
    try {
      const keys = await AsyncStorage.getAllKeys();
      console.log("📋 All AsyncStorage keys:", keys);
      return keys;
    } catch (error) {
      console.error("❌ Error getting storage keys:", error);
      return [];
    }
  },

  // Clear all AsyncStorage (nuclear option)
  clearAllStorage: async () => {
    try {
      await AsyncStorage.clear();
      console.log("💥 All AsyncStorage cleared!");
      return true;
    } catch (error) {
      console.error("❌ Error clearing storage:", error);
      return false;
    }
  },
};

// Make it globally available in development
if (__DEV__) {
  global.devHelpers = devHelpers;
}
