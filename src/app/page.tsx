import { AboutTycho } from "@/components/AboutTycho";
import { Audience } from "@/components/Audience";
import { ExampleReport } from "@/components/ExampleReport";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Location } from "@/components/Location";
import { Preparation } from "@/components/Preparation";
import { Pricing } from "@/components/Pricing";
import { RequestForm } from "@/components/RequestForm";
import { Results } from "@/components/Results";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StickyCta } from "@/components/StickyCta";
import { SubNav } from "@/components/SubNav";
import { Translate } from "@/components/Translate";
import { Why } from "@/components/Why";
import { getContent } from "@/content";

export default function Page() {
  const content = getContent();

  return (
    <div className="w-full overflow-x-clip">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-100 focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:text-white"
      >
        Naar de inhoud
      </a>

      <SiteHeader content={content} />
      <SubNav content={content} />

      <main id="main">
        <Hero content={content} />
        <Why content={content} />
        <Results content={content} />
        <HowItWorks content={content} />
        <Translate content={content} />
        <Audience content={content} />
        <Pricing content={content} />
        <ExampleReport content={content} />
        <Preparation content={content} />
        <Location content={content} />
        <AboutTycho content={content} />
        <Faq content={content} />
        <RequestForm content={content} />
        <FinalCta content={content} />
      </main>

      <SiteFooter content={content} />
      <StickyCta content={content} />
    </div>
  );
}
