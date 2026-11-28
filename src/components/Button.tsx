import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "ghost";
export type ButtonSize = "md" | "sm";
const classes = (variant: ButtonVariant, size: ButtonSize, extra: string) =>
  `${variant === "primary" ? "btn-primary" : "btn-ghost"}${size === "sm" ? " btn-sm" : ""} ${extra}`.trim();

type LinkProps = { href: string; children: ReactNode; variant?: ButtonVariant; size?: ButtonSize; className?: string; external?: boolean };
/** Link styled as a button. Internal routes use next/link; mailto/http links render <a>; `external` opens a new tab. */
export function Button({ href, children, variant = "primary", size = "md", className = "", external }: LinkProps) {
  const cls = classes(variant, size, className);
  const isExt = external || href.startsWith("mailto:") || href.startsWith("http");
  return isExt
    ? <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>
    : <Link href={href} className={cls}>{children}</Link>;
}

type ActionProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: ButtonSize };
/** Real <button> with the same styles, for form submits and in-page actions. */
export function ActionButton({ variant = "primary", size = "md", className = "", type = "button", ...rest }: ActionProps) {
  return <button type={type} className={classes(variant, size, className)} {...rest} />;
}
