import type { Metadata } from "next";
import { SitePage } from "@/app/components/Chrome";
import { EdFinal } from "@/app/components/Editorial";
import "./own-your-year.css";

// Own Your Year — an interactive full-year wall calendar (a digital product).
// SOLD ON PAYHIP, not through this site's own Xendit checkout (Libni's choice,
// Dec 2026). So this page only links out — it adds no offer, payment or email.
// PRICE is shown for display only and MUST match the Payhip listing below.
// If this ever becomes a native offer, move the price into config/offers.ts.
const PAYHIP_URL = "https://payhip.com/b/xCKn0";
const PRICE = "₱750";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
// Decorative sample blocks for the preview: [month index, left %, width %, colour index].
const BARS: [number, number, number, number][] = [
  [0, 55, 22, 0], [1, 10, 10, 2], [2, 70, 16, 4], [3, 40, 20, 1],
  [4, 8, 10, 3], [5, 2, 34, 3], [6, 60, 14, 5], [7, 78, 16, 0],
  [8, 30, 12, 1], [9, 55, 24, 4], [10, 12, 10, 2], [11, 40, 30, 0],
];
const BAR_VARS = ["var(--oy-b0)", "var(--oy-b1)", "var(--oy-b2)", "var(--oy-b3)", "var(--oy-b4)", "var(--oy-b5)"];

const FEATURES: [string, string, string][] = [
  ["🗓️", "Your whole year, at a glance", "All twelve months on one screen — the view your mind actually wants."],
  ["🖱️", "Drag to plan", "Drag across a run of days for a trip or a whole season; click one day for a quick note."],
  ["🎨", "Colour-code your life", "Work, rest, family, you — give each its own colour and watch the balance appear."],
  ["✦", "Stickers &amp; your word", "Stamp your days with little markers, and name the word your year is about."],
  ["🎌", "Your holidays, built in", "Switch on Philippine holidays — or your country&rsquo;s — in one tap."],
  ["🖼️", "Make it your wallpaper", "Export a clean image and let your whole year greet you every morning."],
];

const FAQ: [string, string][] = [
  ["How do I open it after I buy?", "You&rsquo;ll get a single file. Double-click it and it opens in your browser — no app, no login, no learning curve."],
  ["Does it work offline?", "Yes, completely. Once it&rsquo;s on your computer, every feature works with no internet — including the wallpaper export."],
  ["Will my plans be saved?", "Yes. Your calendar saves itself in the browser you open it in, and the back-up and restore buttons let you carry your year to another device."],
  ["Can I use it for more than one year?", "Of course. Switch years with the arrows, and each year keeps its own events, stickers and word."],
];

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_BASE_URL || "https://libni.co"),
  title: "Own Your Year · A digital year-planner · Libni Fortuna",
  description:
    "Your entire year on one screen — so you can stop living inside the week and start shaping the whole thing on purpose. An interactive year-planner by Libni Fortuna.",
  openGraph: {
    title: "Own Your Year — a digital year-planner by Libni Fortuna",
    description: "Your entire year on one screen, so you can shape it on purpose.",
  },
};

export default function OwnYourYearPage() {
  return (
    <SitePage bare>
      <div className="oy">
        {/* 01 — HERO */}
        <section className="oy-hero">
          <div className="ed-wrap oy-hero-grid">
            <div className="oy-hero-copy">
              <p className="ed-eyebrow">A year-planner for intentional living</p>
              <h1 className="oy-title">Own <em>Your Year</em></h1>
              <span className="oy-rule" aria-hidden />
              <p className="oy-lede">
                Your entire year on one screen — so you can stop living inside the week and start shaping the whole thing on purpose.
              </p>
              <div className="oy-buy">
                <a className="ed-btn ed-btn-solid" href={PAYHIP_URL} target="_blank" rel="noreferrer">Get it for {PRICE}</a>
                <span className="oy-note">one-time · yours forever</span>
              </div>
              <ul className="oy-facts">
                <li><b>12</b>months, one screen</li>
                <li><b>&infin;</b>any year, yours to keep</li>
                <li><b>0</b>apps · works offline</li>
              </ul>
            </div>

            <div className="oy-preview" aria-hidden>
              <div className="oy-pv-title">Own Your Year</div>
              <div className="oy-pv-year">2027</div>
              <div className="oy-mini">
                {MONTHS.map((m, i) => (
                  <div key={m} style={{ display: "contents" }}>
                    <div className="oy-ml">{m}</div>
                    <div className="oy-mr">
                      {BARS.filter((b) => b[0] === i).map((b, j) => (
                        <span key={j} className="oy-bar" style={{ left: `${b[1]}%`, width: `${b[2]}%`, background: BAR_VARS[b[3]] }} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 02 — THE ZOOM-OUT */}
        <section className="ed-sec ed-linen">
          <div className="ed-wrap oy-narr">
            <p className="ed-eyebrow">Why this exists</p>
            <h2 className="oy-h2" style={{ margin: "12px 0 28px" }}>You keep living inside the week.</h2>
            <p className="oy-p">
              Monday to Monday, task to task, head down — and then somehow it&rsquo;s November, and you&rsquo;re wondering where the year went, and whether any of it was <span className="oy-em">yours</span>.
            </p>
            <p className="oy-p">
              This is the zoom-out. One screen. Twelve months. Your whole year laid out in front of you, so you can finally see its shape — the trips, the launches, the rest you keep promising yourself, the season you want to go slow.
            </p>
            <p className="oy-p">You&rsquo;re not chasing the year anymore. You&rsquo;re <span className="oy-em">holding</span> it.</p>
          </div>
        </section>

        {/* 03 — WHAT'S INSIDE */}
        <section className="ed-sec ed-ivory">
          <div className="ed-wrap">
            <div className="oy-head">
              <p className="ed-eyebrow">What&rsquo;s inside</p>
              <h2 className="oy-h2">Simple enough to open and just use.</h2>
            </div>
            <div className="oy-features">
              {FEATURES.map(([ico, title, body]) => (
                <div key={title} className="oy-feat ed-reveal">
                  <div className="oy-ico" aria-hidden>{ico}</div>
                  <h3 dangerouslySetInnerHTML={{ __html: title }} />
                  <p dangerouslySetInnerHTML={{ __html: body }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04 — GET IT */}
        <section className="ed-sec ed-linen" id="get">
          <div className="ed-wrap oy-get-grid">
            <div className="oy-get-copy ed-reveal">
              <p className="ed-eyebrow">Get your year</p>
              <h2 className="oy-h2">One calendar. <em>One year held on purpose.</em></h2>
              <div className="oy-price"><b>{PRICE}</b><span>one-time · yours forever</span></div>
              <ul className="oy-includes">
                <li>The full interactive year-planner — one file, no app</li>
                <li>Drag-to-plan events, stickers and your word for the year</li>
                <li>Your country&rsquo;s holidays, and a one-click wallpaper export</li>
                <li>Use it for any year, on any computer — even offline</li>
              </ul>
            </div>
            <div className="oy-card ed-reveal" style={{ transitionDelay: ".1s" }}>
              <p className="oy-k">Own Your Year</p>
              <h3>See your whole year, and shape it on purpose.</h3>
              <a className="ed-btn ed-btn-solid" href={PAYHIP_URL} target="_blank" rel="noreferrer" style={{ width: "100%" }}>Buy &amp; download — {PRICE}</a>
              <p className="oy-sub">Secure checkout · GCash, cards &amp; more</p>
            </div>
          </div>
        </section>

        {/* 05 — FAQ */}
        <section className="ed-sec ed-ivory">
          <div className="ed-wrap ed-split ed-split-top ed-reveal">
            <div className="ed-c4">
              <p className="ed-eyebrow">Good to know</p>
              <h2 className="oy-h2" style={{ fontSize: "clamp(24px,2.6vw,34px)" }}>A few things you might be wondering.</h2>
            </div>
            <div className="ed-off1 ed-faq">
              {FAQ.map(([q, a]) => (
                <details key={q}><summary>{q}</summary><p className="ed-faq-a" dangerouslySetInnerHTML={{ __html: a }} /></details>
              ))}
            </div>
          </div>
        </section>

        <EdFinal
          title="Stop chasing the year."
          gold="Hold it."
          ctas={[{ label: `Get it for ${PRICE}`, href: PAYHIP_URL, variant: "solid", external: true }]}
        />
      </div>
    </SitePage>
  );
}
