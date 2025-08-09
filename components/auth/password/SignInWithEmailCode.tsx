import { ThemedButton } from "@/components/ThemedButton";
import { ThemedText } from "@/components/ThemedText";
import { ThemedTextInput } from "@/components/ThemedTextInput";
import { useAuthActions } from "@convex-dev/auth/react";
import { useState } from "react";
import { View } from "react-native";

export function SignInWithEmailCode({
  handleCodeSent,
  provider,
  providerOptions,
}: {
  handleCodeSent: (email: string) => void;
  provider?: string;
  providerOptions?: any;
}) {
  const { signIn } = useAuthActions();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    // Basic checks
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    setError(null);
    signIn(provider ?? "resend-otp", { ...(providerOptions ?? {}), email })
      .then(() => {
        handleCodeSent(email);
      })
      .catch((err) => {
        console.error(err);

        let errorMessage = "";
        if (err.message?.includes("Invalid email")) {
          errorMessage = "Please enter a valid email address.";
        } else if (err.message?.includes("InvalidAccountId")) {
          errorMessage =
            "No account found with this email. Please sign up or try another email.";
        } else if (
          err.message?.includes("Network error") ||
          err.message?.includes("Failed to fetch")
        ) {
          errorMessage =
            "Network error. Please check your connection and try again.";
        } else {
          errorMessage = "Could not send reset code. Please try again.";
        }

        setError(errorMessage);
        setSubmitting(false);
      });
  };

  return (
    <View style={{ width: "100%" }}>
      <View
        style={{
          flexDirection: "row",
          gap: 8,
        }}
      >
        <ThemedTextInput
          placeholder="Email"
          value={email}
          autoCapitalize="none"
          autoComplete="email"
          enterKeyHint="next"
          onChangeText={(text) => {
            setEmail(text);
            if (error) setError(null);
          }}
          style={{
            flex: 1,
          }}
        />
        <ThemedButton
          onPress={submitting ? undefined : handleSubmit}
          title={submitting ? "Sending..." : "Send code"}
          style={submitting ? { opacity: 0.6 } : undefined}
        />
      </View>
      {error && (
        <View
          style={{
            backgroundColor: "#fee2e2",
            padding: 12,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#fecaca",
            marginTop: 8,
          }}
        >
          <ThemedText style={{ color: "#dc2626", fontSize: 14 }}>
            {error}
          </ThemedText>
        </View>
      )}
    </View>
  );
}
