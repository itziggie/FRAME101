import Link from "next/link";
import { Container } from "@/components/ui/container";

const columns = [
  {
    title: "Marketplace",
    links: [
      ["Find a Creative", "/search"],
      ["Categories", "/categories"],
      ["Cairo", "/locations/cairo"],
      ["Alexandria", "/locations/alexandria"],
      ["How it works", "/how-it-works"],
    ],
  },
  {
    title: "For creatives",
    links: [
      ["Become a Creative", "/become-a-creative"],
      ["Pricing", "/pricing"],
      ["Creative studio", "/create"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Journal", "/journal"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Terms", "/legal/terms"],
      ["Privacy", "/legal/privacy"],
      ["Cookies", "/legal/cookies"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <Container className="grid gap-10 py-16 md:grid-cols-5">
        <div>
          <p className="font-display text-2xl">Frame</p>
          <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-soft">
            Find the right creative for your moment.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <p className="text-[12px] uppercase tracking-[0.14em] text-soft">{column.title}</p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {column.links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-11 items-center text-white/80 hover:text-white md:min-h-0">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="border-t border-white/10 py-6 text-[13px] text-soft">
        © {new Date().getFullYear()} Frame. Prices in Egyptian pounds (EGP). Payments are not collected.
      </Container>
    </footer>
  );
}
