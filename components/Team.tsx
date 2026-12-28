import Image from "next/image";
import { Mail, MessageCircle, Phone } from "lucide-react";
import Reveal, { Eyebrow, H2 } from "@/components/Reveal";
import { company, telHref, waHref } from "@/lib/content";
import { initials, leaders, management, sales, team, type Person } from "@/lib/team";

const card = "rounded-2xl bg-white shadow-[0_20px_50px_-30px_rgba(25,28,104,0.55)] ring-1 ring-black/5";

/** Photo space: the photo if there is one (close = zoomed in on the face, for small pictures), otherwise neat initials on the brand navy. */
function Portrait({ p, className, text, sizes, close }: { p: Person; className: string; text: string; sizes: string; close?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${p.photo ? "bg-[#dcdfe8]" : "bg-gradient-to-br from-navy-deep via-navy to-[#3b3fa8]"} ${className}`}>
      {p.photo ? (
        <Image
          src={p.photo}
          alt={`${p.name}, ${p.roles.join(", ")}`}
          fill
          sizes={sizes}
          className={`object-cover transition-transform duration-700 ease-out ${close ? "origin-[50%_24%] scale-[1.5] group-hover:scale-[1.56]" : "group-hover:scale-[1.04]"}`}
        />
      ) : (
        <>
          <span aria-hidden className="absolute -right-1/4 -top-1/4 size-3/4 rounded-full bg-white/[0.06]" />
          <span
            aria-hidden
            className="absolute -bottom-1/3 -left-1/4 size-full rounded-full bg-[radial-gradient(circle,rgba(225,35,43,0.32),transparent_65%)]"
          />
          <span
            aria-hidden
            className={`absolute inset-0 grid place-items-center font-display font-semibold tracking-wide text-white/90 transition-transform duration-700 ease-out group-hover:scale-[1.06] ${text}`}
          >
            {initials(p.name)}
          </span>
        </>
      )}
    </div>
  );
}

/** Positions: the main one in navy, a second one on the line below in grey. */
function Roles({ p, className = "" }: { p: Person; className?: string }) {
  const [main, ...more] = p.roles;
  return (
    <div className={className}>
      <div className="text-[0.82rem] font-semibold leading-snug text-navy sm:text-sm">{main}</div>
      {more.map((r) => (
        <div key={r} className="mt-0.5 text-[0.82rem] leading-snug text-muted sm:text-sm">
          {r}
        </div>
      ))}
    </div>
  );
}

/** Founder and managing director: large card with photo space, name, role and qualification */
function LeaderCard({ p }: { p: Person }) {
  return (
    <article className={`group flex h-full flex-col overflow-hidden ${card}`}>
      <Portrait
        p={p}
        className="aspect-square sm:aspect-[4/5]"
        text="text-4xl sm:text-6xl"
        sizes="(min-width:640px) 300px, 45vw"
      />
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <span aria-hidden className="mb-3 block h-[3px] w-8 rounded-full bg-gradient-to-r from-red to-navy" />
        <h3 className="font-display text-base font-semibold leading-snug text-ink sm:text-xl">
          {p.name}
        </h3>
        <Roles p={p} className="mb-4 mt-1" />
        {/* qualification: the space is kept even when empty, so all cards stay the same size */}
        <p className="mt-auto min-h-[3.4rem] border-t border-line pt-3 text-sm leading-snug text-muted">{p.qualification}</p>
      </div>
    </article>
  );
}

const line = "inline-flex items-center gap-2 py-1 text-navy transition-colors hover:text-red";

/** Small card used for the team on the About and Contact pages: close-up photo, name and position beside it.
    contact: shows the person's phone and emails instead of the qualification */
function StaffCard({ p, contact }: { p: Person; contact?: boolean }) {
  return (
    <article className={`group flex h-full items-center gap-4 p-4 sm:p-5 ${card}`}>
      <Portrait p={p} className="size-20 shrink-0 rounded-xl sm:size-24" text="text-2xl" sizes="144px" close />
      <div className="min-w-0">
        <h3 className="font-display text-lg font-semibold leading-snug text-ink">{p.name}</h3>
        <Roles p={p} className="mt-1" />
        {/* qualification: space kept for later */}
        {!contact && <p className="mt-1 min-h-[1.25rem] text-sm text-muted">{p.qualification}</p>}
        {contact && (
          <ul className="mt-2 text-sm font-medium">
            {p.phone && (
              <li>
                <a href={telHref(p.phone)} className={line}><Phone className="size-4 shrink-0 text-red" /> {p.phone}</a>
              </li>
            )}
            {p.emails?.map((e) => (
              <li key={e}>
                <a href={`mailto:${e}`} aria-label={`Email ${p.name}: ${e}`} className={line}><Mail className="size-4 shrink-0 text-red" /> {e}</a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

/** About page: founder and managing director, then the team */
export function Leadership() {
  if (!leaders.length && !team.length) return null;
  return (
    <section className="later [--hd:1555px] [--hm:1812px] py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {leaders.length > 0 && (
          <>
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>Our leadership</Eyebrow>
              <H2>The people behind Selmex.</H2>
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-3 sm:mt-14 sm:gap-6">
              {leaders.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.08} className="w-[calc(50%-0.375rem)] sm:w-[300px]">
                  <LeaderCard p={p} />
                </Reveal>
              ))}
            </div>
          </>
        )}
        {team.length > 0 && (
          <>
            <div className={`mx-auto max-w-2xl text-center ${leaders.length ? "mt-24 lg:mt-28" : ""}`}>
              <Eyebrow>Our team</Eyebrow>
              <H2>The faces of Selmex Industries.</H2>
              <Reveal>
                <p className="mt-5 text-lg leading-relaxed text-muted">
                  The people who run our sales, production and purchase, and the main reason for Selmex&apos;s growth.
                </p>
              </Reveal>
            </div>
            <div className="mt-12 grid gap-3 min-[560px]:grid-cols-2 sm:mt-14 sm:gap-4 lg:grid-cols-3">
              {team.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.06} className="h-full">
                  <StaffCard p={p} />
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

const btn = "inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-300";

/** Contact page: management first, then the sales team, with the company's call / WhatsApp / email */
export function SalesTeam() {
  if (!sales.length) return null;
  return (
    <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 lg:pt-28">
      {management.length > 0 && (
        <div className="mb-20 grid items-center gap-x-4 gap-y-10 border-b border-line pb-20 sm:grid-cols-2 lg:mb-24 lg:pb-24">
          <Reveal>
            <Eyebrow>Management</Eyebrow>
            <H2>{"Meet our Managing\u00a0Director."}</H2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
              For partnerships, bulk orders and export business, write directly to Nitish Gupta.
            </p>
          </Reveal>
          <div className="grid gap-4">
            {management.map((p) => (
              <Reveal key={p.name} delay={0.08}>
                <StaffCard p={p} contact />
              </Reveal>
            ))}
          </div>
        </div>
      )}
      <Reveal>
        <Eyebrow>Sales team</Eyebrow>
        <H2>Talk to our sales team.</H2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          Call, WhatsApp or email us and our sales team will get back to you with pricing and availability.
        </p>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {sales.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08} className="h-full">
            <StaffCard p={p} contact />
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.15}>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <a href={telHref(company.phone)} className={`${btn} bg-navy text-white hover:bg-navy-deep`}>
            <Phone className="size-4" /> {company.phone}
          </a>
          <a
            href={waHref("Hello Selmex, I have an enquiry.")}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn} border border-line bg-white text-navy hover:border-[#25D366] hover:text-[#128C4B]`}
          >
            <MessageCircle className="size-4" /> WhatsApp
          </a>
          <a href={`mailto:${company.email}`} className={`${btn} border border-line bg-white text-navy hover:border-navy`}>
            <Mail className="size-4" /> {company.email}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
