"use client";

import { useState } from "react";

// A look inside the planner's four tabs: still pictures only, cropped and faded,
// so visitors see enough to want it without getting the planner for free.
const TABS = [
  {
    key: "cal",
    label: "🗓️ Calendar",
    img: "/photos/own-your-year/planner-desktop.jpg",
    w: 1600,
    h: 1086,
    title: "Your whole year, on one screen",
    body: "Drag across days to plan trips, launches and rest seasons. Colour-code your life and watch the balance appear.",
  },
  {
    key: "vision",
    label: "✦ Vision",
    img: "/photos/own-your-year/peek-vision.jpg",
    w: 1600,
    h: 607,
    title: "Name what you want this year",
    body: "Guided prompts help you write the year you're calling in, from how you want to feel to the goals you'll tick off as they happen.",
  },
  {
    key: "board",
    label: "🖼️ Vision Board",
    img: "/photos/own-your-year/peek-board.jpg",
    w: 1600,
    h: 860,
    title: "Your vision board, built in",
    body: "Add your own photos and the words that light you up. Your dreams live right beside your plans, so you see them every day.",
  },
  {
    key: "monthly",
    label: "📋 Monthly",
    img: "/photos/own-your-year/peek-monthly.jpg",
    w: 1600,
    h: 659,
    title: "Every month, at a glance",
    body: "Your plans and holidays gather themselves into a summary for each month, each with a focus to come back to.",
  },
];

export default function Peek() {
  const [on, setOn] = useState("board");
  const t = TABS.find((x) => x.key === on) ?? TABS[0];
  return (
    <div className="oy-peek">
      <div className="oy-peek-tabs" role="tablist">
        {TABS.map((x) => (
          <button
            key={x.key}
            role="tab"
            aria-selected={x.key === on}
            className={x.key === on ? "on" : ""}
            onClick={() => setOn(x.key)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className="oy-peek-copy">
        <h3>{t.title}</h3>
        <p>{t.body}</p>
      </div>
      <div className="oy-peek-shot">
        <img key={t.key} src={t.img} alt={`A look inside: ${t.title}`} width={t.w} height={t.h} />
        <span className="oy-peek-more">✦ The rest is waiting inside</span>
      </div>
    </div>
  );
}
