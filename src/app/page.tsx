import { Booking } from "@/components/Booking";
import { Dentist } from "@/components/Dentist";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Reserved } from "@/components/Reserved";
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
          <Reserved />
          <Booking />
        </main>
        <Footer />
      </SectionThread>
    </>
  );
}
