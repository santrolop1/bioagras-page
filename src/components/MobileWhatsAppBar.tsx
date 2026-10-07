import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

/** Acceso fijo a WhatsApp en pantallas pequeñas. */
export function MobileWhatsAppBar() {
  return (
    <aside aria-label="Contacto rápido por WhatsApp" className="fixed inset-x-0 bottom-0 z-40 border-t border-forest/10 bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur sm:hidden">
      <WhatsAppButton className="w-full" />
    </aside>
  );
}
