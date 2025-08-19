import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

const ONBOARDING_COMPLETED_KEY = "onboarding_completed";

export const useOnboarding = () => {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState<
    boolean | null
  >(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load onboarding status on mount
  useEffect(() => {
    loadOnboardingStatus();
  }, []);

  const loadOnboardingStatus = async () => {
    try {
      setIsLoading(true);
      const value = await AsyncStorage.getItem(ONBOARDING_COMPLETED_KEY);
      setHasCompletedOnboarding(value === "true");
    } catch (error) {
      console.error("Error loading onboarding status:", error);
      // Default to false if there's an error
      setHasCompletedOnboarding(false);
    } finally {
      setIsLoading(false);
    }
  };

  const markOnboardingCompleted = async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_COMPLETED_KEY, "true");
      setHasCompletedOnboarding(true);
    } catch (error) {
      console.error("Error marking onboarding as completed:", error);
    }
  };

  const resetOnboarding = async () => {
    try {
      await AsyncStorage.removeItem(ONBOARDING_COMPLETED_KEY);
      setHasCompletedOnboarding(false);
    } catch (error) {
      console.error("Error resetting onboarding:", error);
    }
  };

  const showOnboarding = () => {
    // This can be used to manually trigger onboarding
    // without changing the completion status
    return !hasCompletedOnboarding;
  };

  return {
    hasCompletedOnboarding,
    isLoading,
    markOnboardingCompleted,
    resetOnboarding,
    showOnboarding,
  };
};
