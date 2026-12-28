import { LessonList } from "../lesson-list";

export const metadata = { title: "الكلمات اليابانية" };

export default function WordsPage() {
  return <LessonList kind="words" />;
}
