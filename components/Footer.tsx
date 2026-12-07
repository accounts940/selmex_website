import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { company, nav, categories } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1.1fr_1.4fr]">
          <div>
            <div className="inline-flex rounded-md bg-white px-3 py-2">
              <Image src="/selmex-logo.png" alt="Selmex" width={1266} height={482} className="h-9 w-auto" />
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">
              {company.name} — manufacturer of BOPP packaging tapes, special tapes and packaging solutions for
              industry, trade and export.
            </p>
          </div>

          <FooterCol title="Company">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-white">{n.label}</Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Products">
            {categories.map((c) => (
              <li key={c.title}>
                <Link href="/products" className="transition-colors hover:text-white">{c.title}</Link>
              </li>
            ))}
          </FooterCol>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Contact</h4>
            <div className="mt-5 space-y-4 text-sm">
              {company.offices.map((o) => (
                <div key={o.label} className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-red" />
                  <div>
                    <div className="font-medium text-white">{o.label}</div>
                    <div className="text-white/60">{o.address}</div>
                  </div>
                </div>
              ))}
              <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-white/75 hover:text-white">
                <Phone className="size-4 text-red" /> {company.phone}
              </a>
              <a href={`mailto:${company.email}`} className="flex items-center gap-3 text-white/75 hover:text-white">
                <Mail className="size-4 text-red" /> {company.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <p>Manufactured in Bahadurgarh, Haryana, India</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">{title}</h4>
      <ul className="mt-5 space-y-3 text-sm text-white/70">{children}</ul>
    </div>
  );
}
