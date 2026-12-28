import type { Metadata } from "next";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "Sign Up — LieArkJourney",
  description:
    "Register your hotel property with LieArkJourney including credentials, location, rooms, pricing, and amenities.",
};

export default function SignupPage() {
  return <SignupForm />;
}
