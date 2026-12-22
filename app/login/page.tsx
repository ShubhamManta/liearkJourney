import type { Metadata } from "next";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Login — LieArkJourney",
  description:
    "Sign in to LieArkJourney to manage hotel stories and travel stays.",
};

export default function LoginPage() {
  return <LoginForm />;
}
