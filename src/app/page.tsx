import { TopRail } from "@/components/TopRail";
import { HeroSection } from "@/components/HeroSection";
import { EngagementsSection } from "@/components/EngagementsSection";
import { ProfileSection } from "@/components/ProfileSection";
import { ChronologySection } from "@/components/ChronologySection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <TopRail />
      <main>
        <HeroSection />
        <EngagementsSection />
        <ProfileSection />
        <ChronologySection />
        <CredentialsSection />
      </main>
      <ContactFooter />
    </div>
  );
}
