import type { Metadata } from "next";
import { SitePage } from "@/app/components/Chrome";
import { EdFinal } from "@/app/components/Editorial";
import "./own-your-year.css";
import Peek from "./Peek";

// Own Your Year — an interactive full-year wall calendar (a digital product).
// SOLD ON PAYHIP, not through this site's own Xendit checkout (Libni's choice,
// Dec 2026). So this page only links out — it adds no offer, payment or email.
// Payhip emails every buyer a receipt with their download: a one-page PDF holding the
// private planner link (public/ownyouryear-app/<random>/ — never link it anywhere public).
// PRICE is shown for display only and MUST match the Payhip listing below.
// If this ever becomes a native offer, move the price into config/offers.ts.
const PAYHIP_URL = "https://payhip.com/b/xCKn0";
const PRICE = "₱750";

const IMG_DESKTOP = "/photos/own-your-year/planner-desktop.jpg";
const IMG_PHONE = "/photos/own-your-year/planner-phone.jpg";
const USES: [string, string][] = [
  ["The big things", "Trips, launches, retreats, the course you keep putting off — see where they fit before the year fills up."],
  ["Your rest", "Block whole seasons to slow down, so rest stops being whatever is left over."],
  ["Your people", "Birthdays, anniversaries, date nights, book club. The moments that matter, never forgotten."],
  ["Your word", "Name the one word your year is about, and keep it at the top where you'll see it every day."],
];

const STEPS: [string, string][] = [
  ["Get it", "One-time payment through a secure checkout. Your private planner link arrives instantly, and in your inbox too."],
  ["Open it", "Tap your link and it opens in your browser. On your phone, add it to your home screen like an app. No account, no learning curve."],
  ["Fill your year", "Write your vision, build your board, then drag across days to plan. It saves itself as you go."],
];

const FEATURES: [string, string, string][] = [
  ["🗓️", "Your whole year, at a glance", "All twelve months on one screen — the view your mind actually wants."],
  ["✨", "Your vision for the year", "Guided prompts to name what you want this year, and goals you get to tick off as they happen."],
  ["🖼️", "A vision board, built in", "Add your own photos and the words that light you up — your year, made visible."],
  ["📋", "Month-by-month summary", "Every plan and holiday listed per month, with a focus for each one. Tap any plan to change it."],
  ["🖱️", "Drag to plan", "Drag across a run of days for a trip or a whole season; tap one day for a quick note."],
  ["🎨", "Colour-code your life", "Work, rest, family, you — give each its own colour and watch the balance appear."],
  ["✦", "Stickers and your word", "Stamp your days with little markers, and name the word your year is about."],
  ["🎌", "Your holidays, built in", "Switch on Philippine holidays — or your country's — in one tap."],
  ["🌅", "Make it your wallpaper", "Export a clean image and let your whole year greet you every morning."],
];

const FAQ: [string, string][] = [
  ["Is this a subscription?", "No. You pay once and it's yours to keep — for this year and every year after."],
  ["How do I get it after I pay?", "Right after you pay you get your private planner link, and it's emailed to you too so you can come back to it anytime."],
  ["Will it work on my phone?", "Yes. On your phone and iPad it becomes a tap-friendly month view. On a laptop you see the whole year at once."],
  ["Do I need an app?", "No app, no account. It opens in Safari or Chrome, and you can add it to your home screen so it feels like one."],
  ["Will my plans be saved?", "Yes, and it syncs. Enter the key from your purchase email once on each device, and your phone, iPad and laptop all show the same year."],
  ["Can I use it for more than one year?", "Of course. Switch years with the arrows, and each year keeps its own plans, stickers and word."],
  ["What if I need help?", "Send me a message on Instagram at @libnifortuna and I'll help you get set up."],
];

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_BASE_URL || "https://libni.co"),
  title: "Own Your Year · A digital year-planner · Libni Fortuna",
  description:
    "Your entire year on one screen — so you can stop living inside the week and start shaping the whole thing on purpose. Works on phone, iPad and laptop. One-time purchase.",
  openGraph: {
    title: "Own Your Year — a digital year-planner by Libni Fortuna",
    description: "Your entire year on one screen, so you can shape it on purpose.",
    images: [{ url: IMG_DESKTOP, width: 1600, height: 1086 }],
  },
};

function BuyButton({ label, wide }: { label: string; wide?: boolean }) {
  return (
    <a className="ed-btn ed-btn-solid" href={PAYHIP_URL} target="_blank" rel="noreferrer" style={wide ? { width: "100%" } : undefined}>
      {label}
    </a>
  );
}

export default function OwnYourYearPage() {
  return (
    <SitePage bare>
      <div className="oy">
        {/* 01 — HERO */}
        <section className="oy-hero">
          <div className="ed-wrap oy-hero-grid">
            <div>
              <p className="ed-eyebrow">A digital year-planner for intentional living</p>
              <h1 className="oy-title">Own <em>Your Year</em></h1>
              <p className="oy-lede">
                See your whole year on one screen — the trips, the launches, the rest, the people — and shape it on purpose instead of letting it happen to you.
              </p>
              <div className="oy-buy">
                <BuyButton label={`Get it for ${PRICE}`} />
                <a className="oy-try-link" href="#inside">See what&rsquo;s inside ↓</a>
              </div>
              <ul className="oy-assure">
                <li>Instant access</li>
                <li>Phone, iPad &amp; laptop</li>
                <li>No app, no subscription</li>
              </ul>
            </div>

            <div className="oy-devices">
              <div className="oy-laptop">
                <img src={IMG_DESKTOP} alt="The Own Your Year planner showing a full year of plans on a laptop" width={1600} height={1086} />
              </div>
              <div className="oy-laptop-base" aria-hidden />
              <div className="oy-phone">
                <img src={IMG_PHONE} alt="The planner's month view on a phone" width={640} height={1136} />
              </div>
              <span className="oy-tag oy-tag-1" aria-hidden>✈️ Siargao family trip</span>
              <span className="oy-tag oy-tag-2" aria-hidden>🌙 Rest season</span>
            </div>
          </div>
        </section>

        {/* 02 — A PEEK INSIDE (pictures only, no free trial) */}
        <section className="ed-sec ed-ivory" id="inside">
          <div className="ed-wrap">
            <div className="oy-head">
              <p className="ed-eyebrow">A peek inside</p>
              <h2 className="oy-h2">More than a calendar. <em>A home for your whole year.</em></h2>
              <p className="oy-p">Four spaces that work together: your plans, your vision, your vision board and your months.</p>
            </div>
            <Peek />
            <div className="oy-try-cta">
              <BuyButton label={`Get the full planner — ${PRICE}`} />
              <span className="oy-note">one-time · instant access · yours to keep</span>
            </div>
          </div>
        </section>

        {/* 03 — CREDIBILITY */}
        <div className="oy-cred">
          Made by <b>Libni Fortuna</b><span>·</span>TEDx speaker<span>·</span>1,000+ people guided back to themselves
        </div>

        {/* 03 — THE ZOOM-OUT */}
        <section className="ed-sec ed-linen">
          <div className="ed-wrap oy-narr">
            <p className="ed-eyebrow">Why this exists</p>
            <h2 className="oy-h2" style={{ margin: "12px 0 28px" }}>You keep living inside the week.</h2>
            <p className="oy-p">
              Monday to Monday, task to task, head down — and then somehow it&rsquo;s November, and you&rsquo;re wondering where the year went, and whether any of it was <span className="oy-em">yours</span>.
            </p>
            <p className="oy-p">
              This is the zoom-out. One screen. Twelve months. Your whole year in front of you, so you can finally see its shape and choose what goes in it.
            </p>
            <p className="oy-p">You&rsquo;re not chasing the year anymore. You&rsquo;re <span className="oy-em">holding</span> it.</p>
          </div>
        </section>

        {/* 03b — VISION BOARD HIGHLIGHT */}
        <section className="ed-sec ed-ivory">
          <div className="ed-wrap oy-vb">
            <div className="oy-vb-img">
              <img src="/photos/own-your-year/peek-board-phone.jpg" alt="The built-in vision board on a phone" width={640} height={1107} />
            </div>
            <div>
              <p className="ed-eyebrow">Yes, there&rsquo;s a vision board</p>
              <h2 className="oy-h2" style={{ margin: "12px 0 22px" }}>See the dream. <em>Then plan it in.</em></h2>
              <p className="oy-p">
                Most vision boards end up in a drawer. This one lives right beside your calendar, so the life you&rsquo;re calling in is never more than a tap away.
              </p>
              <ul className="oy-vb-list">
                <li>Add your own photos, straight from your phone or laptop</li>
                <li>Add the words and lines that light you up, in your colours</li>
                <li>Guided prompts to help you name what you want this year</li>
                <li>Save it as an image and make it your lock screen</li>
              </ul>
              <BuyButton label={`Start my vision board — ${PRICE}`} />
            </div>
          </div>
        </section>

        {/* 04 — SEE IT */}
        <section className="ed-sec ed-ivory">
          <div className="ed-wrap">
            <div className="oy-head">
              <p className="ed-eyebrow">See your year like this</p>
              <h2 className="oy-h2">Everything that matters, <em>all in one view.</em></h2>
              <p className="oy-p">This is what a year looks like when you plan it on purpose.</p>
            </div>
            <div className="oy-show-img ed-reveal">
              <img src={IMG_DESKTOP} alt="A full year planned in Own Your Year — trips, launches, rest seasons and family dates" loading="lazy" width={1600} height={1086} />
            </div>
            <div className="oy-uses">
              {USES.map(([t, d]) => (
                <div key={t} className="oy-use ed-reveal">
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
            <div className="oy-buy" style={{ justifyContent: "center", marginTop: 40 }}>
              <BuyButton label={`Plan my year — ${PRICE}`} />
            </div>
          </div>
        </section>

        {/* 05 — HOW IT WORKS */}
        <section className="ed-sec ed-linen">
          <div className="ed-wrap">
            <div className="oy-head">
              <p className="ed-eyebrow">How it works</p>
              <h2 className="oy-h2">Three steps. <em>Five minutes.</em></h2>
            </div>
            <ol className="oy-steps">
              {STEPS.map(([t, d], i) => (
                <li key={t} className="oy-step ed-reveal">
                  <span className="oy-step-n">{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 06 — EVERYWHERE */}
        <section className="ed-sec ed-ivory">
          <div className="ed-wrap oy-every">
            <div className="oy-every-phone ed-reveal">
              <img src={IMG_PHONE} alt="Own Your Year month view on a phone" loading="lazy" width={640} height={1136} />
            </div>
            <div className="ed-reveal">
              <p className="ed-eyebrow">Works wherever you are</p>
              <h2 className="oy-h2">Your year, <em>in your pocket too.</em></h2>
              <ul className="oy-devs">
                <li><b>Phone</b> — a tap-friendly month view. Tap any day to add a plan.</li>
                <li><b>iPad</b> — a roomy month view that&rsquo;s a joy to fill in.</li>
                <li><b>Laptop</b> — your whole year at a glance, on one screen.</li>
                <li><b>Home screen</b> — add it to your phone like an app, one tap away.</li>
                <li><b>Always in sync</b> — plan on your laptop, check it on your phone. Same year, everywhere.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 07 — WHAT'S INSIDE */}
        <section className="ed-sec ed-linen">
          <div className="ed-wrap">
            <div className="oy-head">
              <p className="ed-eyebrow">What&rsquo;s inside</p>
              <h2 className="oy-h2">Simple enough to open and just use.</h2>
            </div>
            <div className="oy-features">
              {FEATURES.map(([ico, title, body]) => (
                <div key={title} className="oy-feat ed-reveal">
                  <div className="oy-ico" aria-hidden>{ico}</div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 08 — GET IT */}
        <section className="ed-sec ed-ivory" id="get">
          <div className="ed-wrap oy-get-grid">
            <div className="ed-reveal">
              <p className="ed-eyebrow">Get your year</p>
              <h2 className="oy-h2">One calendar. <em>One year held on purpose.</em></h2>
              <div className="oy-price"><b>{PRICE}</b><span>one-time · yours forever</span></div>
              <ul className="oy-includes">
                <li>The full interactive year-planner — your own private link, no app</li>
                <li>Phone, iPad and laptop views</li>
                <li>A built-in vision board for your photos and words</li>
                <li>Guided vision prompts and a month-by-month summary</li>
                <li>Drag-to-plan events, colours, stickers and your word for the year</li>
                <li>Your country&rsquo;s holidays and a one-click wallpaper export</li>
                <li>Use it for any year — 2027 and every year after</li>
              </ul>
            </div>
            <div className="oy-card ed-reveal" style={{ transitionDelay: ".1s" }}>
              <img src={IMG_DESKTOP} alt="" loading="lazy" width={1600} height={1086} />
              <p className="oy-k">Own Your Year</p>
              <h3>See your whole year, and shape it on purpose.</h3>
              <BuyButton label={`Buy now — ${PRICE}`} wide />
              <p className="oy-sub">Secure checkout · GCash, cards &amp; more<br />Instant access — your link also comes to your inbox</p>
            </div>
          </div>
        </section>

        {/* 09 — FAQ */}
        <section className="ed-sec ed-linen">
          <div className="ed-wrap ed-split ed-split-top ed-reveal">
            <div className="ed-c4">
              <p className="ed-eyebrow">Good to know</p>
              <h2 className="oy-h2" style={{ fontSize: "clamp(24px,2.6vw,34px)" }}>A few things you might be wondering.</h2>
            </div>
            <div className="ed-off1 ed-faq">
              {FAQ.map(([q, a]) => (
                <details key={q}><summary>{q}</summary><p className="ed-faq-a">{a}</p></details>
              ))}
            </div>
          </div>
        </section>

        <EdFinal
          title="Stop chasing the year."
          gold="Hold it."
          ctas={[{ label: `Get it for ${PRICE}`, href: PAYHIP_URL, variant: "gold", external: true }]}
        />

        {/* Sticky buy bar — phones and small tablets only */}
        <div className="oy-sticky">
          <span>Own Your Year · <b>{PRICE}</b></span>
          <BuyButton label="Get it" />
        </div>
      </div>
    </SitePage>
  );
}
