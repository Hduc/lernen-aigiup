"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { ArrowLeft, Volume2, Plus, Pencil, Trash2, Upload, Download } from "lucide-react";
import { pb } from "@/lib/pb";
import { vocabulary as sampleVocabulary, levels, type Level } from "@/lib/vocabulary";
import { parseVocabularyCsv } from "@/lib/vocabulary-csv";

const adminEmail = "nghoangducit@gmail.com";

export default function VocabularyPage() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<"ALL" | Level>("ALL");
  const [speechAvailable, setSpeechAvailable] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [items, setItems] = useState(sampleVocabulary.map((item) => ({ ...item, translation: item.vietnamese, published: true })));
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState({ german: "", translation: "", example: "", level: "A0" as Level, published: true });
  const [adminMessage, setAdminMessage] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const isAdmin = userEmail.toLowerCase() === adminEmail;
  useEffect(() => {
    const sync = () => setUserEmail(pb.authStore.isValid ? String(pb.authStore.record?.email ?? "") : "");
    sync();
    return pb.authStore.onChange(sync, true);
  }, []);
  useEffect(() => {
    let active = true;
    pb.collection("vocabulary").getFullList({ sort: "german" }).then((records) => {
      if (active && records.length) setItems(records.map((record) => ({ id: record.id, german: record.german, vietnamese: record.translation, translation: record.translation, example: record.example ?? "", exampleVi: "", level: record.level, published: record.published, article: undefined })));
    }).catch(() => {});
    return () => { active = false; };
  }, []);
  const deferredQuery = useDeferredValue(query.trim().toLocaleLowerCase());
  const results = useMemo(() => items.filter((item) =>
    (level === "ALL" || item.level === level) &&
    (isAdmin || item.published) &&
    (!deferredQuery || item.german.toLocaleLowerCase().includes(deferredQuery) || item.translation.toLocaleLowerCase().includes(deferredQuery))
  ), [deferredQuery, items, isAdmin, level]);

  async function saveVocabulary(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAdminMessage("");
    try {
      const payload = { german: form.german.trim(), translation: form.translation.trim(), example: form.example.trim(), level: form.level, published: form.published };
      const record = editing ? await pb.collection("vocabulary").update(editing, payload) : await pb.collection("vocabulary").create(payload);
      setItems((current) => editing ? current.map((item) => item.id === editing ? { ...item, ...payload, vietnamese: payload.translation } : item) : [...current, { id: record.id, ...payload, vietnamese: payload.translation, exampleVi: "" }]);
      setForm({ german: "", translation: "", example: "", level: "A0", published: true });
      setEditing(null);
      setAdminMessage("Đã lưu từ vựng.");
    } catch (e) { setAdminMessage(e instanceof Error ? e.message : "Không lưu được dữ liệu."); }
  }
  async function deleteVocabulary(id: string) {
    if (!window.confirm("Xóa từ vựng này? Thao tác không thể hoàn tác.")) return;
    setDeletingId(id);
    try { await pb.collection("vocabulary").delete(id); setItems((current) => current.filter((item) => item.id !== id)); setAdminMessage("Đã xóa từ vựng."); }
    catch (e) { setAdminMessage(e instanceof Error ? e.message : "Không xóa được dữ liệu."); }
    finally { setDeletingId(null); }
  }
  async function importVocabulary(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setAdminMessage("");
    try {
      if (!file.name.toLowerCase().endsWith(".csv")) throw new Error("Chỉ nhận tệp CSV.");
      const rows = parseVocabularyCsv(await file.text());
      for (let i = 0; i < rows.length; i += 100) await pb.collection("vocabulary").create(rows.slice(i, i + 100));
      const refreshed = await pb.collection("vocabulary").getFullList({ sort: "german" });
      setItems(refreshed.map((record) => ({ id: record.id, german: record.german, vietnamese: record.translation, translation: record.translation, example: record.example ?? "", exampleVi: "", level: record.level, published: record.published })));
      setAdminMessage(`Đã nhập ${rows.length} từ.`);
    } catch (e) { setAdminMessage(e instanceof Error ? e.message : "Không nhập được tệp CSV."); }
    finally { event.target.value = ""; }
  }
  const speak = (word: string) => {
    if (!("speechSynthesis" in window)) {
      setSpeechAvailable(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "de-DE";
    utterance.rate = 0.88;
    window.speechSynthesis.speak(utterance);
  };

  return <main className="min-h-screen bg-[var(--color-base)] pb-24 text-[var(--color-text)] md:pb-10">
    <header className="sticky top-0 z-30 border-b border-[#dedfd7] bg-[#fbfaf7]/95 backdrop-blur"><div className="mx-auto flex h-16 max-w-[960px] items-center gap-4 px-4 sm:px-6"><a href="/" aria-label="Về bảng học" className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-[#f0f0e9]"><ArrowLeft size={20}/></a><div><p className="text-xs text-[#646b62]">Deutsch Lernen</p><h1 className="font-serif text-xl">Từ vựng</h1></div></div></header>
    <div className="mx-auto max-w-[960px] px-4 py-6 sm:px-6 sm:py-10">
      {isAdmin && <section className="mb-5 rounded-2xl border-2 border-[#365b45] bg-white p-5 sm:p-7"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-widest text-[#365b45]">Quản trị từ vựng</p><h2 className="mt-1 font-serif text-2xl">Thêm, sửa, nhập hàng loạt</h2></div><label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border-2 border-[#365b45] bg-white px-4 font-semibold text-[#294736] hover:bg-[#edf0e6]"><Upload size={18}/>Import CSV<input type="file" accept=".csv,text/csv" onChange={importVocabulary} className="sr-only"/></label></div><form onSubmit={saveVocabulary} className="mt-5 grid gap-3 sm:grid-cols-2"><label className="text-sm font-semibold">Từ tiếng Đức<input required maxLength={160} value={form.german} onChange={(e) => setForm({ ...form, german: e.target.value })} className="mt-1 h-11 w-full rounded-lg border border-[#9da69a] px-3 font-normal"/></label><label className="text-sm font-semibold">Nghĩa tiếng Việt<input required maxLength={300} value={form.translation} onChange={(e) => setForm({ ...form, translation: e.target.value })} className="mt-1 h-11 w-full rounded-lg border border-[#9da69a] px-3 font-normal"/></label><label className="text-sm font-semibold">Câu ví dụ<input maxLength={500} value={form.example} onChange={(e) => setForm({ ...form, example: e.target.value })} className="mt-1 h-11 w-full rounded-lg border border-[#9da69a] px-3 font-normal"/></label><label className="text-sm font-semibold">Cấp độ<select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value as Level })} className="mt-1 h-11 w-full rounded-lg border border-[#9da69a] bg-white px-3 font-normal">{levels.map((item) => <option key={item} value={item}>{item}</option>)}</select></label><label className="flex min-h-10 items-center gap-2 text-sm font-medium"><input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })}/>Hiển thị công khai</label><button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#365b45] px-4 font-semibold text-white hover:bg-[#294736]">{editing ? <Pencil size={16}/> : <Plus size={18}/>} {editing ? "Lưu thay đổi" : "Thêm từ"}</button></form><div className="mt-4 rounded-lg bg-[#f7f6f1] p-3 text-xs leading-5 text-[#424940]"><a className="inline-flex items-center gap-1 font-semibold underline" href="/vocabulary-template.csv" download><Download size={14}/>Tải mẫu CSV</a><span> · Cột: german, translation, example, level, published. Cho phép tối đa 5.000 dòng mỗi lần; đọc trước, sau đó lưu theo lô.</span></div>{adminMessage && <p role="status" className="mt-3 rounded-lg bg-[#edf0e6] p-3 text-sm font-medium">{adminMessage}</p>}</section>}
      <section className="rounded-2xl border border-[#dedfd7] bg-white p-5 sm:p-7"><p className="text-xs font-bold uppercase tracking-widest text-[#365b45]">Tra cứu Đức ↔ Việt</p><h2 className="mt-2 font-serif text-2xl sm:text-3xl">Tìm từ bạn đang học</h2><label htmlFor="vocabulary-search" className="mt-5 block text-sm font-semibold">Từ tiếng Đức hoặc nghĩa tiếng Việt</label><input id="vocabulary-search" type="search" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ví dụ: Haus hoặc ngôi nhà…" className="mt-2 h-12 w-full rounded-xl border border-[#cfd2c8] bg-[#fdfdfa] px-4 text-base outline-none placeholder:text-[#777d73] focus:border-[#365b45] focus:ring-2 focus:ring-[#365b45]/20"/><div className="mt-4 flex items-center gap-2"><span className="text-xs font-bold text-[#365b45]">Đức</span><span aria-hidden="true">↔</span><span className="text-xs font-bold text-[#646b62]">Việt</span></div></section>
      <section aria-label="Kết quả từ vựng" className="mt-5 space-y-3">{results.length ? results.map((item) => <article key={item.id} className="flex items-start gap-3 rounded-2xl border border-[#dedfd7] bg-white p-4 shadow-sm sm:items-center sm:gap-5 sm:p-5"><div className="min-w-0 flex-1"><div className="flex flex-wrap items-baseline gap-x-2 gap-y-1"><h3 lang="de" className="break-words text-lg font-bold sm:text-xl">{item.article && <span className="text-[#365b45]">{item.article} </span>}{item.german}</h3><span className="rounded-full bg-[#f7f6f1] px-2 py-1 text-[11px] font-bold text-[#646b62]">{item.level}</span>{isAdmin && !item.published && <span className="text-xs font-semibold text-[#7e2c22]">Ẩn</span>}</div><p className="mt-1 break-words text-sm text-[#424940]">{item.translation}</p><p lang="de" className="mt-2 break-words text-sm text-[#646b62]">{item.example} {item.exampleVi && <span className="text-[#858a82]">— {item.exampleVi}</span>}</p></div>{isAdmin && <div className="flex shrink-0 gap-1"><button type="button" aria-label={`Sửa ${item.german}`} onClick={() => { setEditing(item.id); setForm({ german: item.german, translation: item.translation, example: item.example, level: item.level, published: item.published }); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#365b45] text-[#294736] hover:bg-[#edf0e6]"><Pencil size={17}/></button><button type="button" aria-label={`Xóa ${item.german}`} disabled={deletingId === item.id} onClick={() => deleteVocabulary(item.id)} className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#9b392d] text-[#7e2c22] hover:bg-[#b34a3c]/10 disabled:opacity-50"><Trash2 size={17}/></button></div>}<button type="button" onClick={() => speak(item.article ? `${item.article} ${item.german}` : item.german)} aria-label={`Nghe phát âm ${item.german}`} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#365b45] bg-[#365b45] text-white hover:bg-[#294736] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164d31]"><Volume2 size={20}/></button></article>) : <div className="rounded-2xl border border-dashed border-[#cfd2c8] bg-white p-8 text-center"><p className="font-semibold">Chưa tìm thấy từ phù hợp</p><p className="mt-1 text-sm text-[#646b62]">Thử từ tiếng Đức, nghĩa tiếng Việt hoặc chọn “Tất cả”.</p></div>}</section>
      <p className="mt-5 text-center text-xs leading-5 text-[#646b62]">Phát âm dùng giọng tiếng Đức có sẵn trên thiết bị/trình duyệt. Nếu thiết bị không có giọng Đức, âm đọc có thể khác nhau.</p>
    </div>
  </main>;
}
