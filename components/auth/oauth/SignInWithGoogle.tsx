import { ThemedButton } from "@/components/ThemedButton";
import { useAuthActions } from "@convex-dev/auth/react";
import { makeRedirectUri } from "expo-auth-session";
import { openAuthSessionAsync } from "expo-web-browser";
import { Platform } from "react-native";

const redirectTo = makeRedirectUri();

export function SignInWithGoogle() {
  const { signIn } = useAuthActions();

  const handleSignIn = async () => {
    const { redirect } = await signIn("google", { redirectTo });
    if (Platform.OS === "web") {
      return;
    }
    const result = await openAuthSessionAsync(redirect!.toString(), redirectTo);
    if (result.type === "success") {
      const { url } = result;
      const code = new URL(url).searchParams.get("code")!;
      await signIn("google", { code });
    }
  };

  return (
    <ThemedButton
      onPress={handleSignIn}
      title="Google"
      icon="google"
      iconType="font-awesome"
      iconColor="#ea4335"
      intent="secondary"
      style={{
        flex: 1,
      }}
    />
  );
}
