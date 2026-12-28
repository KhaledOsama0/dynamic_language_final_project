"use client";

import { useEffect, useState } from "react";
import { Sunrise } from "lucide-react";
import { words } from "./lessons";
import { Controls, Illustration } from "./study";

function today() {
  const date = new Date();
  // Use a calendar day so daylight saving doesn't move the rollover.
  const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
  return day % words.length;
}

export function DailyWord() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    setIndex(today());
    const timer = window.setInterval(() => setIndex(today()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  const word = words[index];
  return (
    <section className="container daily" aria-labelledby="daily-title">
      <div className="daily-heading">
        <Sunrise aria-hidden="true" />
        <h2 id="daily-title">كلمة اليوم</h2>
      </div>
      <div className="daily-lesson">
        <Illustration art={word.art} />
        <div className="daily-term">
          <strong lang="ja" dir="ltr">{word.japanese}</strong>
          <span dir="ltr">{word.romaji}</span>
        </div>
        <span className="daily-meaning">{word.meaning}</span>
      </div>
      <Controls lesson={word} />
    </section>
  );
}
