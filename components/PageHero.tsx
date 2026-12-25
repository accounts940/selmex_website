import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import ParallaxLayer from "./ParallaxLayer";

export default function PageHero({
  eyebrow,
  title,
  text,
  image,
  soft = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  text: string;
  image: string;
  /** lighter overlay for bright artwork (e.g. the product collage), kept dark on phones for legibility */
  soft?: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep pb-20 pt-44 text-white sm:pt-48">
      <ParallaxLayer className="-z-20">
        <Image src={image} alt="" fill priority sizes="100vw" className={`object-cover ${soft ? "object-right" : ""}`} />
      </ParallaxLayer>
      <div
        className={`absolute inset-0 -z-10 ${
          soft
            ? "bg-navy-deep/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-navy-deep lg:via-navy-deep/65 lg:to-transparent"
            : "bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy-deep/50"
        }`}
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal now>
          <nav className="flex items-center gap-2 text-sm text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="size-3.5" />
            <span className="text-white">{eyebrow}</span>
          </nav>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] sm:text-6xl text-balance">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{text}</p>
        </Reveal>
      </div>
    </section>
  );
}
