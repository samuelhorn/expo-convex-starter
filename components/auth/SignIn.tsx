import { SignInWithFacebook } from "@/components/auth/oauth/SignInWithFacebook";
import { SignInWithGithub } from "@/components/auth/oauth/SignInWithGithub";
import { SignInWithGoogle } from "@/components/auth/oauth/SignInWithGoogle";
import { Spacer } from "@/components/Spacer";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { View } from "react-native";
import { ThemedCard } from "../ThemedCard";
import { Password } from "./password/Password";

export function SignIn() {
  return (
    <ThemedView
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
      }}
    >
      <View style={{ width: "100%" }}>
        <Password />
        <Spacer height={20} />
        <ThemedText
          style={{
            textAlign: "center",
          }}
        >
          Or
        </ThemedText>
        <Spacer height={20} />

        <ThemedCard>
          <View
            style={{
              gap: 8,
              width: "100%",
              flexDirection: "row",
            }}
          >
            <SignInWithGoogle />
            <SignInWithFacebook />
            <SignInWithGithub />
          </View>
        </ThemedCard>
      </View>
    </ThemedView>
  );
}
