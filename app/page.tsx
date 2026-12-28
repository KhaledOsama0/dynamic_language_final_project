import Image from "next/image";
import Link from "next/link";
import { BookOpen, MessagesSquare } from "lucide-react";
import { DailyWord } from "./daily-word";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <Image className="landscape" src="/fuji.webp" alt="جبل فوجي خلف بوابة يابانية وأزهار الكرز" width={1536} height={1024} preload unoptimized />
        <div className="container">
          <div className="intro">
            <p className="greeting"><span className="flag" aria-hidden="true" /> أهلًا بك في كوتوبا</p>
            <h1>
              تعلّم <span className="ink">اليابانية
                <svg viewBox="0 0 295 19" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 15C72 1 213 -2 287 8l-9 1 15 3C199 6 93 9 9 18l8-4z" />
                  <path d="M30 17Q159 0 290 15Q174 7 30 17" />
                </svg>
              </span>
              <br />خطوة بخطوة
            </h1>
            <p className="description">اكتشف كلمات وجمل يابانية من الحياة اليومية،<br className="desktop-break" /> مع النطق والمعنى بالعربية.</p>
            <div className="actions">
              <Link className="button primary" href="/words"><BookOpen />تعلّم الكلمات</Link>
              <Link className="button secondary" href="/phrases"><MessagesSquare />تعلّم الجمل</Link>
            </div>
          </div>
        </div>
      </section>
      <DailyWord />
    </main>
  );
}
