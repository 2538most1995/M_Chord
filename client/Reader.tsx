import { useState, useEffect, useMemo } from "react";
import {
  ArrowLeftIcon,
  CaretLeftIcon,
  CaretRightIcon,
  PlusIcon,
  MinusIcon,
  ArrowCounterClockwiseIcon,
  PencilSimpleIcon,
  LinkSimpleIcon,
  PlayIcon,
  PauseIcon,
  MusicNotesPlusIcon,
} from "@phosphor-icons/react";
import { type Song } from "./library";
import {
  keys,
  practiceKeys,
  shape,
  changeKey,
  parseChart,
  type Part,
} from "./chords";
import { Cover, Favorite, Groups, Singer, Sources } from "./ui";

function LyricLine({ parts }: { parts: Part[] }) {
  const beats: { chord: string; lyric: string }[] = [];
  for (const p of parts) {
    if (p.chord) beats.push({ chord: p.text, lyric: "" });
    else if (beats.length) beats[beats.length - 1].lyric += p.text;
    else beats.push({ chord: "", lyric: p.text });
  }
  return (
    <div className="lyrics">
      {beats.map(({ chord, lyric }, i) => (
        <span className="beat" key={i}>
          <b>{chord}</b>
          {lyric}
        </span>
      ))}
    </div>
  );
}

function Diagram({ name }: { name: string }) {
  const model = shape(name);
  if (!model) return <div className="diagram simple">{name}</div>;
  const { frets, start } = model;
  return (
    <div className="diagram">
      <b>{name}</b>
      <div
        className="neck"
        role="img"
        aria-label={
          name + " เฟรตเริ่มต้น " + start + " ตำแหน่ง " + frets.split("").join(" ")
        }
      >
        {start > 1 && <small>{start}fr</small>}
        {frets.split("").map((f, i) => (
          <i key={i} style={{ left: i * 20 + "%" }}>
            {+f > 0 ? (
              <span style={{ top: (+f - 0.5) * 25 + "%" }} />
            ) : (
              <em>{f === "x" ? "×" : "○"}</em>
            )}
          </i>
        ))}
      </div>
    </div>
  );
}

type Props = {
  song: Song;
  target?: string;
  setTarget: (k: string) => void;
  edit: () => void;
  back: () => void;
  liked: boolean;
  toggle: () => void;
  next?: () => void;
  prev?: () => void;
};
export function Reader({
  song: s,
  target,
  setTarget,
  edit,
  back,
  liked,
  toggle,
  next,
  prev,
}: Props) {
  const [font, size] = useState(() => (window.innerWidth < 540 ? 19 : 21));
  const [playing, play] = useState(false);
  const [speed, setSpeed] = useState(24);
  const base = s.key || "C",
    key = target || base;
  const { lines, chords } = useMemo(
    () => parseChart(s.chart, base, key),
    [s.chart, base, key],
  );
  const options = s.key
    ? keys.map((k) => (s.key.endsWith("m") ? k + "m" : k))
    : keys.concat(keys.map((k) => k + "m"));
  useEffect(() => {
    if (!playing) return;
    let frame = 0,
      last = performance.now(),
      fraction = 0;
    function tick(now: number) {
      fraction += (Math.min(100, now - last) * speed) / 1000;
      last = now;
      if (fraction >= 1) {
        window.scrollBy(0, Math.floor(fraction));
        fraction %= 1;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 1
      )
        play(false);
      else frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, speed]);
  return (
    <main className="read wrap">
      <div className="read-top">
        <button onClick={back}>
          <ArrowLeftIcon />
          กลับคลังเพลง
        </button>
        <button
          className="icon"
          title="เพลงก่อนหน้า"
          disabled={!prev}
          onClick={prev}
        >
          <CaretLeftIcon />
        </button>
        <button
          className="icon"
          title="เพลงถัดไป"
          disabled={!next}
          onClick={next}
        >
          <CaretRightIcon />
        </button>
      </div>
      <section className="paper">
        <div className="song-head">
          <Cover index={s.cover} />
          <div className="song-info">
            <h1>{s.title}</h1>
            {s.artist && <div>{s.artist}</div>}
            <div className="meta">
              {s.singer && <Singer name={s.singer} />}
              <Groups groups={s.groups} />
            </div>
          </div>
          <Favorite yes={liked} toggle={toggle} />
          <button className="btn" onClick={edit} aria-label="แก้ไขเพลง">
            <PencilSimpleIcon />
            <span>แก้ไขเพลง</span>
          </button>
        </div>
        <div className="tools">
          <div className="control">
            <span>{s.key ? "คีย์เพลง" : "คีย์ฝึก"}</span>
            <div className="stepper">
              <button
                aria-label="ลดคีย์"
                onClick={() => setTarget(changeKey(key, -1))}
              >
                <MinusIcon />
              </button>
              <select
                aria-label="เลือกคีย์"
                value={key}
                onChange={(e) => setTarget(e.target.value)}
              >
                {options.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
              <button
                aria-label="เพิ่มคีย์"
                onClick={() => setTarget(changeKey(key, 1))}
              >
                <PlusIcon />
              </button>
            </div>
            <button className="reset" onClick={() => setTarget(base)}>
              <ArrowCounterClockwiseIcon />
              {s.key ? "เดิม " + base : "เริ่มใหม่"}
            </button>
          </div>
          {s.chart && (
            <>
              <div className="control">
                <div className="stepper">
                  <button
                    disabled={font <= 15}
                    aria-label="ลดขนาด"
                    onClick={() => size(font - 2)}
                  >
                    A-
                  </button>
                  <button
                    disabled={font >= 37}
                    aria-label="เพิ่มขนาด"
                    onClick={() => size(font + 2)}
                  >
                    A+
                  </button>
                </div>
                <button
                  className="btn"
                  aria-pressed={playing}
                  onClick={() => play(!playing)}
                >
                  {playing ? <PauseIcon /> : <PlayIcon />}
                  {playing ? "หยุด" : "เลื่อนอัตโนมัติ"}
                </button>
              </div>
              {playing && (
                <input
                  aria-label="ความเร็ว"
                  type="range"
                  min="5"
                  max="80"
                  value={speed}
                  onChange={(e) => setSpeed(+e.target.value)}
                />
              )}
            </>
          )}
        </div>
        <div className="reader-body">
          {s.link && (
            <a
              className="btn sourceURL"
              href={s.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkSimpleIcon />
              เปิดเว็บต้นทาง
            </a>
          )}
          {s.chart ? (
            <>
              {chords.length > 0 && (
                <details className="grips">
                  <summary>
                    ผังจับคอร์ด <span>{chords.join("  ·  ")}</span>
                  </summary>
                  <div className="diagrams">
                    {chords.map((c) => (
                      <Diagram name={c} key={c} />
                    ))}
                  </div>
                </details>
              )}
              <div className="sheet" style={{ fontSize: font }}>
                {lines.map(({ inline, parts }, i) =>
                  inline ? (
                    <LyricLine key={i} parts={parts} />
                  ) : (
                    <div
                      key={i}
                      className={
                        parts.length === 1 &&
                        !parts[0].chord &&
                        /^(Intro|Verse|Pre-?Chorus|Chorus|Hook|Bridge|Solo|Instru|Outro)(\s+\d+)?$/i.test(
                          parts[0].text.trim(),
                        )
                          ? "section-label"
                          : ""
                      }
                    >
                      {parts.map((p, j) =>
                        p.chord ? <b key={j}>{p.text}</b> : p.text,
                      )}
                    </div>
                  ),
                )}
              </div>
            </>
          ) : (
            <>
              <div className="missing">
                <div>
                  <h2>ยังไม่มีคอร์ดของเพลงนี้</h2>
                  <p>เพิ่มคอร์ดที่คุณมีเพื่อปรับคีย์และเลื่อนหน้าอัตโนมัติ</p>
                </div>
                <button className="btn primary" onClick={edit}>
                  <MusicNotesPlusIcon />
                  เพิ่มคอร์ด
                </button>
              </div>
              <h3>ผังจับคอร์ดสำหรับฝึกในคีย์ {key}</h3>
              <div className="diagrams">
                {practiceKeys(key).map((c) => (
                  <Diagram name={c} key={c} />
                ))}
              </div>
            </>
          )}
          <div className="lookup">
            <h3>ค้นหาเพลงนี้บนเว็บอื่น</h3>
            <Sources query={s.title} />
          </div>
        </div>
      </section>
    </main>
  );
}
