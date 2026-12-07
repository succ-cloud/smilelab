import type { Metadata } from "next";
import { AppointmentList } from "@/components/AppointmentList";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Booked visits | The Smile Lab",
  robots: { index: false, follow: false },
};

export default function AppointmentsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-paper px-4 pb-16 pt-28 text-ink sm:px-6">
        <AppointmentList />
      </main>
      <Footer />
    </>
  );
}
