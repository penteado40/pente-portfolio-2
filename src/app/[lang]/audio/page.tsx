import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Stats } from "@/components/Stats";
import { Timeline } from "@/components/Timeline";
import { Certifications } from "@/components/Certifications";
import { Productions } from "@/components/Productions";
import { Skills } from "@/components/Skills";
import { Testimonials } from "@/components/Testimonials";
import { Photos } from "@/components/Photos";
import { JsonLd } from "@/components/JsonLd";
import { Contact } from "@/components/Contact";
import { getTestimonials } from "@/lib/getTestimonials";
import { contactLinks, sectionIndex } from "@/content/audio";
import { personaJsonLd } from "@/content/jsonLd";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function AudioPage({ params }: PageProps<"/[lang]/audio">) {
  const locale = await getLocale(params);
  const [testimonials, dict] = await Promise.all([
    getTestimonials(),
    getDictionary(locale, "audio"),
  ]);

  return (
    <main>
      <JsonLd data={personaJsonLd("audio", locale, dict)} />
      <Hero />
      <Stats />
      <About />
      <Timeline />
      <Certifications
        items={dict.certifications.items}
        index={sectionIndex("certifications")}
        label={dict.nav.certifications}
        title={dict.certifications.title}
      />
      <Productions />
      <Skills />
      <Testimonials items={testimonials} />
      <Photos />
      <Contact index={sectionIndex("contact")} links={contactLinks} />
    </main>
  );
}
