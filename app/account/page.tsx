import type { Metadata } from "next";
import AccountForm from "./account-form";

export const metadata: Metadata = {
  title: "Tài khoản · Deutsch Lernen",
  description: "Đăng nhập hoặc tạo tài khoản để đồng bộ tiến độ học tiếng Đức.",
};

export default function AccountPage() {
  return <AccountForm />;
}
