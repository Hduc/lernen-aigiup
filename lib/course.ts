export type Level = "A0" | "A1" | "A2" | "B1" | "B2";
export type Lesson = { slug: string; title: string; level: Level; minutes: number; summary: string };

export const levels: { id: Level; name: string; subtitle: string; progress: number }[] = [
  { id: "A0", name: "Bắt đầu", subtitle: "Làm quen âm và chữ", progress: 0 },
  { id: "A1", name: "Cơ bản", subtitle: "Giao tiếp tình huống quen thuộc", progress: 0 },
  { id: "A2", name: "Sơ cấp", subtitle: "Nói về cuộc sống hằng ngày", progress: 0 },
  { id: "B1", name: "Trung cấp", subtitle: "Diễn đạt ý kiến và trải nghiệm", progress: 0 },
  { id: "B2", name: "Trung cấp cao", subtitle: "Giao tiếp độc lập, linh hoạt", progress: 0 },
];

export const lessons: Lesson[] = [
  { slug: "alphabet", title: "Bảng chữ cái và âm đặc biệt", level: "A0", minutes: 12, summary: "Nhận diện chữ cái, ä, ö, ü và ß." },
  { slug: "greetings", title: "Chào hỏi và giới thiệu bản thân", level: "A0", minutes: 15, summary: "Nói tên, quê quán và cách xưng hô." },
  { slug: "numbers", title: "Số đếm và thông tin cá nhân", level: "A0", minutes: 14, summary: "Đọc số điện thoại, tuổi và địa chỉ." },
  { slug: "articles", title: "Danh từ và der, die, das", level: "A1", minutes: 18, summary: "Học giống danh từ cùng từ mới." },
  { slug: "present-tense", title: "Động từ ở thì hiện tại", level: "A1", minutes: 20, summary: "Chia động từ và tạo câu đơn." },
  { slug: "daily-life", title: "Một ngày thường nhật", level: "A2", minutes: 18, summary: "Kể lịch trình và thói quen." },
  { slug: "past", title: "Kể chuyện đã xảy ra", level: "A2", minutes: 22, summary: "Dùng Perfekt trong hội thoại." },
  { slug: "opinions", title: "Nêu ý kiến và lập luận", level: "B1", minutes: 24, summary: "Đồng ý, phản biện và đưa lý do." },
  { slug: "work", title: "Công việc và phỏng vấn", level: "B1", minutes: 25, summary: "Mô tả kinh nghiệm và mục tiêu." },
  { slug: "debate", title: "Tranh luận một vấn đề xã hội", level: "B2", minutes: 28, summary: "Xây dựng lập luận có dẫn chứng." },
  { slug: "formal-writing", title: "Viết thư trang trọng", level: "B2", minutes: 25, summary: "Tổ chức nội dung và chọn văn phong phù hợp." },
];

export const lessonDetails: Record<string, { objective: string; examples: [string, string][]; question: string; answers: string[]; correct: number; explanation: string }> = {
  alphabet: { objective: "Nhận ra các chữ cái và ký tự riêng trong tiếng Đức.", examples: [["ä", "gần âm e mở"], ["ö", "môi tròn khi phát âm e"], ["ü", "môi tròn khi phát âm i"], ["ß", "đọc như ss"]], question: "Chữ ß thường được đọc gần giống âm nào?", answers: ["ss", "ch", "ei"], correct: 0, explanation: "ß đại diện cho âm /s/ dài, gần như viết ss." },
  greetings: { objective: "Giới thiệu tên và quê quán bằng câu đơn giản.", examples: [["Hallo!", "Xin chào!"], ["Ich heiße Hoàng.", "Tôi tên Hoàng."], ["Wie heißt du?", "Bạn tên gì?"], ["Ich komme aus Vietnam.", "Tôi đến từ Việt Nam."]], question: "'Ich heiße Hoàng' có nghĩa là gì?", answers: ["Tôi tên Hoàng", "Tôi sống ở Hoàng", "Tôi đến từ Hoàng"], correct: 0, explanation: "Ich heiße … nghĩa là Tôi tên là …" },
  numbers: { objective: "Dùng số trong giới thiệu thông tin cơ bản.", examples: [["null, eins, zwei", "không, một, hai"], ["Wie alt bist du?", "Bạn bao nhiêu tuổi?"], ["Ich bin dreißig Jahre alt.", "Tôi 30 tuổi."]], question: "'Wie alt bist du?' hỏi điều gì?", answers: ["Bạn bao nhiêu tuổi?", "Bạn sống ở đâu?", "Bạn tên gì?"], correct: 0, explanation: "Wie alt bist du? nghĩa là Bạn bao nhiêu tuổi?" },
};
