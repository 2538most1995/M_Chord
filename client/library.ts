import { sheets } from "./sheets.ts";
import { progressions } from "./progressions.ts";
export const categories = ["เพลงงานเลี้ยง", "เพลงช้า", "เพลงเร็ว", "สามช่า"];
export type Song = {
  id: string;
  title: string;
  artist: string;
  singer: string;
  groups: number[];
  cover: number;
  key: string;
  chart: string;
  link: string;
  aliases: string;
  sheetLoaded?: boolean;
};

// Keep set order independent of the song's position in the main library.
const party = `นะหน้าทอง|ยิม|โจอี้ ภูวศิษฐ์
ดวงเดือน|ยิม|โจอี้ ภูวศิษฐ์
Move On แบบใด|ยิม|โจอี้ ภูวศิษฐ์
นานเท่าไหร่ก็รอ|ดรีม
ขอเป็นตัวเลือก|ดรีม|KALA
เล่าสู่กันฟัง|ดรีม|เบิร์ด ธงไชย
รักแท้ในคืนหลอกลวง|ดรีม|ไฮเปอร์
วิทยาลัยหลายใจ|ดรีม|วิด ไฮเปอร์
รักคงยังไม่พอ|ยิม|เสือ ธนพล
คนสุดท้าย|ดรีม|อัสนี วสันต์
อยากให้อยู่ด้วยไหม|ดรีม|อัสนี วสันต์
รอยร้าว|ดรีม|อิทธิ พลางกูร
โกหกหน้าตาย|ยิม|เท่ห์ อุเทน
หมากเกมนี้|ยิม|อินคา
รัก|เดือน
หนีห่าง||เขียนไขและวานิช
100 คือหัวใจของฉัน|ยิม
หยุด|ยิม|Groove Riders
ขาดความอบอุ่น|ยิม|เสือใหญ่
ชีวิตหนี้|ดรีม|เสือ ธนพล
ผู้ชนะ|ดรีม|เสก โลโซ
อมพระมาพูด|ดรีม|เบิร์ด ธงไชย & เสก โลโซ
ซมซาน|ยิม|LOSO
เล่นของสูง|เดือน|Big Ass
ฤดูร้อน|ยิม|Paradox
รักเธอหัวทิ่มบ่อ|ยิม|Hangman|รักเธอหัวทิ่มบ่
ภูมิแพ้กรุงเทพ||ป้าง นครินทร์ & ตั๊กแตน ชลดา
สาวนาสั่งแฟน|เดือน|พุ่มพวง ดวงจันทร์
ตั๊กแตนผูกโบว์|เดือน|พุ่มพวง ดวงจันทร์
เพราะมีรักจริง|ดรีม
ละหมาดอารมณ์|ดรีม
คิดอะไรอยู่||ป้าง นครินทร์
คู่กัด|ดรีม|เบิร์ด ธงไชย
จั๊กกิ้มกับต๊กโต
ผู้ชายในฝัน|เดือน|พุ่มพวง ดวงจันทร์
หนูไม่รู้|เดือน|พุ่มพวง ดวงจันทร์
กระแซะเข้ามาซิ|เดือน|พุ่มพวง ดวงจันทร์
ลืมฮูดซิบ
ใจสิเพ
ทุ่งลุยลาย
ปี้จนป่น
ดึงดัน||COCKTAIL & ตั๊ก ศิริพร
หนุ่มบาว - สาวปาน||คาราบาว & ปาน ธนพร
ไอติม
ชวนน้องแต่งงาน
30 ยังแจ๋ว||ยอดรัก สลักใจ
ปูไข่ไก่หลง||ชาย เมืองสิงห์
หมากัด||เอกชัย ศรีวิชัย
รักสาวนครสวรรค์||สดใส รุ่งโพธิ์ทอง
คิดถึงบ้านเกิด
เมียห้อยคอยรัก
ชาละวัน
ยำละแง้น
บินลาละบิน V 2
เมียน้อยคอยรัก
คบซ้อน
น้อง ๆ
หักคอไอ้เท่ง
ยิ่งเหย้า ยิ่งหรอย
ยายแล่ม
แม่ฮ้าง
ชมทุ่ง||เพลิน พรหมแดน
สวยขยี้ใจ
รักจากที่บางปะกง||สดใส รุ่งโพธิ์ทอง
ยายแล่มิ|||ยายแล่ม
มานะ
191
ยาม||ลาบานูน
วณิพก||คาราบาว
หลงวัฒน์|นิติ|คาราบาว|หลงวัตน์
บัวลอย|นิติ|คาราบาว
ตลอดเวลา||พงษ์สิทธิ์ คำภีร์`;

const slow = `หัวใจมักง่ายต้นฉบับ|นิติ
มือปืน|นิติ|พงษ์สิทธิ์ คำภีร์
เพราะพี่รักจริง|นิติ
หลงกล|นิติ|หิน เหล็ก ไฟ
เคยรักฉันบ้างไหม|นิติ|LOSO
พรหมลิขิต|นิติ|Big Ass
เชือกวิเศษ|นิติ|ลาบานูน
ฝนตกที่หน้าต่าง|นิติ|LOSO
สิทธิ์ของเธอ|นิติ
@5
เธอเป็นแฟนฉันแล้ว|นิติ|KALA
ซากอ้อย|นิติ
ฝากแฟนผมด้วย|นิติ
@26
หมูในอวย|นิติ
เลี้ยงส่ง|นิติ|So Cool
หัวใจสะออน|นิติ|อัสนี วสันต์`;

const fast = `ขี้หึง|นิติ|Silly Fools
น้ำลาย|นิติ|Silly Fools
ช่องว่างในหัวใจ|นิติ|เสือ ธนพล
รั้วทะเล|นิติ
เป็นแฟนกันตั้งแต่เมื่อไหร่|นิติ|KALA
ความเชื่อ|นิติ|Bodyslam
เพียงกระซิบ|นิติ|Blackhead
กระเป๋าแบนแฟนยิ้ม|นิติ|The Richman Toy
ทนได้ทุกที|นิติ
คนหนังเหนียว|นิติ
@70
รักคนมีเจ้าของ|นิติ|ไอน้ำ
@71
เด็กปั้ม|นิติ||เด็กปั๊ม
บุษบา|นิติ
ขวานบิน
@63
ดีเกินไป
สาหัส||LOSO`;

const cha = `ไม่อยากพกเมีย
@47
@69`;

export const initial: Song[] = [];
export const order = [party, slow, fast, cha].map((text, index) =>
  text.split("\n").map((row) => {
    if (row.startsWith("@")) {
      const song = initial[Number(row.slice(1)) - 1];
      song.groups.push(index);
      return song.id;
    }
    const [title, singer = "", artist = "", aliases = ""] = row.split("|");
    const id = String(initial.length + 1);
    const sheet = sheets[title] ?? progressions[title];
    initial.push({
      id,
      title,
      singer,
      artist,
      aliases,
      groups: [index],
      cover: initial.length % 25,
      key: sheet?.key ?? (id === "24" ? "D" : ""),
      chart: sheet?.chart ?? "",
      sheetLoaded: Boolean(sheet),
      link: "",
    });
    return id;
  }),
);

export function newSong(): Song {
  return {
    id: Date.now().toString(36),
    title: "",
    singer: "",
    artist: "",
    aliases: "",
    groups: [],
    cover: Math.floor(Math.random() * 25),
    key: "",
    chart: "",
    link: "",
  };
}
export const normalize = (s: string) =>
  s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s.ๆ_-]/g, "");
export function validLink(url: string) {
  try {
    const u = new URL(url);
    return /^https?:$/.test(u.protocol) && !u.username && !u.password;
  } catch {
    return false;
  }
}
export function titleFromUrl(url: string) {
  if (!validLink(url)) return "";
  try {
    const u = new URL(url);
    const path = decodeURIComponent(u.pathname).split("/").filter(Boolean);
    if (!path.length || path.includes("category")) return "";
    const title = path
      .at(-1)!
      .replace(/\.(?:html?|php)$/i, "")
      .replace(/^\d+[-_]?/, "")
      .replace(/[-_]+/g, " ")
      .replace(/^คอร์ด(?:เพลง)?\s*/, "")
      .replace(/\s*คอร์ด(?:เพลง)?$/, "")
      .trim();
    return /^(?:index|chord|song|search|chords|คอร์ด)$/i.test(title)
      ? ""
      : title;
  } catch {
    return "";
  }
}
