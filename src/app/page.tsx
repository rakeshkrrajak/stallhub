import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import VendorCategories from "@/components/VendorCategories";
import ForSocieties from "@/components/ForSocieties";
import VendorForm from "@/components/VendorForm";
import SocietyForm from "@/components/SocietyForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <HowItWorks />
      <VendorCategories />
      <ForSocieties />
      <VendorForm />
      <SocietyForm />
      <Footer />
    </>
  );
}
