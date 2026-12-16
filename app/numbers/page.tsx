"use client";

import { useState } from "react";
import { ArrowLeft, ArrowLeftRight, Calculator } from "lucide-react";
import { germanToNumber, numberToGerman, numberToGermanParts } from "@/lib/german-numbers";

type Direction = "number-to-word" | "word-to-number";

export default function NumbersPage() {
  const [direction, setDirection] = useState<Direction>("number-to-word");
  const [input, setInput] = useState("");
  const result = (() => {
    if (!input.trim()) return { value: "", error: "" };
    try {
      return { value: direction === "number-to-word" ? numberToGerman(Number(input)) : String(germanToNumber(input)), error: "" };
    } catch (e) {
      return { value: "", error: e instanceof Error ? e.message : "Không thể chuyển đổi nội dung này." };
    }
  })();
  const converted = result.value;
  const error = result.error;

  const swapDirection = () => {
    setDirection((current) => current === "number-to-word" ? "word-to-number" : "number-to-word");
    setInput("");
  };

  return <main className="min-h-screen bg-[var(--color-base)] px-4 py-8 text-[var(--color-text)] sm:py-12">
    <div className="mx-auto max-w-3xl">
      <a href="/" className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#28563d] underline"><ArrowLeft size={18}/>Về bảng học</a>
      <section className="mt-7 rounded-2xl border border-[#dedfd7] bg-white p-5 shadow-sm sm:mt-10 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-widest text-[#365b45]">Deutsch · Zahlen</p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl">Đổi số ↔ chữ tiếng Đức</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#646b62]">Nhập số để xem cách viết bằng tiếng Đức, hoặc nhập số viết bằng chữ để đổi lại thành số.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
          <div><label htmlFor="number-input" className="mb-2 block text-sm font-semibold">{direction === "number-to-word" ? "Số dạng chữ số" : "Số viết bằng chữ tiếng Đức"}</label><input id="number-input" value={input} onChange={(e) => setInput(e.target.value)} inputMode={direction === "number-to-word" ? "numeric" : "text"} autoComplete="off" placeholder={direction === "number-to-word" ? "Ví dụ: 42" : "Ví dụ: zweiundvierzig"} className="h-12 w-full rounded-lg border border-[#9da69a] bg-white px-4 text-base text-[#20251e] placeholder:text-[#777d73] focus:border-[#28563d] focus:outline-none focus:ring-2 focus:ring-[#365b45]/20" /></div>
          <button type="button" onClick={swapDirection} aria-label="Đổi chiều chuyển đổi" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border-2 border-[#365b45] bg-white px-4 font-semibold text-[#294736] hover:bg-[#edf0e6]"><ArrowLeftRight size={18}/><span className="sm:hidden">Đổi chiều</span></button>
          <div><span className="mb-2 block text-sm font-semibold">{direction === "number-to-word" ? "Viết bằng tiếng Đức" : "Kết quả dạng số"}</span><output aria-live="polite" className="flex min-h-12 w-full items-center rounded-lg border border-[#cfd2c8] bg-[#f7f6f1] px-4 text-base font-semibold text-[#20251e]">{direction === "number-to-word" && input.trim() && Number.isSafeInteger(Number(input)) ? numberToGermanParts(Number(input)).map((part, i) => <span key={i} data-number-part={part.kind} className={part.kind === "hundreds" ? "text-[#365b45]" : "text-[#b34a3c]"}>{part.text}</span>) : converted || <span className="font-normal text-[#777d73]">Kết quả sẽ hiển thị ở đây</span>}</output></div>
        </div>
        {error && <p role="alert" className="mt-3 rounded-lg border border-[#b34a3c]/40 bg-[#b34a3c]/5 p-3 text-sm font-medium text-[#7e2c22]">{error}</p>}
        <div className="mt-6 rounded-xl bg-[#f7f6f1] p-4 text-sm leading-6 text-[#424940]"><p className="font-semibold">Ví dụ</p><ul className="mt-2 grid gap-x-5 gap-y-1 sm:grid-cols-2"><li>10–19 → <span lang="de">zehn, elf, zwölf, dreizehn … neunzehn</span></li><li>21 → <span lang="de">einundzwanzig</span></li><li>105 → <span lang="de">einhundertfünf</span></li><li>1.234 → <span lang="de">eintausendzweihundertvierunddreißig</span></li><li>-42 → <span lang="de">minus zweiundvierzig</span></li></ul></div>
        <p className="mt-4 text-xs leading-5 text-[#646b62]">Hỗ trợ số nguyên an toàn JavaScript và số viết bằng chữ với từ ghép tiếng Đức; số thập phân chưa hỗ trợ.</p>
      </section>
    </div>
  </main>;
}
