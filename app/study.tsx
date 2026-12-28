"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Bookmark, Languages, Volume2, X } from "lucide-react";
import { allLessons, type Lesson } from "./lessons";

type StudyState = {
  saved: string[];
  toggle: (id: string) => void;
  showSaved: () => void;
  showReading: (lesson: Lesson) => void;
};

const Study = createContext<StudyState | null>(null);
const storageKey = "kotoba.saved";

function useStudy() {
  const state = useContext(Study);
  if (!state) throw new Error("StudyProvider is missing");
  return state;
}

function loadSaved() {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return allLessons.filter(item => Array.isArray(ids) && ids.includes(item.id)).map(item => item.id);
  } catch {
    return [];
  }
}

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const [saved, setSaved] = useState<string[]>([]);
  const [temporary, setTemporary] = useState(false);
  const [reading, setReading] = useState<Lesson | null>(null);
  const savedDialog = useRef<HTMLDialogElement>(null);
  const readingDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const sync = () => setSaved(loadSaved());
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function toggle(id: string) {
    const next = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
    setSaved(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }

  function showReading(lesson: Lesson) {
    setReading(lesson);
    readingDialog.current?.showModal();
  }

  const showSaved = () => savedDialog.current?.showModal();

  return (
    <Study.Provider value={{ saved, toggle, showSaved, showReading }}>
      {children}
      <dialog ref={savedDialog} aria-labelledby="saved-title" onClick={closeOnBackdrop}>
        <div className="modal-content">
          <div className="modal-top">
            <h2 id="saved-title">محفوظاتي</h2>
            <button className="icon-button" aria-label="إغلاق" onClick={() => savedDialog.current?.close()}><X /></button>
          </div>
          {temporary && <p role="status">المتصفح يمنع التخزين. ستبقى محفوظاتك حتى تحديث الصفحة.</p>}
          {saved.length === 0 ? (
            <div className="empty">
              <Illustration art="fan" />
              <h3>لا توجد محفوظات بعد</h3>
              <p>اضغط على علامة الحفظ بجانب أي كلمة أو جملة لتجدها هنا.</p>
            </div>
          ) : (
            <ul className="saved-list">
              {allLessons.filter(item => saved.includes(item.id)).map(item => (
                <li key={item.id}>
                  <div>
                    <strong lang="ja" dir="ltr">{item.japanese}</strong>
                    <span dir="ltr">{item.romaji}</span>
                    <span>{item.meaning}</span>
                  </div>
                  <Controls lesson={item} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
      <dialog ref={readingDialog} className="reading" aria-labelledby="reading-title"
        onClick={closeOnBackdrop} onClose={() => setReading(null)}>
        <div className="modal-content">
          <div className="modal-top">
            <h2 id="reading-title">دليل النطق</h2>
            <button className="icon-button" aria-label="إغلاق" onClick={() => readingDialog.current?.close()}><X /></button>
          </div>
          {reading && <Pronunciation lesson={reading} />}
        </div>
      </dialog>
    </Study.Provider>
  );
}

function closeOnBackdrop(event: React.MouseEvent<HTMLDialogElement>) {
  if (event.target === event.currentTarget) event.currentTarget.close();
}

function Pronunciation({ lesson }: { lesson: Lesson }) {
  const [voice, setVoice] = useState<SpeechSynthesisVoice>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const speech = window.speechSynthesis;
    if (!speech) return;
    function findVoice() {
      setVoice(speech.getVoices().find(v => /^ja(-|_|$)/i.test(v.lang)));
    }
    findVoice();
    speech.addEventListener("voiceschanged", findVoice);
    return () => {
      speech.removeEventListener("voiceschanged", findVoice);
      speech.cancel();
    };
  }, []);

  function play() {
    if (!voice) return;
    const audio = new SpeechSynthesisUtterance(lesson.japanese);
    audio.lang = "ja-JP";
    audio.voice = voice;
    audio.rate = 0.85;
    audio.onerror = e => {
      if (e.error !== "interrupted" && e.error !== "canceled") setFailed(true);
    };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(audio);
  }

  return (
    <div className="reading-card">
      <Illustration art={lesson.art} />
      <strong lang="ja" dir="ltr">{lesson.japanese}</strong>
      <span lang="ja" dir="ltr">{lesson.reading}</span>
      <b dir="ltr">{lesson.romaji}</b>
      <p>النطق التقريبي بالعربية</p>
      <b>{lesson.arabic}</b>
      {voice && !failed && (
        <button className="button primary" onClick={play}><Volume2 />استمع للنطق</button>
      )}
      {failed && <p className="audio-note" role="status">تعذّر تشغيل الصوت الياباني في هذا المتصفح.</p>}
    </div>
  );
}

const links = [
  { path: "/", label: "الرئيسية" },
  { path: "/words", label: "الكلمات" },
  { path: "/phrases", label: "الجمل" },
];

export function Header() {
  const current = usePathname();
  const { saved, showSaved } = useStudy();
  return (
    <header>
      <div className="container header-row">
        <Link className="brand" href="/" aria-label="كوتوبا، الصفحة الرئيسية">
          <Image src="/icon.svg" alt="" width={46} height={46} unoptimized />
          <span>كوتوبا<small dir="ltr">KOTOBA</small></span>
        </Link>
        <nav aria-label="التنقل الرئيسي">
          {links.map(link => (
            <Link key={link.path} href={link.path} aria-current={current === link.path ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>
        <button className="library-button" onClick={showSaved} aria-haspopup="dialog">
          <Bookmark />محفوظاتي{saved.length > 0 && <span>{saved.length}</span>}
        </button>
      </div>
    </header>
  );
}

export function Illustration({ art }: { art: Lesson["art"] | "fan" }) {
  return <span aria-hidden="true" className={`art ${art}`} />;
}

export function Controls({ lesson }: { lesson: Lesson }) {
  const { saved, toggle, showReading } = useStudy();
  const active = saved.includes(lesson.id);
  const label = active ? "إزالة من المحفوظات" : "حفظ";
  return (
    <div className="controls">
      <button className="icon-button pronounce" onClick={() => showReading(lesson)}
        aria-label={`دليل النطق · ${lesson.romaji}`} title="دليل النطق" aria-haspopup="dialog">
        <Languages /><span>دليل النطق</span>
      </button>
      <button className="icon-button" onClick={() => toggle(lesson.id)}
        aria-label={`${label} · ${lesson.romaji}`} aria-pressed={active} title={label}>
        <Bookmark fill={active ? "currentColor" : "none"} />
      </button>
    </div>
  );
}
