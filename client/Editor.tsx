import exercise from "./practice.txt?raw";
import { useRef, useState } from "react";
import {
  CheckIcon,
  UploadSimpleIcon,
  LinkSimpleIcon,
  TrashIcon,
} from "@phosphor-icons/react";
import { allKeys, parseChart, readSheet, transposeChart } from "./chords";
import { type Song, validLink, titleFromUrl, categories } from "./library";
import { Cover, Modal, Sources } from "./ui";

type Props = {
  song: Song;
  exists: boolean;
  singers: string[];
  close: () => void;
  save: (s: Song) => void;
  remove: () => void;
};
export function Editor({ song, exists, singers, close, save, remove }: Props) {
  const [draft, set] = useState(song);
  const [error, warn] = useState("");
  const [deleting, confirmDelete] = useState(false);
  const [choose, chooseCover] = useState(false);
  const [shiftChords, setShiftChords] = useState(true);
  const file = useRef<HTMLInputElement>(null);
  function patch(value: Partial<Song>) {
    warn("");
    set((s) => ({ ...s, ...value }));
  }
  function onKeyChange(nextKey: string) {
    if (shiftChords && draft.key && nextKey && draft.chart.trim()) {
      patch({
        key: nextKey,
        chart: transposeChart(draft.chart, draft.key, nextKey),
      });
    } else {
      patch({ key: nextKey });
    }
  }
  async function upload(f?: File) {
    if (!f) return;
    if (f.size > 512000) return warn("เลือกไฟล์ข้อความไม่เกิน 500 KB");
    try {
      const decoded = readSheet(await f.text());
      if (!decoded.chart.trim() || decoded.chart.includes("\u0000"))
        throw Error();
      patch({
        chart: decoded.chart,
        title: draft.title || decoded.title || f.name.replace(/\.[^.]+$/, ""),
        artist: draft.artist || decoded.artist || "",
        key: decoded.key || draft.key,
      });
    } catch {
      warn("อ่านไฟล์ไม่ได้ กรุณาใช้ไฟล์ข้อความ UTF-8");
    }
  }
  function submit() {
    const title = draft.title.trim(),
      link = draft.link.trim(),
      chart = draft.chart.trimEnd();
    if (!title) return warn("กรุณากรอกชื่อเพลง");
    if (link && !validLink(link)) return warn("กรุณาใช้ลิงก์ http หรือ https");
    if (chart && !draft.key) return warn("ระบุคีย์ของคอร์ดที่ใส่ เพื่อใช้ปรับคีย์ตอนอ่าน");
    save({
      ...draft,
      title,
      link,
      chart,
      artist: draft.artist.trim(),
      singer: draft.singer.trim(),
    });
  }
  if (deleting)
    return (
      <Modal title="ลบเพลงนี้หรือไม่" close={() => confirmDelete(false)} small>
        <p>เพลง “{song.title}” และคอร์ดที่บันทึกไว้จะถูกลบออกจากทุกหมวดในเครื่องนี้</p>
        <footer>
          <button className="btn" onClick={() => confirmDelete(false)}>
            ยกเลิก
          </button>
          <button className="primary btn" onClick={remove}>
            ลบเพลง
          </button>
        </footer>
      </Modal>
    );
  const chords = parseChart(draft.chart, "C", "C").chords;
  return (
    <Modal title={exists ? "แก้ไขเพลง" : "เพิ่มเพลง"} close={close}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <div className="fields">
          {!exists &&
            !draft.title &&
            !draft.key &&
            !draft.singer &&
            !draft.artist &&
            !draft.chart &&
            !draft.link && (
              <button
                className="example wide"
                type="button"
                onClick={() => patch(readSheet(exercise))}
              >
                ลองใช้แบบฝึกเปลี่ยนคีย์
              </button>
            )}
          <div className="title-field wide">
            <button
              type="button"
              aria-label="เลือกภาพปก"
              onClick={() => chooseCover(!choose)}
            >
              <Cover index={draft.cover} />
            </button>
            <label>
              ชื่อเพลง
              <input
                placeholder="พิมพ์ชื่อเพลง"
                value={draft.title}
                onChange={(e) => patch({ title: e.target.value })}
              />
            </label>
          </div>
          {choose && (
            <div className="covers wide">
              {Array.from({ length: 25 }, (_, i) => (
                <button
                  key={i}
                  aria-label={"ปก " + (i + 1)}
                  type="button"
                  onClick={() => {
                    patch({ cover: i });
                    chooseCover(false);
                  }}
                >
                  <Cover index={i} />
                </button>
              ))}
            </div>
          )}
          <label>
            ศิลปิน
            <input
              placeholder="ชื่อศิลปินหรือวง"
              value={draft.artist}
              onChange={(e) => patch({ artist: e.target.value })}
            />
          </label>
          <label>
            ผู้ร้อง
            <input
              list="singers"
              placeholder="เลือกหรือพิมพ์ชื่อ"
              value={draft.singer}
              onChange={(e) => patch({ singer: e.target.value })}
            />
            <datalist id="singers">
              {singers.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </datalist>
          </label>
          <div className="wide choices">
            {categories.map((c, n) => (
              <button
                type="button"
                key={c}
                aria-pressed={draft.groups.includes(n)}
                className="chip"
                onClick={() =>
                  patch({
                    groups: draft.groups.includes(n)
                      ? draft.groups.filter((a) => a !== n)
                      : [...draft.groups, n],
                  })
                }
              >
                {c}
              </button>
            ))}
          </div>
          <div className="wide link">
            <label>
              <span>
                <LinkSimpleIcon />
                ลิงก์ต้นทาง
              </span>
              <input
                value={draft.link}
                inputMode="url"
                placeholder="วางลิงก์หน้าเพลงเพื่อบันทึกลงคลัง"
                onChange={(e) => {
                  const link = e.target.value;
                  patch({ link, title: draft.title || titleFromUrl(link) });
                }}
              />
            </label>
            <Sources query={draft.title} />
          </div>
          <div className="wide chart-head">
            <label>
              คีย์ต้นฉบับ
              <select
                value={draft.key}
                onChange={(e) => onKeyChange(e.target.value)}
              >
                <option value="">ยังไม่ระบุ</option>
                {allKeys.map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </select>
            </label>
            <input
              hidden
              type="file"
              ref={file}
              accept=".txt,.cho,.chordpro,.crd,.pro,text/plain"
              onChange={(e) => {
                upload(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <button
              className="btn"
              type="button"
              onClick={() => file.current?.click()}
            >
              <UploadSimpleIcon />
              นำเข้าไฟล์
            </button>
          </div>
          {draft.key && draft.chart.trim() && (
            <label className="wide check">
              <input
                type="checkbox"
                checked={shiftChords}
                onChange={(e) => setShiftChords(e.target.checked)}
              />
              <span>ปรับคอร์ดในเนื้อเพลงตามคีย์ที่เปลี่ยน</span>
            </label>
          )}
          <label className="wide">
            คอร์ดและเนื้อเพลง
            <textarea
              spellCheck="false"
              rows={5}
              placeholder={
                "วางคอร์ดที่คุณมี เช่น\nC    Am    Dm    G7\nหรือใส่ [C] หน้าคำที่เปลี่ยนคอร์ด"
              }
              value={draft.chart}
              onChange={(e) => patch({ chart: e.target.value })}
              onPaste={(event) => {
                if (draft.chart) return;
                const value = event.clipboardData.getData("text");
                const sheet = readSheet(value);
                if (sheet.title || sheet.artist || sheet.key) {
                  event.preventDefault();
                  patch({
                    title: draft.title || sheet.title || "",
                    artist: draft.artist || sheet.artist || "",
                    chart: sheet.chart,
                    key: sheet.key || draft.key,
                  });
                }
              }}
            />
            <small>
              {draft.chart
                ? chords.length
                  ? "พบคอร์ด " + chords.join(" · ")
                  : "ไม่พบคอร์ด ลองแยกคอร์ดไว้บรรทัดเดียวกัน หรือใช้ [C]"
                : "รองรับไฟล์ข้อความและ ChordPro ที่คุณมีสิทธิ์ใช้ ลิงก์เก็บไว้เปิดดูที่เว็บต้นทาง"}
            </small>
          </label>
        </div>
        <footer>
          {error && <strong role="alert">{error}</strong>}
          {exists && (
            <button
              type="button"
              className="icon remove"
              aria-label="ลบเพลง"
              onClick={() => confirmDelete(true)}
            >
              <TrashIcon />
            </button>
          )}
          <button type="button" className="btn" onClick={close}>
            ยกเลิก
          </button>
          <button type="submit" className="btn primary">
            <CheckIcon />
            บันทึกเพลง
          </button>
        </footer>
      </form>
    </Modal>
  );
}
