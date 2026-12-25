const sharps = "C C# D D# E F F# G G# A A# B".split(" ");
const flats = "C Db D Eb E F Gb G Ab A Bb B".split(" ");
export const keys = "C C# Db D D# Eb E F F# Gb G G# Ab A A# Bb B".split(" ");
export const allKeys = keys.concat(keys.map((n) => n + "m"));
const pitches: Record<string, number> = {
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11,
};
export const mod = (n: number) => ((n % 12) + 12) % 12;
export function pitch(note: string) {
  return mod(
    pitches[note[0]] +
      (["b", "♭"].includes(note[1])
        ? -1
        : ["#", "♯"].includes(note[1])
          ? 1
          : 0),
  );
}
const prefersFlats = (key: string) =>
  key.includes("b") || ["F", "Dm", "Gm", "Cm", "Fm"].includes(key);
export function changeKey(key: string, step: number) {
  const minor = key.endsWith("m");
  const p = mod(pitch(key) + step);
  const table =
    key.includes("b") || (!key.includes("#") && [3, 8, 10].includes(p))
      ? flats
      : sharps;
  return table[p] + (minor ? "m" : "");
}
export function practiceKeys(key: string) {
  const minor = key.endsWith("m");
  const scale = minor ? [0, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9];
  return scale.map(
    (step, i) =>
      (prefersFlats(key) ? flats : sharps)[mod(pitch(key) + step)] +
      ((minor ? [0, 2, 3] : [1, 2, 5]).includes(i) ? "m" : ""),
  );
}

const chordPattern =
  /^([A-G][b#♯♭]?)((?:(?:maj|min|dim|aug|add|sus|omit|no|m|M|Δ|ø|°|\+|-|[b#♯♭]?\d|\([b#♯♭\d,+-]+\)|\/\d))*)(?:\/([A-G][b#♯♭]?))?$/;
export function transpose(
  chord: string,
  step: number,
  flat = false,
  respell = false,
) {
  const m = chordPattern.exec(chord);
  if (!m || (mod(step) === 0 && !respell)) return chord;
  const move = (s: string) => (flat ? flats : sharps)[mod(pitch(s) + step)];
  return move(m[1]) + m[2] + (m[3] ? "/" + move(m[3]) : "");
}
export type Part = { text: string; chord?: boolean };
export function parseChart(chart: string, from: string, to: string) {
  const step = pitch(to) - pitch(from);
  const respell = from !== to && prefersFlats(to) !== prefersFlats(from);
  const move = (s: string) => transpose(s, step, prefersFlats(to), respell);
  const chords = new Set<string>();
  const lines = chart
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => {
      const parts: Part[] = [];
      const add = (token: string) => {
        const text = move(token);
        parts.push({ text, chord: true });
        chords.add(text);
      };
      // ChordPro inline markers are explicit. Plain chord lines must contain only
      // chords, separators and optional section labels so that lyrics stay intact.
      if (/\[[^\]]+\]/.test(line)) {
        const chunks = line.split(/(\[[^\]]+\])/g);
        if (chunks.some((s, i) => i % 2 && chordPattern.test(s.slice(1, -1)))) {
          chunks.forEach((s, i) => {
            if (i % 2 && chordPattern.test(s.slice(1, -1))) add(s.slice(1, -1));
            else if (s) parts.push({ text: s });
          });
          return { inline: true, parts };
        }
      }
      const label =
        line.match(
          /^(\s*(?:\[[^\]]+\]|(?:intro|verse|chorus|outro|solo|bridge|pre[- ]?chorus|hook|ท่อนฮุก|ท่อนร้อง|ดนตรี|อินโทร)\s*\d*\s*[:：]?)\s*)/i,
        )?.[0] || "";
      const tokens = line
        .slice(label.length)
        .split(/(N\.?C\.?|[\s|:,·%]+|\(?[xX×]\d+\)?|\s*\/\s+|\s+\/\s*|\.+)/)
        .filter(Boolean);
      const isChord = (s: string) =>
        chordPattern.test(s.replace(/^\((.*)\)$/, "$1"));
      if (
        tokens.some(isChord) &&
        tokens.every(
          (s) =>
            isChord(s) ||
            /^(?:[\s|:,·%/.]+|\(?[xX×]\d+\)?|N\.?C\.?|-)$/i.test(s),
        )
      ) {
        if (label) parts.push({ text: label });
        tokens.forEach((s) => {
          if (!isChord(s)) parts.push({ text: s });
          else if (s.startsWith("(")) {
            parts.push({ text: "(" });
            add(s.slice(1, -1));
            parts.push({ text: ")" });
          } else add(s);
        });
      } else parts.push({ text: line });
      return { inline: false, parts };
    });
  return { lines, chords: [...chords] };
}

export function transposeChart(chart: string, from: string, to: string) {
  if (!chart || !from || !to || from === to) return chart;
  return parseChart(chart, from, to)
    .lines.map(({ inline, parts }) =>
      parts
        .map((p) => (inline && p.chord ? "[" + p.text + "]" : p.text))
        .join(""),
    )
    .join("\n");
}

export function readSheet(content: string) {
  const fields: Record<string, string> = {};
  const chart = content
    .replace(
      /^\s*\{(title|t|artist|subtitle|key)\s*:\s*([^}\n]+)\}\s*$/gim,
      (_, name, s) => {
        fields[name.toLowerCase()] = s.trim();
        return "";
      },
    )
    .replace(/^\n+/, "")
    .trimEnd();
  const key = fields.key?.replace(/♯/g, "#").replace(/♭/g, "b");
  return {
    title: fields.title || fields.t,
    artist: fields.artist || fields.subtitle,
    key: allKeys.includes(key) ? key : "",
    chart,
  };
}

// E A D G B e, low to high. Use open shapes, then movable barre shapes.
const open: Record<string, string> = {
  C: "x32010",
  A: "x02220",
  G: "320003",
  E: "022100",
  D: "xx0232",
  Am: "x02210",
  Em: "022000",
  Dm: "xx0231",
  C7: "x32310",
  A7: "x02020",
  G7: "320001",
  E7: "020100",
  D7: "xx0212",
  Am7: "x02010",
  Em7: "020000",
  Dm7: "xx0211",
  B7: "x21202",
  Cmaj7: "x32000",
  Dmaj7: "xx0222",
  Amaj7: "x02120",
};
export function shape(chord: string) {
  if (open[chord]) return { start: 1, frets: open[chord] };
  const m = /^([A-G][b#♯♭]?)(m|7|m7|maj7)?$/.exec(chord);
  if (!m) return null;
  const e = mod(pitch(m[1]) - 4),
    a = mod(pitch(m[1]) - 9);
  const shapes: Record<string, string[]> = {
    "": ["133211", "x13331"],
    m: ["133111", "x13321"],
    "7": ["131211", "x13131"],
    m7: ["131111", "x13121"],
    maj7: ["132211", "x13231"],
  };
  const start = Math.min(e, a);
  const frets = shapes[m[2] || ""][a < e ? 1 : 0];
  return start === 0
    ? { start: 1, frets: frets.replace(/\d/g, (n) => String(+n - 1)) }
    : { start, frets };
}
