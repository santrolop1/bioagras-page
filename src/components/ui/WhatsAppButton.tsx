import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/site";

type Variant = "primary" | "light" | "outline";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-forest text-white shadow-soft hover:bg-deep active:bg-deep",
  light: "bg-white text-deep shadow-soft hover:bg-cream",
  outline:
    "border-2 border-forest text-forest hover:bg-cream",
};

const sizes: Record<Size, string> = {
  md: "min-h-12 px-5 text-[0.95rem]",
  lg: "min-h-14 px-6 text-base sm:px-8 sm:text-lg",
};

type Props = {
  children?: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

export function WhatsAppButton({
  children = "Solicitar recolección por WhatsApp",
  variant = "primary",
  size = "md",
  className = "",
}: Props) {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full py-2 text-center font-semibold leading-snug transition-colors sm:whitespace-nowrap duration-200 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      <MessageCircle aria-hidden className="size-5 shrink-0" strokeWidth={2.2} />
      <span>{children}</span>
      <span className="sr-only">(abre WhatsApp en una nueva pestaña)</span>
    </a>
  );
}
