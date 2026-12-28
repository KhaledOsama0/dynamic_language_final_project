"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Eye, EyeOff, MessagesSquare } from "lucide-react";
import { phrases, words } from "./lessons";
import { Controls, Illustration } from "./study";

export function LessonList({ kind }: { kind: "words" | "phrases" }) {
  const isWords = kind === "words";
  const items = isWords ? words : phrases;
  const [practice, setPractice] = useState(false);
  const [revealed, setRevealed] = useState<string[]>([]);

  function togglePractice() {
    setRevealed([]);
    setPractice(!practice);
  }

  return (
    <main className={`container lesson-page ${kind}`}>
      <div className="lesson-header">
        <div>
          <h1>
            {isWords ? <BookOpen /> : <MessagesSquare />}
            {isWords ? "الكلمات اليابانية" : "الجمل اليابانية"}
          </h1>
          <p>{isWords ? "خمس كلمات من الحياة اليومية. تعرّف على نطقها ومعانيها." : "شاهد كيف تستخدم الكلمات الخمس في جمل يابانية قصيرة."}</p>
        </div>
        <button className="button practice" onClick={togglePractice} aria-pressed={practice}>
          {practice ? <Eye /> : <EyeOff />}{practice ? "إظهار المعاني" : "إخفاء المعاني"}
        </button>
      </div>
      <ul className="lessons">
        {items.map((item, index) => {
          const hidden = practice && !revealed.includes(item.id);
          return (
            <li key={item.id}>
              {hidden ? (
                <span className="question-number" aria-hidden="true">{index + 1}</span>
              ) : (
                <Illustration art={item.art} />
              )}
              <div className="term">
                <strong lang="ja" dir="ltr">{item.japanese}</strong>
                <span dir="ltr">{item.romaji}</span>
              </div>
              <div className="translation">
                {hidden ? (
                  <button className="reveal" onClick={() => setRevealed([...revealed, item.id])}>
                    أظهر المعنى
                  </button>
                ) : item.meaning}
              </div>
              <Controls lesson={item} />
            </li>
          );
        })}
      </ul>
      <div className="lesson-footer">
        <Link href={isWords ? "/phrases" : "/words"}>
          {isWords ? "تعلّم الجمل" : "راجع الكلمات"}<ArrowLeft />
        </Link>
      </div>
    </main>
  );
}
