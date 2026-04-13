// メインLP: 全セクションを縦に並べる Server Component
// Header は固定位置なので、HeroSection の上部に pt は不要（min-h-screen で対応）
import Header from "@/app/components/Header";
import HeroSection from "@/app/components/HeroSection";
import MenuSection from "@/app/components/MenuSection";
import AccessSection from "@/app/components/AccessSection";
import ReservationSection from "@/app/components/ReservationSection";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <MenuSection />
        <AccessSection />
        <ReservationSection />
      </main>
      <Footer />
    </>
  );
}
