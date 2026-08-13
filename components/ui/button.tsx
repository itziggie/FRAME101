import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-indigo text-white hover:bg-indigo-hover border border-transparent",
  secondary:
    "bg-transparent text-charcoal border border-silver hover:border-navy hover:text-navy",
  ghost: "bg-transparent text-indigo border border-transparent hover:bg-ice",
  danger: "bg-transparent text-danger border border-danger/40 hover:bg-danger/5",
  inverse:
    "bg-white text-navy border border-transparent hover:bg-ice",
  inverseOutline:
    "bg-transparent text-white border border-white/40 hover:border-white hover:bg-white/5",
};

type Props = {
  variant?: keyof typeof variants;
  className?: string;
  href?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ variant = "primary", className, href, children, ...props }: Props) {
  const classes = cn(
    "inline-flex items-center justify-center min-h-11 px-6 text-[15px] rounded-control transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
