// Development script to reset onboarding state
// Run this in React Native debugger console or add as dev command

const resetOnboardingDev = async () => {
  try {
    const AsyncStorage =
      require("@react-native-async-storage/async-storage").default;
    await AsyncStorage.removeItem("onboarding_completed");
    console.log("✅ Onboarding state reset successfully!");
    console.log("🔄 Restart the app to see onboarding again");
  } catch (error) {
    console.error("❌ Error resetting onboarding:", error);
  }
};

// Export for use in development
if (typeof module !== "undefined" && module.exports) {
  module.exports = { resetOnboardingDev };
}

// Auto-run if called directly
if (typeof window === "undefined") {
  resetOnboardingDev();
}
