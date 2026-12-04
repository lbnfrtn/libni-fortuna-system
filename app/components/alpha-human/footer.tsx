import Link from "next/link";
import Image from "next/image";
import { CHANNELS, SITE, TRAININGS } from "@/config/alpha-human";
import { IconInstagram, IconTikTok, IconYouTube } from "./icons";

export function Footer() {
  return (
    <footer className="ah-on-ink bg-ah-ink text-ah-cream">
      <div className="ah-wrap pt-20 pb-10 md:pt-24">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image
              src="/alphahuman/alpha-human-stacked-reversed.svg"
              alt="Alpha Human Training and Coaching"
              width={640}
              height={407}
              className="h-auto w-[150px]"
            />
          </div>

          <div>
            <p className="ah-eyebrow mb-5">Trainings</p>
            <ul className="space-y-3 text-[15px] text-[#d9d2c6]">
              {TRAININGS.map((t) => (
                <li key={t.slug}>
                  <Link href={t.href ?? `/alphahumantraining/apply?training=${t.slug}`} className="hover:text-ah-soft-gold">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="ah-eyebrow mb-5">Alpha Human</p>
            <ul className="space-y-3 text-[15px] text-[#d9d2c6]">
              <li><Link href="/alphahumantraining/about" className="hover:text-ah-soft-gold">About Libni</Link></li>
              <li><Link href="/alphahumantraining/apply" className="hover:text-ah-soft-gold">Apply or ask a question</Link></li>
              <li><a href={SITE.appUrl} className="hover:text-ah-soft-gold">Student login</a></li>
            </ul>
          </div>

          <div>
            <p className="ah-eyebrow mb-5">Follow Libni</p>
            <div className="flex gap-3">
              {[
                { href: CHANNELS.instagram, label: "Instagram", Icon: IconInstagram },
                { href: CHANNELS.tiktok, label: "TikTok", Icon: IconTikTok },
                { href: CHANNELS.youtube, label: "YouTube", Icon: IconYouTube },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Libni on ${label}`}
                  className="grid h-11 w-11 place-items-center border border-white/15 transition-colors hover:border-ah-soft-gold hover:text-ah-soft-gold"
                >
                  <Icon />
                </a>
              ))}
            </div>
            <a
              href={CHANNELS.personal}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-[15px] text-[#d9d2c6] hover:text-ah-soft-gold"
            >
              libni.co
            </a>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-white/10 pt-8 text-[13px] text-[#a99c8b] md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}</p>
          <p className="font-ah-display text-[11px] font-semibold uppercase tracking-[0.32em]">Training and Coaching</p>
        </div>
      </div>
    </footer>
  );
}
