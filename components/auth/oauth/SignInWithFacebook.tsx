import { ThemedButton } from "@/components/ThemedButton";
import { useAuthActions } from "@convex-dev/auth/react";
import { makeRedirectUri } from "expo-auth-session";
import { openAuthSessionAsync } from "expo-web-browser";
import { Platform } from "react-native";

const redirectTo = makeRedirectUri();

export function SignInWithFacebook() {
  const { signIn } = useAuthActions();

  const handleSignIn = async () => {
    const { redirect } = await signIn("facebook", { redirectTo });
    if (Platform.OS === "web") {
      return;
    }
    const result = await openAuthSessionAsync(redirect!.toString(), redirectTo);
    if (result.type === "success") {
      const { url } = result;
      const code = new URL(url).searchParams.get("code")!;
      await signIn("facebook", { code });
    }
  };

  return (
    <ThemedButton
      onPress={handleSignIn}
      title="Facebook"
      icon="facebook"
      iconType="font-awesome"
      iconColor="#1877f2"
      intent="secondary"
      style={{
        flex: 1,
      }}
    />
  );
}
