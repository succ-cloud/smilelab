import { Booking } from "@/components/Booking";
import { Dentist } from "@/components/Dentist";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Reviews } from "@/components/Reviews";
import { SectionThread } from "@/components/SectionThread";
import { Services } from "@/components/Services";

export default function HomePage() {
  return (
    <>
      <Header />
      <SectionThread>
        <main>
          <Hero />
          <Services />
          <Dentist />
          <Reviews />
          <Booking />
        </main>
        <Footer />
      </SectionThread>
    </>
  );
}
