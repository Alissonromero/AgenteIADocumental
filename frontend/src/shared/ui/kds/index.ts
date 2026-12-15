import {
  createElement,
  forwardRef,
  type ComponentPropsWithoutRef,
} from "react";

export type KdsButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary" | "quiet";
};

export const KdsButton = forwardRef<HTMLButtonElement, KdsButtonProps>(
  function KdsButton(
    { variant = "primary", type = "button", className, ...props },
    ref,
  ) {
    return createElement("button", {
      ...props,
      type,
      ref,
      className: ["k-button", className].filter(Boolean).join(" "),
      "data-variant": variant,
    });
  },
);
