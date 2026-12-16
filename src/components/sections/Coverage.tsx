import { CoverageExplorer } from "@/components/coverage/CoverageExplorer";
import { Section, SectionHeading } from "@/components/ui/Section";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Coverage() {
  return (
    <Section id="cobertura" labelledBy="coverage-title" className="bg-cream">
      <CoverageExplorer
        heading={
          <SectionHeading
            id="coverage-title"
            title="Bucaramanga y Área Metropolitana"
            intro="Realizamos recolección de aceite usado en estos municipios. Si tu establecimiento está en otro municipio cercano, escríbenos para confirmar la disponibilidad de recolección."
          />
        }
        action={
          <WhatsAppButton variant="outline" className="mt-8">
            Consultar mi municipio
          </WhatsAppButton>
        }
      />
    </Section>
  );
}
