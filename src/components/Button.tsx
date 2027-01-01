import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { joinClasses } from "../lib/utils";

const variants = {
  primary: "bg-primary text-white hover:bg-deep",
  secondary: "bg-secondary text-ink hover:bg-white",
  ghost: "border border-current hover:bg-white/10",
  whatsapp: "bg-whatsapp text-ink hover:brightness-110",
};

type Props = { variant?: keyof typeof variants; to?: string; href?: string; children: ReactNode; className?: string } & ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({ variant = "primary", to, href, children, className, ...rest }: Props) {
  const style = joinClasses("inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 font-display font-semibold transition duration-200 active:scale-95 disabled:opacity-60", variants[variant], className);
  if (to) return <Link to={to} className={style}>{children}</Link>;
  if (href) {
    const external = href.startsWith("http");
    return <a href={href} className={style} target={external ? "_blank" : undefined} rel="noopener noreferrer">{children}</a>;
  }
  return <button type="button" className={style} {...rest}>{children}</button>;
}
