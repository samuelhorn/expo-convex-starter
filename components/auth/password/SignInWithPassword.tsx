import { Spacer } from "@/components/Spacer";
import { ThemedButton } from "@/components/ThemedButton";
import { ThemedCard } from "@/components/ThemedCard";
import { ThemedText } from "@/components/ThemedText";
import { ThemedTextInput } from "@/components/ThemedTextInput";
import { colors } from "@/constants/colors";
import { useAuthActions } from "@convex-dev/auth/react";
import { useState } from "react";
import { TouchableOpacity, useColorScheme, View } from "react-native";

export function SignInWithPassword({
  provider,
  handleSent,
  handlePasswordReset,
  handleEmailVerification,
}: {
  provider?: string;
  handleSent?: (email: string) => void;
  handlePasswordReset?: () => void;
  handleEmailVerification?: (email: string) => void;
}) {
  const { signIn } = useAuthActions();
  const [flow, setFlow] = useState<"signIn" | "signUp">("signIn");
  const [submitting, setSubmitting] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const colorScheme = useColorScheme();
  const theme = colors[colorScheme ?? "light"];

  const handleSubmit = () => {
    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address");
      return;
    }

    // Basic password validation for signup
    if (flow === "signUp" && password.length < 8) {
      setError("Password must be at least 8 characters long");
      return;
    }

    setSubmitting(true);
    setError(null);

    signIn(provider ?? "password", { email, password, flow })
      .then((result) => {
        // Check if the result indicates verification is needed
        // When email verification is required, signIn may complete but the user isn't authenticated yet
        setSubmitting(false);
        if (flow === "signUp") {
          // For sign-ups, always assume verification is needed unless we get a successful auth
          handleEmailVerification?.(email);
        } else {
          handleSent?.(email);
        }
      })
      .catch((error) => {
        console.error("Auth error:", error);

        // Handle specific error types
        let errorMessage = "";

        if (error.message?.includes("Invalid password")) {
          if (flow === "signUp") {
            errorMessage = "Password must be at least 8 characters long.";
          } else {
            errorMessage =
              "Invalid email or password. Please check your credentials.";
          }
        } else if (error.message?.includes("InvalidAccountId")) {
          errorMessage =
            "No account found with this email. Please sign up instead.";
        } else if (error.message?.includes("Invalid email")) {
          errorMessage = "Please enter a valid email address.";
        } else if (error.message?.includes(`Account ${email} already exists`)) {
          errorMessage =
            "An account with this email already exists. Please sign in instead.";
        } else if (error.message?.includes("Email verification required")) {
          // Handle case where email verification is required
          setSubmitting(false);
          handleEmailVerification?.(email);
          return;
        } else if (
          error.message?.includes("Network error") ||
          error.message?.includes("Failed to fetch")
        ) {
          errorMessage =
            "Network error. Please check your connection and try again.";
        } else {
          // Generic error handling
          if (flow === "signIn") {
            errorMessage =
              "Could not sign in. Please check your credentials or try signing up.";
          } else {
            errorMessage =
              "Could not sign up. Please check your information and try again.";
          }
        }

        setError(errorMessage);
        setSubmitting(false);
      });
  };

  const clearError = () => {
    setError(null);
  };

  return (
    <View style={{ alignItems: "flex-start" }}>
      <ThemedText
        style={{
          fontSize: 40,
          fontWeight: "bold",
          textAlign: "center",
          width: "100%",
        }}
      >
        {flow === "signIn" ? "Welcome back!" : "Create account"}
      </ThemedText>
      <Spacer height={16} />
      {flow === "signIn" ? (
        <View
          style={{
            width: "100%",
            flexDirection: "row",
            gap: 4,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ThemedText secondary>Don't have an account?</ThemedText>
          <TouchableOpacity
            onPress={() => {
              setFlow("signUp");
              clearError();
            }}
          >
            <ThemedText
              style={{
                fontWeight: "600",
                textDecorationLine: "underline",
              }}
            >
              Sign up
            </ThemedText>
          </TouchableOpacity>
        </View>
      ) : (
        <View
          style={{
            width: "100%",
            flexDirection: "row",
            gap: 4,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ThemedText secondary>Already have an account?</ThemedText>
          <TouchableOpacity
            onPress={() => {
              setFlow("signIn");
              clearError();
            }}
          >
            <ThemedText
              style={{
                fontWeight: "600",
                textDecorationLine: "underline",
              }}
            >
              Sign in
            </ThemedText>
          </TouchableOpacity>
        </View>
      )}

      <Spacer height={16} />
      <ThemedCard
        style={{
          width: "100%",
        }}
      >
        <ThemedText>Email</ThemedText>
        <Spacer height={8} />
        <ThemedTextInput
          autoComplete="email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            clearError();
          }}
          style={{
            width: "100%",
          }}
        />
        <Spacer height={16} />
        <ThemedText>Password</ThemedText>
        <Spacer height={8} />
        <ThemedTextInput
          autoComplete={flow === "signIn" ? "current-password" : "new-password"}
          autoCapitalize="none"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            clearError();
          }}
          secureTextEntry={true}
          style={{
            width: "100%",
          }}
        />

        {error && (
          <>
            <Spacer height={16} />
            <View
              style={{
                backgroundColor: "#fee2e2",
                padding: 12,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: "#fecaca",
              }}
            >
              <ThemedText style={{ color: "#dc2626", fontSize: 14 }}>
                {error}
              </ThemedText>
            </View>
          </>
        )}

        <Spacer height={16} />
        <View
          style={{
            flexDirection: "row",
            gap: 8,
            justifyContent: "flex-end",
            width: "100%",
          }}
        >
          {handlePasswordReset && flow === "signIn" ? (
            <TouchableOpacity
              onPress={handlePasswordReset}
              style={{
                flex: 1,
              }}
            >
              <ThemedText
                secondary
                style={{
                  fontWeight: "600",
                  textDecorationLine: "underline",
                }}
              >
                Forgot your password?
              </ThemedText>
            </TouchableOpacity>
          ) : null}
          <ThemedButton
            onPress={submitting ? undefined : handleSubmit}
            title={
              submitting
                ? flow === "signIn"
                  ? "Signing in..."
                  : "Signing up..."
                : flow === "signIn"
                  ? "Sign in"
                  : "Sign up"
            }
            style={submitting ? { opacity: 0.6 } : undefined}
          />
        </View>
      </ThemedCard>
    </View>
  );
}
