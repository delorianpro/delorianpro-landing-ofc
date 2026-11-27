'use client' //novo


import { BannerSindico } from "@/components/bannerSindico/BannerSindico";
import { GavionsBlackFridayBanner } from "@/components/gavionsBlackFridayBanner/GavionsBlackFridayBanner";
import { CardList } from "@/components/cardList/CardList";
import { ChamaDelorian } from "@/components/chamaDelorian/ChamaDelorian";
import { CuritibaRegiao } from "@/components/curitibaRegiao/CuritibaRegiao";
import { Faq } from "@/components/faq/Faq";
import { FloatingWhatsAppButton } from "@/components/floatingWhatsAppButton/FloatingWhatsAppButton";
import { Footer } from "@/components/footer/Footer";
import Header from "@/components/header/Header";
import { HeroSection } from "@/components/heroSection/HeroSection";
import { GoogleReviewsSection } from "@/components/googleReviews/GoogleReviewsSection";
import { InfoSection } from "@/components/infoSection/InfoSection";
import { MarcasParceiras } from "@/components/marcasParceiras/MarcasParceiras";
import { PlansDelorian } from "@/components/plans/PlansDelorian";
import { ServicosDelorian } from "@/components/servicosDelorian/ServicosDelorian";
import { SobreNos } from "@/components/sobreNos/SobreNos";
import { ScrollToTopButton } from "@/components/scrollToTopButton/ScrollToTopButton";

import { useState } from "react"; //novo
import { RecentServices } from "@/components/recentServices/RecentServices";



export default function Home() {

  const [openIndex, setOpenIndex] = useState<number | null>(null); //novo


  return (
    <div>
      <Header />
      <GavionsBlackFridayBanner />
      <HeroSection />
      <ServicosDelorian />
      <BannerSindico setOpenIndex={setOpenIndex}/>
      <RecentServices />
      <PlansDelorian />
      <ChamaDelorian />
      <CuritibaRegiao />
      <GoogleReviewsSection />
      <CardList />
      <MarcasParceiras />
      <Faq openIndex={openIndex} setOpenIndex={setOpenIndex}/>
      <SobreNos />
      <InfoSection />
      <Footer />
      <ScrollToTopButton />
      <FloatingWhatsAppButton />
    </div>
  );
}
