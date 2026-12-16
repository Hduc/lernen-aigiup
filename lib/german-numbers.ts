type UnitWord = string;
type GermanScale = string;

const units = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun"];
const teens = ["zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
const tens = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];
const smallNumbers = new Map<string, number>([
  ...units.map((word, value) => [word, value] as [string, number]),
  ...teens.map((word, index) => [word, index + 10] as [string, number]),
  ...tens.slice(2).map((word, index) => [word, (index + 2) * 10] as [string, number]),
]);
const scales = ["", "tausend", "Million", "Milliarde", "Billion", "Billiarde"];

function underHundred(value: number): string {
  if (value < 10) return units[value];
  if (value < 20) return teens[value - 10];
  const unit = value % 10;
  return `${unit ? `${unit === 1 ? "ein" : units[unit]}und` : ""}${tens[Math.floor(value / 10)]}`;
}

function underThousand(value: number): string {
  const hundred = Math.floor(value / 100);
  const rest = value % 100;
  return `${hundred ? `${hundred === 1 ? "ein" : units[hundred]}hundert` : ""}${rest ? underHundred(rest) : ""}`;
}

export function numberToGerman(value: number): string {
  if (!Number.isSafeInteger(value)) throw new RangeError("Bitte eine ganze Zahl im sicheren Bereich eingeben.");
  if (value < 0) return `minus ${numberToGerman(-value)}`;
  if (value < 1000) return value === 0 ? "null" : underThousand(value);
  const groups: number[] = [];
  let remaining = value;
  while (remaining) { groups.push(remaining % 1000); remaining = Math.floor(remaining / 1000); }
  if (groups.length > scales.length) throw new RangeError("Zahl außerhalb des unterstützten Bereichs.");
  const parts: string[] = [];
  for (let i = groups.length - 1; i >= 0; i--) {
    const group = groups[i];
    if (!group) continue;
    if (i === 0) {
      const text = underThousand(group);
      if (groups.length > 1 && groups[1]) parts[parts.length - 1] += text;
      else parts.push(text);
    } else if (i === 1) parts.push(`${group === 1 ? "ein" : underThousand(group)}tausend`);
    else parts.push(`${group === 1 ? "eine" : underThousand(group)} ${scales[i]}${group === 1 ? "" : "en"}`);
  }
  return parts.join(" ");
}

export function numberToGermanParts(value: number): { text: string; kind: "hundreds" | "rest" }[] {
  if (!Number.isSafeInteger(value)) throw new RangeError("Bitte eine ganze Zahl im sicheren Bereich eingeben.");
  if (Math.abs(value) > Number.MAX_SAFE_INTEGER) throw new RangeError("Zahl außerhalb des unterstützten Bereichs.");
  if (value < 0) return [{ text: `minus ${numberToGerman(-value)}`, kind: "rest" }];
  if (value < 1000) {
    if (value === 0) return [{ text: "null", kind: "rest" }];
    const hundreds = Math.floor(value / 100);
    const rest = value % 100;
    return [
      ...(hundreds ? [{ text: `${hundreds === 1 ? "ein" : units[hundreds]}hundert`, kind: "hundreds" as const }] : []),
      ...(rest >= 10 && rest < 20
        ? [{ text: units[rest % 10], kind: "hundreds" as const }, { text: "zehn", kind: "rest" as const }]
        : rest ? [{ text: underHundred(rest), kind: "rest" as const }] : []),
    ];
  }
  const groups: number[] = [];
  let remaining = value;
  while (remaining) {
    groups.push(remaining % 1000);
    remaining = Math.floor(remaining / 1000);
  }
  if (groups.length > scales.length) throw new RangeError("Zahl außerhalb des unterstützten Bereichs.");
  const parts: { text: string; kind: "hundreds" | "rest" }[] = [];
  for (let i = groups.length - 1; i >= 0; i--) {
    const group = groups[i];
    if (!group) continue;
    if (i === 0) {
      const low = groups[0];
      const hundreds = Math.floor(low / 100);
      const rest = low % 100;
      if (i + 1 < groups.length && groups[i + 1]) {
        if (hundreds) parts[parts.length - 1].text += `${hundreds === 1 ? "ein" : units[hundreds]}hundert`;
        if (rest) parts[parts.length - 1].text += underHundred(rest);
      } else if (low < 1000) {
        if (hundreds) parts.push({ text: `${hundreds === 1 ? "ein" : units[hundreds]}hundert`, kind: "hundreds" });
        if (rest) parts.push({ text: underHundred(rest), kind: "rest" });
      }
    } else if (i === 1) parts.push({ text: `${group === 1 ? "ein" : underThousand(group)}tausend`, kind: "rest" });
    else parts.push({ text: `${group === 1 ? "eine" : underThousand(group)} ${scales[i]}${group === 1 ? "" : "en"}`, kind: "rest" });
  }
  return parts;
}

function parseSubThousand(text: string): number {
  if (smallNumbers.has(text)) return smallNumbers.get(text)!;
  if (text === "ein" || text === "eine") return 1;
  const hundred = /^(ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun)hundert(.*)$/u.exec(text);
  if (hundred) return (hundred[1] === "ein" ? 100 : units.indexOf(hundred[1]) * 100) + (hundred[2] ? parseSubThousand(hundred[2]) : 0);
  const compound = /^(ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun)und(zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig)$/u.exec(text);
  if (compound) return (tens.indexOf(compound[2]) * 10) + (compound[1] === "ein" ? 1 : units.indexOf(compound[1]));
  if (text === "null") return 0;
  throw new Error("Unbekanntes deutsches Zahlwort.");
}

const scaleValues = new Map<string, number>([["tausend", 1e3], ["million", 1e6], ["milliarde", 1e9], ["billion", 1e12], ["billiarde", 1e15]]);

export function germanToNumber(input: string): number {
  const normalized = input.trim().toLocaleLowerCase("de-DE").replace(/\s+/g, " ");
  if (!normalized) throw new Error("Bitte ein deutsches Zahlwort eingeben.");
  const negative = normalized.startsWith("minus ");
  const text = negative ? normalized.slice(6) : normalized;
  const words = text.replace(/tausend/gu, " tausend ").replace(/millionen?/gu, " million ").replace(/milliarden?/gu, " milliarde ").replace(/billionen?/gu, " billion ").replace(/billiarden?/gu, " billiarde ").replace(/hundert/gu, " hundert ").replace(/\s+/gu, " ").trim().split(" ").filter((word: string) => word.length > 0);
  let total = 0;
  let section = 0;
  let pending = "";
  for (const word of words) {
    const scale = scaleValues.get(word);
    if (scale) {
      const amount = pending ? (pending === "ein" && scale > 1e3 ? 1 : parseSubThousand(pending)) : 1;
      if (amount < 1 || amount > 999 || scale <= section) throw new Error("Ungültige Zahlwort-Gruppe.");
      section += amount * scale;
      pending = "";
    } else {
      pending += word;
    }
  }
  if (pending) section += parseSubThousand(pending);
  total += section;
  if (!Number.isSafeInteger(total)) throw new RangeError("Zahl außerhalb des sicheren Bereichs.");
  if (negative && total === 0) throw new Error("Null hat kein Minuszeichen.");
  return negative ? -total : total;
}
