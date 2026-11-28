import { CreativeHero, BrandCarousel, CreativeAbout } from "@/components/home-creative";
import { HomeServices, HomeWork, HomeApproach, HomeArtSection } from "@/components/home-refined";

export default function Home() {
  return (
    <>
      <CreativeHero />
      <BrandCarousel />
      <HomeArtSection variant="about"><CreativeAbout /></HomeArtSection>
      <HomeArtSection variant="services"><HomeServices /></HomeArtSection>
      <HomeArtSection variant="work"><HomeWork /></HomeArtSection>
      <HomeArtSection variant="approach"><HomeApproach /></HomeArtSection>
    </>
  );
}
