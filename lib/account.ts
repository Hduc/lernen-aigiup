import { pb } from "./pb";

export async function signInOrUp(email: string, password: string) {
  if (password.length < 8) throw new Error("Mật khẩu cần ít nhất 8 ký tự.");
  try {
    return await pb.collection("users").authWithPassword(email, password);
  } catch (error) {
    const e = error as { status?: number };
    if (e.status !== 400) throw error;
  }
  try {
    await pb.collection("users").create({ email, password, passwordConfirm: password });
  } catch (error) {
    const e = error as { response?: { data?: { email?: { code?: string } } } };
    if (e.response?.data?.email?.code === "validation_not_unique") {
      throw new Error("Email này đã đăng ký với mật khẩu khác.");
    }
    throw error;
  }
  return pb.collection("users").authWithPassword(email, password);
}

export async function saveProgress(lesson: string, status: "started" | "completed", score?: number) {
  if (!pb.authStore.isValid || !pb.authStore.record) throw new Error("Hãy đăng nhập để lưu tiến độ.");
  const user = pb.authStore.record.id;
  const existing = await pb.collection("progress").getFirstListItem(
    pb.filter("user = {:user} && lesson = {:lesson}", { user, lesson }),
  ).catch((error: { status?: number }) => error.status === 404 ? null : Promise.reject(error));
  const record = { user, lesson, status, ...(score === undefined ? {} : { score }) };
  return existing
    ? pb.collection("progress").update(existing.id, record)
    : pb.collection("progress").create(record);
}
