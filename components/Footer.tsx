import Link from "next/link";
import Image from "next/image";
import { FileDown, Mail, MapPin, Phone } from "lucide-react";
import { company, nav, featuredProducts, telHref, catalogueUrl } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="later [--hd:560px] [--hm:1440px] bg-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1.1fr_1.4fr]">
          <div>
            <div className="inline-flex rounded-md bg-white px-3 py-2">
              <Image src="/selmex-logo.png" alt="Selmex" width={147} height={56} className="aspect-[1266/482] h-9 w-auto" />
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">
              {company.name} — manufacturer of BOPP packaging tapes, special tapes and packaging solutions for
              industry, trade and export.
            </p>
            <a
              href={catalogueUrl}
              download
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10"
            >
              <FileDown className="size-4 text-red" />
              Download catalogue (PDF)
            </a>
          </div>

          <FooterCol title="Company">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-white">{n.label}</Link>
              </li>
            ))}
            <li><Link href="/guides" className="transition-colors hover:text-white">Buying guides</Link></li>
            <li><Link href="/eva-foam-tape-manufacturer" className="transition-colors hover:text-white">EVA &amp; foam tapes</Link></li>
            <li><Link href="/custom-printed-tape" className="transition-colors hover:text-white">Custom printed tape</Link></li>
            <li><Link href="/tape-manufacturer-delhi-ncr" className="transition-colors hover:text-white">Tape manufacturer in Delhi NCR</Link></li>
          </FooterCol>

          <FooterCol title="Products">
            {featuredProducts.slice(0, 6).map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="transition-colors hover:text-white">{p.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/products" className="font-semibold text-white transition-colors hover:text-red">All products →</Link>
            </li>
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
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-white/75">
                      <Phone className="size-3.5 text-red" />
                      {o.phones.map((p) => (
                        <a key={p} href={telHref(p)} className="hover:text-white">{p}</a>
                      ))}
                    </div>
                    <div className="mt-1 flex flex-col items-start gap-1 text-white/75">
                      {o.emails.map((e) => (
                        <a key={e} href={`mailto:${e}`} className="inline-flex items-center gap-x-3 hover:text-white">
                          <Mail className="size-3.5 shrink-0 text-red" />
                          {e}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
            <p>CIN: {company.cin}</p>
            <p>
              {company.gstin.map((g, i) => (
                <span key={g.no}>
                  {i > 0 && " · "}GSTIN ({g.state}): {g.no}
                </span>
              ))}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Use</Link>
            <Link href="/catalogue" className="hover:text-white">Online catalogue</Link>
            <span>Manufactured in Bahadurgarh, Haryana, India</span>
          </div>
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
