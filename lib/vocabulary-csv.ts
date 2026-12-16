export type VocabularyImportRow = {
  german: string;
  translation: string;
  example: string;
  level: "A0" | "A1" | "A2" | "B1" | "B2";
  published: boolean;
};

const levels = new Set(["A0", "A1", "A2", "B1", "B2"]);
const headers = ["german", "translation", "example", "level", "published"] as const;

export function parseVocabularyCsv(csv: string): VocabularyImportRow[] {
  if (csv.length > 5_000_000) throw new Error("Tệp CSV vượt quá giới hạn 5 MB.");
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < csv.length; i++) {
    const char = csv[i];
    if (quoted) {
      if (char === '"' && csv[i + 1] === '"') { field += '"'; i++; }
      else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"') {
      if (field) throw new Error("CSV sai định dạng: dấu nháy không hợp lệ.");
      quoted = true;
    } else if (char === ",") {
      row.push(field); field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && csv[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((cell) => cell.trim())) rows.push(row);
      row = [];
    } else field += char;
  }
  if (quoted) throw new Error("CSV sai định dạng: thiếu dấu nháy đóng.");
  row.push(field);
  if (row.some((cell) => cell.trim())) rows.push(row);
  if (!rows.length) return [];

  const headerMap: Record<string, (typeof headers)[number]> = { german: "german", translation: "translation", vietnamese: "translation", meaning: "translation", example: "example", level: "level", published: "published" };
  const columns = rows.shift()!.map((header) => headerMap[header.trim().toLocaleLowerCase()] ?? "");
  if (columns.length !== headers.length || headers.some((header) => !columns.includes(header))) {
    throw new Error("CSV cần các cột german, translation (hoặc vietnamese/meaning), example, level, published.");
  }
  const indexes = Object.fromEntries(headers.map((header) => [header, columns.indexOf(header)])) as Record<(typeof headers)[number], number>;
  if (rows.length > 5000) throw new Error("Mỗi lần chỉ nhập tối đa 5.000 từ.");
  return rows.map((cells, i) => {
    const line = i + 2;
    const german = cells[indexes.german]?.trim();
    const translation = cells[indexes.translation]?.trim();
    const example = cells[indexes.example]?.trim() ?? "";
    const level = cells[indexes.level]?.trim().toUpperCase() as VocabularyImportRow["level"];
    const publishedText = cells[indexes.published]?.trim().toLowerCase();
    if (!german || german.length > 160 || !translation || translation.length > 300 || example.length > 500 || !levels.has(level) || !["true", "false"].includes(publishedText)) {
      throw new Error(`Dữ liệu không hợp lệ tại dòng ${line}.`);
    }
    return { german, translation, example, level, published: publishedText === "true" };
  });
}
