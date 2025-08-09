import { SignIn } from "@/components/auth/SignIn";
import { Authenticated, Unauthenticated } from "convex/react";
import { Redirect } from "expo-router";

export default function Index() {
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
