import { SignInWithEmailCode } from "@/components/auth/password/SignInWithEmailCode";
import { Spacer } from "@/components/Spacer";
import { ThemedButton } from "@/components/ThemedButton";
import { ThemedCard } from "@/components/ThemedCard";
import { ThemedText } from "@/components/ThemedText";
import { ThemedTextInput } from "@/components/ThemedTextInput";
import { useAuthActions } from "@convex-dev/auth/react";
import { useState } from "react";
import { View } from "react-native";
import { SignInWithPassword } from "./SignInWithPassword";

export function Password() {
  const [step, setStep] = useState<"signIn" | "forgot" | "verify">("signIn");
  const [verificationEmail, setVerificationEmail] = useState<string>("");

  return (
    <>
      {step === "signIn" ? (
        <>
          <SignInWithPassword
            provider="password-with-reset"
            handlePasswordReset={() => setStep("forgot")}
            handleEmailVerification={(email) => {
              setVerificationEmail(email);
              setStep("verify");
            }}
          />
        </>
      ) : step === "forgot" ? (
        <ResetPasswordWithEmailCode
          provider="password-with-reset"
          handleCancel={() => setStep("signIn")}
        />
      ) : (
        <EmailVerificationWithCode
          provider="password-with-reset"
          email={verificationEmail}
          handleCancel={() => setStep("signIn")}
        />
      )}
    </>
  );
}

function ResetPasswordWithEmailCode({
  handleCancel,
  provider,
}: {
  handleCancel: () => void;
  provider: string;
}) {
  const { signIn } = useAuthActions();
  const [step, setStep] = useState<"forgot" | { email: string }>("forgot");
  const [submitting, setSubmitting] = useState(false);
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const handleSubmit = () => {
    if (step === "forgot") {
      console.log(
        "Unexpected new password submission before submitting email."
      );
      setSubmitting(false);
      return;
    }
    setSubmitting(true);
    setError(null);
    signIn(provider, {
      email: step.email,
      flow: "reset-verification",
      newPassword: newPassword,
      code: code,
    }).catch((error) => {
      console.error("Password reset error:", error);

      let errorMessage = "";
      if (error.message?.includes("Invalid password")) {
        errorMessage =
          "New password must be at least 8 characters long and contain a mix of letters, numbers, and symbols.";
      } else if (error.message?.includes("Invalid code")) {
        errorMessage = "Invalid or expired code. Please request a new one.";
      } else if (error.message?.includes("Code expired")) {
        errorMessage =
          "The verification code has expired. Please request a new one.";
      } else if (
        error.message?.includes("Network error") ||
        error.message?.includes("Failed to fetch")
      ) {
        errorMessage =
          "Network error. Please check your connection and try again.";
      } else {
        errorMessage =
          "Could not reset password. Please check your code and try again.";
      }

      setError(errorMessage);
      setSubmitting(false);
    });
  };
  return step === "forgot" ? (
    <ThemedCard>
      <ThemedText>Send password reset code</ThemedText>
      <Spacer height={8} />
      <SignInWithEmailCode
        handleCodeSent={(email) => setStep({ email })}
        provider={provider}
        providerOptions={{ flow: "reset" }}
      />
      <Spacer height={16} />
      <ThemedButton onPress={handleCancel} intent="secondary" title="Cancel" />
    </ThemedCard>
  ) : (
    <ThemedCard>
      <ThemedText>Check your email</ThemedText>
      <Spacer height={8} />
      <ThemedText>
        Enter the 8-digit code we sent to your email address and choose a new
        password.
      </ThemedText>
      <Spacer height={16} />
      <View>
        <ThemedText>Code</ThemedText>
        <Spacer height={8} />
        <ThemedTextInput value={code} onChangeText={setCode} />
        <Spacer height={16} />
        <ThemedText>New Password</ThemedText>
        <Spacer height={8} />
        <ThemedTextInput
          value={newPassword}
          onChangeText={setNewPassword}
          autoComplete="new-password"
          autoCapitalize="none"
          secureTextEntry={true}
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
        <ThemedButton
          onPress={submitting ? undefined : handleSubmit}
          title={submitting ? "Submitting..." : "Continue"}
          style={submitting ? { opacity: 0.6 } : undefined}
        />
        <Spacer height={8} />
        <ThemedButton
          intent="secondary"
          onPress={() => setStep("forgot")}
          title="Cancel"
        />
      </View>
    </ThemedCard>
  );
}

function EmailVerificationWithCode({
  handleCancel,
  provider,
  email,
}: {
  handleCancel: () => void;
  provider: string;
  email: string;
}) {
  const { signIn } = useAuthActions();
  const [submitting, setSubmitting] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    setSubmitting(true);
    setError(null);
    signIn(provider, {
      email: email,
      flow: "email-verification",
      code: code,
    }).catch((error) => {
      console.error("Email verification error:", error);

      let errorMessage = "";
      if (error.message?.includes("Invalid code")) {
        errorMessage = "Invalid or expired code. Please request a new one.";
      } else if (error.message?.includes("Code expired")) {
        errorMessage =
          "The verification code has expired. Please request a new one.";
      } else if (
        error.message?.includes("Network error") ||
        error.message?.includes("Failed to fetch")
      ) {
        errorMessage =
          "Network error. Please check your connection and try again.";
      } else {
        errorMessage =
          "Could not verify email. Please check your code and try again.";
      }

      setError(errorMessage);
      setSubmitting(false);
    });
  };

  return (
    <ThemedCard>
      <ThemedText>Verify your email</ThemedText>
      <Spacer height={8} />
      <ThemedText>
        We sent an 8-digit verification code to {email}. Please enter it below
        to verify your email address.
      </ThemedText>
      <Spacer height={16} />
      <View>
        <ThemedText>Verification Code</ThemedText>
        <Spacer height={8} />
        <ThemedTextInput
          value={code}
          onChangeText={setCode}
          keyboardType="number-pad"
          placeholder="Enter 8-digit code"
          maxLength={8}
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
        <ThemedButton
          onPress={submitting ? undefined : handleSubmit}
          title={submitting ? "Verifying..." : "Verify Email"}
          style={submitting ? { opacity: 0.6 } : undefined}
        />
        <Spacer height={8} />
        <ThemedButton
          intent="secondary"
          onPress={handleCancel}
          title="Cancel"
        />
      </View>
    </ThemedCard>
  );
}
