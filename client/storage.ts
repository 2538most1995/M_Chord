import { initial, validLink, type Song } from "./library.ts";
import { allKeys, transposeChart } from "./chords.ts";
import { sheets } from "./sheets.ts";
import { progressions } from "./progressions.ts";
export type Collection = {
  songs: Song[];
  favorites: string[];
  recent: string[];
  targets: Record<string, string>;
};
export const storeKey = "mchord.collection.v1";
export function parseLibrary(raw: string): Collection {
  const data = JSON.parse(raw);
  const ids = new Set<string>();
  const invalid = () => {
    throw Error("ไฟล์ไม่ตรงกับรูปแบบคลังเพลงของ MChord");
  };
  if (
    !Array.isArray(data?.songs) ||
    !Array.isArray(data.favorites) ||
    !Array.isArray(data.recent) ||
    typeof data.targets !== "object" ||
    !data.targets
  )
    invalid();
  for (const s of data.songs) {
    if (
      !s ||
      ![
        s.id,
        s.title,
        s.singer,
        s.artist,
        s.link,
        s.chart,
        s.key,
        s.aliases,
      ].every((x) => typeof x === "string") ||
      !s.title.trim() ||
      !/^\w+$/.test(s.id) ||
      ids.has(s.id) ||
      !Array.isArray(s.groups) ||
      !s.groups.every((n: number) => [0, 1, 2, 3].includes(n)) ||
      !Number.isInteger(s.cover) ||
      s.cover < 0 ||
      s.cover > 24 ||
      (s.link && !validLink(s.link)) ||
      (s.key && !allKeys.includes(s.key))
    )
      invalid();
    ids.add(s.id);
  }
  const targets: Record<string, string> = {};
  for (const [id, key] of Object.entries(data.targets))
    if (typeof key === "string" && ids.has(id) && allKeys.includes(key))
      targets[id] = key;
  // Upgrade untouched entries in older browsers and backups, and replace
  // auto-seeded chord-only progressions once a full lyric sheet is added.
  // Keep personal edits, removed songs, and deliberate clears after upgrade.
  const catalog = new Map(
    initial.filter((s) => s.sheetLoaded).map((s) => [s.id, s]),
  );
  for (const song of data.songs as Song[]) {
    if (song.singer === "ยิ้ม") song.singer = "ยิม";
    const seed = catalog.get(song.id);
    if (!seed || seed.title !== song.title) continue;
    if (!song.singer && seed.singer) song.singer = seed.singer;
    const isAutoProgression =
      Boolean(sheets[song.title]) &&
      Boolean(progressions[song.title]) &&
      song.chart === progressions[song.title].chart;
    if (
      !isAutoProgression &&
      song.chart === seed.chart &&
      song.key &&
      song.key !== seed.key
    ) {
      song.chart = transposeChart(song.chart, seed.key, song.key);
      continue;
    }
    if (!isAutoProgression && (song.sheetLoaded || song.chart.trim())) continue;
    if (!isAutoProgression && song.key)
      targets[song.id] =
        song.key.replace(/m$/, "") + (seed.key.endsWith("m") ? "m" : "");
    else delete targets[song.id];
    song.chart = seed.chart;
    song.key = seed.key;
    song.sheetLoaded = true;
  }
  return {
    songs: data.songs,
    favorites: data.favorites.filter((x: string) => ids.has(x)),
    recent: data.recent.filter((x: string) => ids.has(x)),
    targets,
  };
}
export const defaults = {
  songs: initial,
  favorites: [],
  recent: [],
  targets: {},
};
export function backup(data: Collection) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  link.download = "MChord-" + new Date().toISOString().slice(0, 10) + ".json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
