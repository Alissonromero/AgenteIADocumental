import type { LucideIcon } from "lucide-react";
import { forwardRef } from "react";

const sizes = {
  compact: "calc(var(--kron-icon) * 0.7)",
  default: "var(--kron-icon)",
  large: "calc(var(--kron-icon) * 1.4)",
};

export interface IconProps {
  icon: LucideIcon;
  label?: string;
  size?: keyof typeof sizes;
  className?: string;
}

// Lucide hereda currentColor. El filtro de .k-icon es para imágenes externas.
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { icon: Glyph, size = "default", label, className },
  ref,
) {
  const name = label?.trim();
  return (
    <Glyph
      ref={ref}
      className={className}
      style={{ width: sizes[size], height: sizes[size] }}
      focusable="false"
      role={name ? "img" : undefined}
      aria-label={name || undefined}
      aria-hidden={name ? undefined : true}
    />
  );
});
