"use client";

import { useEffect, useState, type FormEvent } from "react";
import { pb } from "@/lib/pb";

export default function AccountForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [registering, setRegistering] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [user, setUser] = useState<{ email: string; name?: string } | null>(null);

  useEffect(() => {
    const sync = () => setUser(pb.authStore.isValid ? { email: pb.authStore.record?.email ?? "", name: pb.authStore.record?.name } : null);
    sync();
    return pb.authStore.onChange(sync, true);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      if (registering) await pb.collection("users").create({ email, password, passwordConfirm: password, name });
      await pb.collection("users").authWithPassword(email, password);
      setMessage(registering ? "Đăng ký và đăng nhập thành công." : "Đăng nhập thành công.");
    } catch (error) {
      const data = error as { response?: { data?: Record<string, { message?: string }> }; message?: string };
      setMessage(Object.values(data.response?.data ?? {}).map((item) => item.message).filter(Boolean).join(" ") || data.message || "Không thể xác thực. Hãy kiểm tra email, mật khẩu và thử lại.");
    } finally {
      setLoading(false);
    }
  }

  return <main className="mx-auto min-h-screen max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12"><a href="/" className="text-sm font-semibold text-[#28563d] underline">← Về bảng học</a><div className="mx-auto mt-8 max-w-lg rounded-2xl border border-[#dedfd7] bg-white p-6 shadow-sm sm:mt-10 sm:p-8"><p className="text-xs font-bold uppercase tracking-widest text-[#365b45]">Hồ sơ học tập</p><h1 className="mt-3 font-serif text-3xl">{user ? "Tài khoản của bạn" : registering ? "Tạo tài khoản" : "Đăng nhập"}</h1>{user ? <><p className="mt-3 text-sm text-[#424940]">Đã đăng nhập với {user.name || user.email}</p><button type="button" onClick={() => { pb.authStore.clear(); setMessage("Đã đăng xuất."); }} className="mt-6 min-h-12 rounded-lg bg-[#365b45] px-5 font-semibold text-white hover:bg-[#294736]">Đăng xuất</button></> : <><p className="mt-3 text-sm leading-6 text-[#646b62]">{registering ? "Tạo tài khoản để lưu tiến độ học của bạn." : "Đăng nhập để tiếp tục học."}</p><form onSubmit={submit} className="mt-6 space-y-4">{registering && <div><label htmlFor="account-name" className="mb-1 block text-sm font-semibold">Tên hiển thị</label><input id="account-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required maxLength={120} className="h-12 w-full rounded-lg border border-[#9da69a] bg-white px-3 text-[#20251e] focus:border-[#28563d]" /></div>}<div><label htmlFor="account-email" className="mb-1 block text-sm font-semibold">Email</label><input id="account-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="h-12 w-full rounded-lg border border-[#9da69a] bg-white px-3 text-[#20251e] focus:border-[#28563d]" /></div><div><label htmlFor="account-password" className="mb-1 block text-sm font-semibold">Mật khẩu</label><input id="account-password" type="password" autoComplete={registering ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} className="h-12 w-full rounded-lg border border-[#9da69a] bg-white px-3 text-[#20251e] focus:border-[#28563d]" /></div><button type="submit" disabled={loading} className="min-h-12 w-full rounded-lg bg-[#365b45] px-5 font-semibold text-white shadow-sm hover:bg-[#294736] disabled:opacity-60">{loading ? "Đang xử lý…" : registering ? "Tạo tài khoản" : "Đăng nhập"}</button></form><button type="button" onClick={() => { setRegistering(!registering); setMessage(""); }} className="mt-4 min-h-11 w-full rounded-lg border-2 border-[#365b45] bg-white px-4 font-semibold text-[#294736] hover:bg-[#edf0e6]">{registering ? "Đã có tài khoản? Đăng nhập" : "Chưa có tài khoản? Đăng ký"}</button></>}{message && <p role="status" aria-live="polite" className="mt-4 rounded-lg border border-[#9da69a] bg-[#edf0e6] p-3 text-sm font-medium text-[#20251e]">{message}</p>}</div></main>;
}
