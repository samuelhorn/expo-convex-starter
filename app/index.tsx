import { SignIn } from "@/components/auth/SignIn";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useOnboarding } from "@/hooks/useOnboarding";
import { Authenticated, Unauthenticated } from "convex/react";
import { Redirect, router } from "expo-router";
import { useEffect } from "react";

export default function Index() {
  const { hasCompletedOnboarding, isLoading } = useOnboarding();

  // Show onboarding as modal for first-time users
  useEffect(() => {
    if (!isLoading && !hasCompletedOnboarding) {
      // Use router.push to present as modal
      router.push("/onboarding");
    }
  }, [isLoading, hasCompletedOnboarding]);

  // Show loading while checking onboarding status
  if (isLoading) {
    return (
      <ThemedView
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <ThemedText>Loading...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <>
      <Authenticated>
        <Redirect href="/(auth)/home" />
      </Authenticated>
      <Unauthenticated>
        <SignIn />
      </Unauthenticated>
    </>
  );
}
