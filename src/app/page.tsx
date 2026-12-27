// src/app/page.tsx
import type { Metadata } from 'next';
import { HeroSection } from '@/components/home/HeroSection';
import ServicesPreviewSection from '@/components/home/ServicesPreviewSection';
import ArchitectureShowcaseSection from '@/components/home/ArchitectureShowcaseSection';
import AboutCompanyPreviewSection from '@/components/home/AboutCompanyPreviewSection';
import SphereBlogCarousel from '@/components/home/SphereBlogCarousel';
import BriefIntroSection from '@/components/home/BriefIntroSection';
import { ConsultationBoundarySection } from '@/components/home/ConsultationBoundarySection';
import { ContactCtaSection } from '@/components/home/ContactCtaSection';
import WyszukiwarkaDotacji from '@/components/home/WyszukiwarkaDotacji';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <div className="text-white bg-zinc-950 overflow-x-clip">
      {/* 1. HERO: Prosty start bez żargonu */}
      <HeroSection />

      {/* 2. DOTACJE: Wyszukiwarka dotacji */}
      <WyszukiwarkaDotacji/>          
      
      {/* 3. USŁUGI: Z czym możesz do mnie przyjść (4 konkretne potrzeby) */}
      <ServicesPreviewSection />      

      {/* 4. FUNDAMENTY I KOSZTY: 4 filary jakości oraz koszty domeny i serwera */}
      <ArchitectureShowcaseSection />

      {/* 5. O FIRMIE: Poznaj mnie bliżej — ludzka twarz studia */}
      <AboutCompanyPreviewSection />

      {/* 6. PORADNIKI: Darmowa baza wiedzy bez trudnych słów (/blog) */}
      <SphereBlogCarousel />

      {/* 7. BRIEF: Nieobowiązkowe pytania na spokojnie przed rozmową */}
      <BriefIntroSection />

      {/* 8. ZASADY WSPÓŁPRACY: Gdzie kończy się darmowa rozmowa, a zaczyna umowa */}
      <ConsultationBoundarySection />

      {/* 9. KONTAKT CTA: Pierwszy krok bez zobowiązań */}
      <ContactCtaSection />
    </div>
  );
}
