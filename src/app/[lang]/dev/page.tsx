import { DevHero } from "@/components/DevHero";
import { DevAbout } from "@/components/DevAbout";
import { DevExperience } from "@/components/DevExperience";
import { Certifications } from "@/components/Certifications";
import { DevProjects } from "@/components/DevProjects";
import { DevSkills } from "@/components/DevSkills";
import { JsonLd } from "@/components/JsonLd";
import { Contact } from "@/components/Contact";
import { certifications, contactLinks, sectionIndex } from "@/content/dev";
import { personaJsonLd } from "@/content/jsonLd";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function DevPage({ params }: PageProps<"/[lang]/dev">) {
  const locale = await getLocale(params);
  const dict = await getDictionary(locale, "dev");

  return (
    <main>
      <JsonLd data={personaJsonLd("dev", locale, dict)} />
      <DevHero />
      <DevAbout />
      <DevExperience />
      <Certifications
        items={certifications}
        index={sectionIndex("certifications")}
        label={dict.nav.certifications}
      />
      <DevProjects />
      <DevSkills />
      <Contact index={sectionIndex("contact")} links={contactLinks} />
    </main>
  );
}
