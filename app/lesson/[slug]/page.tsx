import { notFound } from "next/navigation";
import { lessonDetails, lessons } from "@/lib/course";
import LessonClient from "./lesson-client";

export function generateStaticParams() {
  return lessons.map(({ slug }) => ({ slug }));
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lesson = lessons.find((item) => item.slug === slug);
  const details = lessonDetails[slug];
  if (!lesson || !details) notFound();
  return <LessonClient lesson={lesson} details={details} />;
}
