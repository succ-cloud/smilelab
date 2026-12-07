import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LoginForm } from "@/components/LoginForm";
import { rememberLoginLink } from "@/lib/db";

export const metadata: Metadata = {
  title: "Sign in | The Smile Lab",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  try {
    await rememberLoginLink();
  } catch {
    // The form can still be shown if the link record cannot be saved yet.
  }
  return (
    <>
      <Header />
      <main className="min-h-screen bg-paper px-4 pb-16 pt-28 text-ink">
        <LoginForm />
      </main>
      <Footer />
    </>
  );
}
