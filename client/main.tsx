import { useRef, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  WaveformIcon,
  MusicNotesIcon,
  HeartIcon,
  ClockCounterClockwiseIcon,
  PlusIcon,
  SunIcon,
  MoonIcon,
  MagnifyingGlassIcon,
  MicrophoneStageIcon,
  CaretDownIcon,
  DotsThreeIcon,
  XIcon,
  SquaresFourIcon,
  DownloadSimpleIcon,
  UploadSimpleIcon,
  ArrowsDownUpIcon,
  GuitarIcon,
  FolderSimpleIcon,
  ArrowRightIcon,
} from "@phosphor-icons/react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/noto-sans-thai";
import "./style.css";
import {
  type Song,
  newSong,
  categories,
  order,
  normalize,
  titleFromUrl,
  validLink,
} from "./library";
import {
  type Collection,
  backup,
  defaults,
  parseLibrary,
  storeKey,
} from "./storage";
import {
  apiDeleteSong,
  apiMarkRecent,
  apiReplaceAll,
  apiSaveSong,
  apiSetTarget,
  apiToggleFavorite,
  loadRemote,
} from "./api";
import {
  Cover,
  Singer,
  Groups,
  Modal,
  Sources,
  Favorite,
  categoryIcons,
} from "./ui";
import { Editor } from "./Editor";
import { Reader } from "./Reader";

const nav = ["คลังเพลง", "เพลงโปรด", "เปิดล่าสุด"];
const navIcons = [MusicNotesIcon, HeartIcon, ClockCounterClockwiseIcon];
const filters = [SquaresFourIcon, ...categoryIcons];
const byTitle = new Intl.Collator("th", { numeric: true });
function stored(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function restore() {
  const raw = stored(storeKey);
  if (!raw) return defaults;
  try {
    return parseLibrary(raw);
  } catch {
    return null;
  }
}

function App() {
  const [loaded] = useState(restore);
  const [data, update] = useState<Collection>(loaded || defaults);
  const [dbMode, setDbMode] = useState<"checking" | "mysql" | "local">(
    "checking",
  );
  const [warning, warn] = useState(
    loaded ? "" : "เปิดข้อมูลเดิมไม่ได้ กรุณานำเข้าไฟล์สำรอง",
  );
  const [dark, theme] = useState(stored("mchord.dark") === "true");
  const [page, select] = useState(0);
  const [q, search] = useState("");
  const [group, choose] = useState(-1);
  const [singer, filter] = useState("");
  const [onlySheets, showSheets] = useState(false);
  const [sort, sortBy] = useState("default");
  const [editor, edit] = useState<Song | null>(null);
  const [id, setId] = useState(location.hash.slice(1));
  const [queue, queueUp] = useState<string[]>([]);
  const [settings, openSettings] = useState(false);
  const [imported, prepare] = useState<Collection>();
  const [error, showError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const scroll = useRef(0);
  const { songs, favorites, recent, targets } = data;
  const selected = songs.find((s) => s.id === id);
  const singers = Array.from(
    new Set([
      "ยิม",
      "ดรีม",
      "เดือน",
      "นิติ",
      ...songs.map((s) => s.singer).filter(Boolean),
    ]),
  );
  const isUrl = validLink(q.trim());
  const term = normalize(q);
  let list = songs.filter(
    (s) =>
      (page === 0 || (page === 1 ? favorites : recent).includes(s.id)) &&
      (group < 0 || s.groups.includes(group)) &&
      (!singer || s.singer === singer) &&
      (!term ||
        normalize(
          [s.title, s.artist, s.singer, s.aliases, s.link].join(" "),
        ).includes(term)),
  );
  const ready = list.filter((s) => s.chart);
  if (onlySheets) list = ready;
  if (sort === "abc") list.sort((a, b) => byTitle.compare(a.title, b.title));
  else if (sort === "reverse") list.reverse();
  if (sort !== "abc" && sort !== "reverse" && (page === 2 || group >= 0)) {
    const sequence = page === 2 ? recent : order[group];
    const pos = (id: string) =>
      sequence.includes(id) ? sequence.indexOf(id) : sequence.length;
    list.sort((a, b) => pos(a.id) - pos(b.id));
  }
  const ids = queue.length ? queue : list.map((s) => s.id);
  const index = ids.indexOf(id);

  useEffect(() => {
    let active = true;
    loadRemote().then(async (remote) => {
      if (!active) return;
      if (!remote) {
        setDbMode("local");
        return;
      }
      if (!remote.songs.length) {
        const seed = loaded || defaults;
        await apiReplaceAll(seed);
        if (!active) return;
        setDbMode("mysql");
        return;
      }
      update(remote);
      warn("");
      setDbMode("mysql");
      try {
        localStorage.setItem(storeKey, JSON.stringify(remote));
      } catch {}
    });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try {
      localStorage.setItem("mchord.dark", String(dark));
    } catch {}
  }, [dark]);
  useEffect(() => {
    document.title = (selected?.title || "คลังคอร์ดเพลง") + " | MChord";
  }, [selected]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        !document.querySelector("dialog") &&
        e.key === "/" &&
        document.activeElement !== input.current &&
        input.current
      ) {
        e.preventDefault();
        input.current.focus();
      }
    };
    const pop = () => {
      setId(location.hash.slice(1));
      edit(null);
      requestAnimationFrame(() =>
        window.scrollTo(0, location.hash ? 0 : scroll.current),
      );
    };
    window.addEventListener("keydown", key);
    window.addEventListener("popstate", pop);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("popstate", pop);
    };
  }, []);
  function commit(next: Collection, restoreBackup = false) {
    update(next);
    if (!loaded && !restoreBackup && warning) return;
    try {
      localStorage.setItem(storeKey, JSON.stringify(next));
      warn("");
    } catch {
      warn("บันทึกลงอุปกรณ์ไม่ได้ กรุณาสำรองข้อมูลก่อนปิดหน้านี้");
    }
  }
  function syncRemote(task: Promise<boolean>) {
    if (dbMode !== "mysql") return;
    task.then((ok) => {
      if (!ok) warn("บันทึกไปฐานข้อมูล MySQL ไม่สำเร็จ ข้อมูลถูกเก็บชั่วคราวในเบราว์เซอร์นี้");
    });
  }
  function favorite(id: string) {
    const liked = !favorites.includes(id);
    commit({
      ...data,
      favorites: liked ? [id, ...favorites] : favorites.filter((n) => n !== id),
    });
    syncRemote(apiToggleFavorite(id, liked));
  }
  function reset() {
    choose(-1);
    search("");
    filter("");
    sortBy("default");
    showSheets(false);
  }
  function changePage(n: number) {
    history.replaceState(null, "", location.pathname + location.search);
    setId("");
    select(n);
    reset();
    window.scrollTo(0, 0);
  }
  function open(id: string, collection = data, sequence?: string[]) {
    if (!selected) {
      scroll.current = window.scrollY;
      queueUp(sequence || list.map((s) => s.id));
      history.pushState({ reader: true }, "", "#" + id);
    } else history.replaceState(history.state, "", "#" + id);
    setId(id);
    commit({
      ...collection,
      recent: [id, ...collection.recent.filter((n) => n !== id)],
    });
    syncRemote(apiMarkRecent(id));
    window.scrollTo(0, 0);
  }
  function back() {
    if (history.state?.reader) history.back();
    else changePage(page);
  }
  function save(song: Song) {
    const previous = songs.find((s) => s.id === song.id);
    const next = {
      ...data,
      targets: { ...targets },
      songs: previous
        ? songs.map((s) => (s.id === song.id ? song : s))
        : [...songs, song],
    };
    if (previous?.key !== song.key) delete next.targets[song.id];
    edit(null);
    if (previous && !selected) commit(next);
    else {
      if (!previous) {
        reset();
        select(0);
        queueUp(next.songs.map((s) => s.id));
      }
      open(
        song.id,
        next,
        next.songs.map((s) => s.id),
      );
    }
    syncRemote(apiSaveSong(song));
  }
  function remove() {
    if (!editor) return;
    const removedId = editor.id;
    const keep = (n: string) => n !== removedId;
    const next = { ...targets };
    delete next[removedId];
    commit({
      songs: songs.filter((s) => keep(s.id)),
      recent: recent.filter(keep),
      favorites: favorites.filter(keep),
      targets: next,
    });
    syncRemote(apiDeleteSong(removedId));
    edit(null);
    if (selected) back();
  }
  function add() {
    const song = newSong();
    if (!selected) {
      song.title = isUrl ? titleFromUrl(q.trim()) : q.trim();
      if (isUrl) song.link = q.trim();
      song.singer = singer;
      if (group >= 0) song.groups = [group];
    }
    edit(song);
  }
  async function readBackup(f?: File) {
    if (!f) return;
    try {
      if (f.size > 10000000) throw Error();
      prepare(parseLibrary(await f.text()));
      showError("");
    } catch {
      showError("อ่านไฟล์ไม่ได้ กรุณาเลือกไฟล์ JSON ที่สำรองจาก MChord");
    }
  }
  return (
    <>
      <header className="top">
        <div className="wrap">
          <button className="brand" onClick={() => changePage(0)}>
            <span>
              <WaveformIcon weight="bold" size={26} />
            </span>
            MChord
          </button>
          <nav>
            {nav.map((n, i) => {
              const Icon = navIcons[i];
              return (
                <button
                  key={n}
                  aria-pressed={page === i}
                  onClick={() => changePage(i)}
                >
                  <Icon weight={i === page ? "fill" : "regular"} />
                  {n}
                </button>
              );
            })}
          </nav>
          <div className="actions">
            <button
              className="icon manage"
              aria-label="จัดการคลังเพลง"
              title="สำรองและย้ายคลังเพลง"
              onClick={() => openSettings(true)}
            >
              <FolderSimpleIcon />
            </button>
            <button
              className="icon"
              aria-label={dark ? "โหมดสว่าง" : "โหมดมืด"}
              onClick={() => theme(!dark)}
            >
              {dark ? <SunIcon /> : <MoonIcon />}
            </button>
            <button className="btn primary" onClick={add}>
              <PlusIcon weight="bold" />
              เพิ่มเพลง
            </button>
          </div>
        </div>
      </header>
      {warning && (
        <button className="warning" onClick={() => openSettings(true)}>
          {warning}
        </button>
      )}
      {selected ? (
        <Reader
          key={id}
          song={selected}
          target={targets[id]}
          setTarget={(key) => {
            const nextTargets = { ...targets };
            const storedKey = key === selected.key ? "" : key;
            if (storedKey) nextTargets[id] = storedKey;
            else delete nextTargets[id];
            commit({ ...data, targets: nextTargets });
            syncRemote(apiSetTarget(id, storedKey));
          }}
          edit={() => edit(selected)}
          back={back}
          toggle={() => favorite(id)}
          liked={favorites.includes(id)}
          next={
            index >= 0 && ids[index + 1]
              ? () => open(ids[index + 1])
              : undefined
          }
          prev={index > 0 ? () => open(ids[index - 1]) : undefined}
        />
      ) : (
        <main className="wrap library">
          <section className="hero">
            <div>
              <h1>{page === 0 ? "คลังคอร์ดเพลง" : nav[page]}</h1>
              <span aria-live="polite">{list.length} เพลง</span>
            </div>
            <div className="search">
              <MagnifyingGlassIcon size={23} />
              <input
                aria-label="ค้นหาเพลง"
                ref={input}
                placeholder="ค้นหาเพลง ศิลปิน ผู้ร้อง หรือวางลิงก์"
                value={q}
                onChange={(e) => search(e.target.value)}
              />
              {q ? (
                <button
                  className="icon"
                  onClick={() => search("")}
                  aria-label="ล้างคำค้น"
                >
                  <XIcon />
                </button>
              ) : (
                <kbd>/</kbd>
              )}
            </div>
          </section>
          <div className="filters">
            <div className="choices">
              {["ทั้งหมด", ...categories].map((c, i) => {
                const Icon = filters[i];
                return (
                  <button
                    className="chip"
                    aria-pressed={group === i - 1}
                    key={c}
                    onClick={() => choose(i - 1)}
                  >
                    <Icon weight={group === i - 1 ? "fill" : "regular"} />
                    {c}
                  </button>
                );
              })}
            </div>
            <div className="selection">
              <button
                className={"btn sheet-filter" + (onlySheets ? " chosen" : "")}
                aria-pressed={onlySheets}
                onClick={() => showSheets(!onlySheets)}
              >
                <GuitarIcon />
                มีคอร์ด {ready.length}
              </button>
              <label className={"btn select " + (singer ? "chosen" : "")}>
                <MicrophoneStageIcon />
                {singer || "ผู้ร้องทั้งหมด"}
                <CaretDownIcon size={14} />
                <select
                  aria-label="กรองผู้ร้อง"
                  value={singer}
                  onChange={(e) => filter(e.target.value)}
                >
                  <option value="">ผู้ร้องทั้งหมด</option>
                  {singers.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label
                className={
                  "btn select sort " + (sort !== "default" ? "chosen" : "")
                }
              >
                <ArrowsDownUpIcon />
                <span>
                  {sort === "default"
                    ? "เรียงลำดับ"
                    : sort === "abc"
                      ? "ก ถึง ฮ"
                      : "ใหม่สุด"}
                </span>
                <select
                  aria-label="เรียงลำดับ"
                  value={sort}
                  onChange={(e) => sortBy(e.target.value)}
                >
                  <option value="default">ลำดับเดิม</option>
                  <option value="abc">ชื่อเพลง ก ถึง ฮ</option>
                  <option value="reverse">เพิ่มล่าสุดก่อน</option>
                </select>
              </label>
            </div>
          </div>
          {isUrl ? (
            <div className="external">
              <span>{titleFromUrl(q.trim()) || "ลิงก์เพลง"}</span>
              <button className="btn primary" onClick={add}>
                เพิ่มจากลิงก์
                <ArrowRightIcon />
              </button>
            </div>
          ) : (
            q.trim() && (
              <div className="external">
                <span>หา “{q.trim()}” จากเว็บอื่น</span>
                <Sources query={q} />
              </div>
            )
          )}
          <section className="catalog">
            {list.length ? (
              <>
                <div className="row headings">
                  <span>#</span>
                  <span>ชื่อเพลง</span>
                  <span>ศิลปิน</span>
                  <span>ผู้ร้อง</span>
                  <span>หมวดหมู่</span>
                </div>
                {list.map((s, i) => (
                  <div className="row track" key={s.id}>
                    <span className="num">{i + 1}</span>
                    <button
                      className="title"
                      aria-label={s.title}
                      onClick={() => open(s.id)}
                    >
                      <Cover index={s.cover} />
                      <span>
                        {s.title}
                        {s.chart && (
                          <GuitarIcon className="ready" aria-label="มีคอร์ด" />
                        )}
                        {s.key && (
                          <small className="key">
                            {targets[s.id] || s.key}
                          </small>
                        )}
                        <small className="mobileArtist">
                          {s.artist ||
                            s.groups.map((n) => categories[n]).join(" · ")}
                        </small>
                      </span>
                    </button>
                    <span className="artist">{s.artist || "–"}</span>
                    <span className="person">
                      <Singer name={s.singer} />
                    </span>
                    <Groups groups={s.groups} />
                    <Favorite
                      yes={favorites.includes(s.id)}
                      toggle={() => favorite(s.id)}
                    />
                    <button
                      className="icon more"
                      aria-label={"จัดการ " + s.title}
                      onClick={() => edit(s)}
                    >
                      <DotsThreeIcon size={23} weight="bold" />
                    </button>
                  </div>
                ))}
              </>
            ) : (
              <div className="empty">
                <MusicNotesIcon size={44} />
                <h2>
                  {q || singer || group >= 0 || onlySheets
                    ? "ไม่พบเพลงที่ตรงกัน"
                    : ["ยังไม่มีเพลง", "ยังไม่มีเพลงโปรด", "ยังไม่ได้เปิดเพลง"][page]}
                </h2>
                {q || singer || group >= 0 || onlySheets ? (
                  <button className="btn" onClick={reset}>
                    ล้างตัวกรอง
                  </button>
                ) : page !== 0 ? (
                  <button className="btn" onClick={() => changePage(0)}>
                    ไปที่คลังเพลง
                    <ArrowRightIcon />
                  </button>
                ) : null}
                {!isUrl && q.trim() && (
                  <button className="btn primary" onClick={add}>
                    เพิ่มเพลงนี้
                  </button>
                )}
              </div>
            )}
          </section>
        </main>
      )}
      <footer className="bottom wrap">
        <button onClick={() => openSettings(true)}>
          <FolderSimpleIcon />
          จัดการข้อมูลและสำรองเพลง
          {dbMode === "mysql" && (
            <span className="db-badge">MySQL เชื่อมต่อแล้ว</span>
          )}
        </button>
      </footer>
      {editor && (
        <Editor
          song={editor}
          exists={songs.some((n) => n.id === editor.id)}
          singers={singers}
          close={() => edit(null)}
          save={save}
          remove={remove}
        />
      )}
      {settings && (
        <Modal
          title="จัดการคลังเพลง"
          small
          close={() => {
            openSettings(false);
            prepare(undefined);
            showError("");
          }}
        >
          {imported ? (
            <>
              <p>
                แทนที่คลังปัจจุบันด้วยข้อมูล {imported.songs.length} เพลงจากไฟล์สำรองหรือไม่
              </p>
              <footer>
                <button className="btn" onClick={() => prepare(undefined)}>
                  ยกเลิก
                </button>
                <button
                  className="btn primary"
                  onClick={() => {
                    commit(imported, true);
                    syncRemote(apiReplaceAll(imported));
                    prepare(undefined);
                    openSettings(false);
                    changePage(0);
                  }}
                >
                  แทนที่คลัง
                </button>
              </footer>
            </>
          ) : (
            <>
              <p>
                {dbMode === "mysql"
                  ? "คลังเพลงเชื่อมต่อกับฐานข้อมูล MySQL แล้ว ทุกการแก้ไข คีย์เพลง และเพลงโปรดจะซิงก์ร่วมกันทุกอุปกรณ์ สามารถดาวน์โหลดหรือนำเข้าไฟล์สำรอง JSON ได้จากเมนูนี้"
                  : "คลังเพลงบันทึกในเบราว์เซอร์นี้ หากต้องการย้ายไปมือถือหรือ iPad ให้ดาวน์โหลดไฟล์สำรองแล้วเปิดไฟล์ผ่านเมนูนี้บนอุปกรณ์นั้น"}
              </p>
              <button className="btn" onClick={() => backup(data)}>
                <DownloadSimpleIcon />
                ดาวน์โหลดไฟล์สำรอง
              </button>
              <button className="btn" onClick={() => file.current?.click()}>
                <UploadSimpleIcon />
                นำเข้าไฟล์สำรอง
              </button>
              <input
                hidden
                type="file"
                accept=".json"
                ref={file}
                onChange={(e) => {
                  readBackup(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
              {error && <p role="alert">{error}</p>}
            </>
          )}
        </Modal>
      )}
    </>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
