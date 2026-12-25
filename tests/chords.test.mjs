import { test } from "node:test";
import assert from "node:assert/strict";
import {
  transpose,
  transposeChart,
  parseChart,
  readSheet,
  changeKey,
  shape,
  practiceKeys,
  allKeys,
} from "../client/chords.ts";
import { initial, order, validLink, titleFromUrl } from "../client/library.ts";
import { sheets as transcribedSheets } from "../client/sheets.ts";
import { progressions } from "../client/progressions.ts";
import { parseLibrary, defaults } from "../client/storage.ts";
import { enqueueOp } from "../client/offline.ts";
test("set lists preserve order, singer and instructed key", () => {
  assert.deepEqual(
    order.map((set) => set.length),
    [72, 17, 19, 3],
  );
  assert.equal(initial.length, 104);
  assert.equal(initial.filter((s) => s.groups.length > 1).length, 7);
  assert.deepEqual(
    order[3].map((id) => initial.find((s) => s.id === id).title),
    ["ไม่อยากพกเมีย", "ปูไข่ไก่หลง", "วณิพก"],
  );
  assert.equal(initial[23].singer, "เดือน");
  assert.equal(initial[23].key, "D");
  assert.equal(initial.filter((s) => s.singer === "ยิม").length, 12);
  assert.equal(initial.filter((s) => s.singer === "ยิ้ม").length, 0);
  assert.equal(initial.filter((s) => s.singer === "นิติ").length, 30);
  assert.equal(initial.find((s) => s.id === "5").singer, "ดรีม");
  assert.equal(initial.find((s) => s.id === "26").singer, "ยิม");
  assert.equal(initial.find((s) => s.id === "70").singer, "นิติ");
  assert.equal(initial.find((s) => s.id === "71").singer, "นิติ");
  assert.equal(initial.find((s) => s.id === "100").singer, "นิติ");
  for (const id of ["63", "101", "102", "103"]) {
    assert.equal(initial.find((s) => s.id === id).singer, "");
  }
});
test("move chord roots and bass, keep chord quality and preserve original spelling at reset", () => {
  assert.equal(transpose("C/G", 2), "D/A");
  assert.equal(transpose("Am7", -2), "Gm7");
  assert.equal(transpose("B♭maj7/F", 12), "B♭maj7/F");
  assert.equal(transpose("G#sus4/B", 2, true), "Bbsus4/Db");
  assert.equal(transpose("Bm7b5", 2), "C#m7b5");
  assert.equal(changeKey("Cm", -1), "Bm");
  assert.equal(changeKey("B", 1), "C");
  assert.equal(transpose("Chorus", 2), "Chorus");
});
test("chord lines, section headings, repeat signs and ChordPro lyrics", () => {
  const parsed = parseChart(
    "Intro: | C    G/B | (x2)\n[A7]ลอง [Dm]ฝึก\nA song in C\nN.C. Am7",
    "C",
    "F",
  );
  assert.deepEqual(parsed.chords, ["F", "C/E", "D7", "Gm", "Dm7"]);
  assert.equal(parsed.lines[2].parts[0].text, "A song in C");
  assert.equal(parsed.lines[1].parts[1].text, "ลอง ");
});
test("metadata is read from supplied chordpro sheets", () => {
  assert.deepEqual(
    readSheet("{title: demo}\r\n{artist: test}\r\n{key: B♭m}\r\n[Ab]test"),
    { title: "demo", artist: "test", key: "Bbm", chart: "[Ab]test" },
  );
});
test("practice diagrams and fret offsets", () => {
  for (const key of ["C", "F", "B", "Em", "Bb", "C#m"])
    for (const name of practiceKeys(key))
      assert.equal(shape(name)?.frets.length, 6);
  assert.deepEqual(shape("Bm"), { start: 2, frets: "x13321" });
  assert.equal(shape("C/E"), null);
});
test("links allow http(s) only and derive a title from encoded song paths", () => {
  assert.equal(validLink("javascript:alert(1)"), false);
  assert.equal(titleFromUrl("https://www.dochord.com/category/สากล/"), "");
  assert.equal(
    titleFromUrl(
      "https://chordtabs.in.th/42-คอร์ด-" + encodeURIComponent("เพลงทดสอบ"),
    ),
    "เพลงทดสอบ",
  );
});
test("backup roundtrip and malformed input", () => {
  assert.deepEqual(parseLibrary(JSON.stringify(defaults)), defaults);
  assert.throws(() => parseLibrary('{"songs":[null]}'));
  assert.throws(() =>
    parseLibrary(
      JSON.stringify({
        ...defaults,
        songs: [{ ...initial[0], link: "data:text/html,wrong" }],
      }),
    ),
  );
});

test("all 104 songs have valid keys and movable chord charts (97 full sheets + 7 chord progressions)", () => {
  const ready = initial.filter((s) => s.chart);
  assert.equal(ready.length, 104);
  assert.equal(Object.keys(transcribedSheets).length, 97);
  const chordOnlyCount = initial.filter(
    (s) => !transcribedSheets[s.title],
  ).length;
  assert.equal(chordOnlyCount, 7);
  assert.equal(ready.find((s) => s.title === "ดวงเดือน").key, "E");
  assert.equal(ready.find((s) => s.title === "เล่นของสูง").key, "D");

  for (const song of ready) {
    assert.ok(
      allKeys.includes(song.key),
      `invalid key "${song.key}" for ${song.title}`,
    );
    const parsed = parseChart(song.chart, song.key, song.key);
    const minChords = song.title === "ไอติม" ? 1 : 2;
    assert.ok(
      parsed.chords.length >= minChords,
      `too few chords for ${song.title}: ${parsed.chords}`,
    );
    // Every bar line containing "|" must parse at least one chord.
    for (const line of parsed.lines) {
      const text = line.parts.map((p) => p.text).join("");
      if (text.includes("|")) {
        assert.ok(
          line.parts.some((p) => p.chord),
          `unparsed chord line in ${song.title}: ${text}`,
        );
      }
    }
    if (transcribedSheets[song.title]) {
      assert.ok(
        parsed.lines.some((line) => line.inline),
        `missing inline chord markers in ${song.title}`,
      );
      assert.match(song.chart, /[ก-ฮ]/);
    } else {
      assert.ok(progressions[song.title], `unexpected song ${song.title}`);
    }
    const parts = parsed.lines.flatMap((line) => line.parts);
    assert.ok(
      parts.every((p) => !/[\[\]]/.test(p.text)),
      `stray brackets in ${song.title}`,
    );
    for (let step = 1; step <= 11; step++) {
      const moved = parseChart(
        song.chart,
        song.key,
        changeKey(song.key, step),
      ).lines.flatMap((line) => line.parts);
      assert.equal(moved.length, parts.length);
      assert.ok(
        moved.every((part, index) =>
          part.chord
            ? part.text !== parts[index].text
            : part.text === parts[index].text,
        ),
        `transpose failed at step ${step} for ${song.title}`,
      );
    }
  }
});
test("upgrading a previous chord-progression collection replaces auto-seeded progressions with new full lyric sheets without touching user edits", () => {
  const prev = JSON.parse(JSON.stringify(defaults));
  for (const s of prev.songs) {
    if (progressions[s.title]) {
      s.chart = progressions[s.title].chart;
      s.key = progressions[s.title].key;
      s.sheetLoaded = true;
    }
  }
  const customIdx = prev.songs.findIndex((s) => s.title === "Move On แบบใด");
  prev.songs[customIdx].chart = "[G]คอร์ดที่แก้เอง";
  prev.songs[customIdx].key = "G";
  const upgraded = parseLibrary(JSON.stringify(prev));
  assert.equal(upgraded.songs.filter((s) => s.chart).length, 104);
  assert.equal(upgraded.songs[customIdx].chart, "[G]คอร์ดที่แก้เอง");
  assert.equal(upgraded.songs[customIdx].key, "G");
  assert.equal(upgraded.songs[23].key, "D");
  assert.equal(upgraded.songs[23].chart, transcribedSheets["เล่นของสูง"].chart);
  assert.match(
    upgraded.songs.find((s) => s.title === "ยายแล่ม").chart,
    /ยาย\[Dm\]แล่ม/,
  );
});
test("transposeChart shifts both chord lines and inline markers and respells enharmonic keys", () => {
  const itim = transcribedSheets["ไอติม"];
  const shifted = transposeChart(itim.chart, "G#m", "Gm");
  assert.match(shifted, /^Intro\nGm\n\n\[Gm\]Hello/);
  assert.doesNotMatch(shifted, /G#m/);
  assert.deepEqual(parseChart(shifted, "Gm", "Gm").chords, ["Gm"]);

  const enharmonic = transposeChart("Intro\nG#m\n\n[G#m]ทดสอบ", "G#m", "Abm");
  assert.equal(enharmonic, "Intro\nAbm\n\n[Abm]ทดสอบ");

  const moveOn = transcribedSheets["Move On แบบใด"];
  const moveOnD = transposeChart(moveOn.chart, "E", "D");
  assert.match(moveOnD, /^Intro\nD \| D \| A \| A\nBm \| Bm \| G \| G/);
  assert.match(moveOnD, /\[D\]เธอจากฉันไป/);
});
test("parseLibrary auto-repairs songs whose starting key was changed before transpose-on-edit existed", () => {
  const saved = JSON.parse(JSON.stringify(defaults));
  const itim = saved.songs.find((s) => s.title === "ไอติม");
  itim.key = "Gm";
  const repaired = parseLibrary(JSON.stringify(saved));
  const fixed = repaired.songs.find((s) => s.title === "ไอติม");
  assert.equal(fixed.key, "Gm");
  assert.deepEqual(parseChart(fixed.chart, fixed.key, fixed.key).chords, [
    "Gm",
  ]);
  // Running parseLibrary again must not double-transpose.
  const secondPass = parseLibrary(JSON.stringify(repaired)).songs.find(
    (s) => s.title === "ไอติม",
  );
  assert.equal(secondPass.chart, fixed.chart);
});
test("old collections receive sheets once without replacing edits, favorites or deletions", () => {
  const old = JSON.parse(JSON.stringify(defaults));
  old.songs = old.songs.slice(0, 7);
  for (const s of old.songs) {
    delete s.sheetLoaded;
    s.chart = "";
    s.key = "";
  }
  old.songs[0].chart = "[Am]ทดสอบ";
  old.songs[0].key = "Am";
  old.songs[3].title = "เปลี่ยนชื่อเพลงแล้ว";
  old.favorites = ["1", "2"];
  old.recent = ["2"];
  old.targets = { 1: "Bm", 2: "C" };
  const upgraded = parseLibrary(JSON.stringify(old));
  assert.equal(upgraded.songs.length, 7);
  assert.deepEqual(upgraded.songs[0], old.songs[0]);
  assert.equal(upgraded.songs[1].chart, initial[1].chart);
  assert.equal(upgraded.songs[3].chart, "");
  assert.deepEqual(upgraded.targets, { 1: "Bm" });
  assert.deepEqual(upgraded.recent, old.recent);
  assert.deepEqual(upgraded.favorites, old.favorites);
  upgraded.songs[1].chart = "";
  assert.equal(parseLibrary(JSON.stringify(upgraded)).songs[1].chart, "");
});
test("offline sync queue coalesces repeated updates and supersedes on delete or replace_all", () => {
  let q = [];
  q = enqueueOp(q, { action: "set_target", payload: { id: "1", key: "B" } });
  q = enqueueOp(q, { action: "set_target", payload: { id: "1", key: "C" } });
  q = enqueueOp(q, {
    action: "toggle_favorite",
    payload: { id: "1", liked: true },
  });
  q = enqueueOp(q, { action: "set_target", payload: { id: "2", key: "F" } });
  assert.equal(q.length, 3);
  assert.deepEqual(q[0], {
    action: "set_target",
    payload: { id: "1", key: "C" },
  });
  assert.deepEqual(q[1], {
    action: "toggle_favorite",
    payload: { id: "1", liked: true },
  });

  // Deleting song 1 clears earlier ops for song 1 while keeping song 2 intact.
  q = enqueueOp(q, { action: "delete_song", payload: { id: "1" } });
  assert.deepEqual(
    q.map((x) => `${x.action}:${x.payload.id}`),
    ["set_target:2", "delete_song:1"],
  );

  // replace_all supersedes the entire queue.
  q = enqueueOp(q, { action: "replace_all", payload: defaults });
  assert.equal(q.length, 1);
  assert.equal(q[0].action, "replace_all");
});
