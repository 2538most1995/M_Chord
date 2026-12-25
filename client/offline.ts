import { type Song } from "./library.ts";
import { type Collection } from "./storage.ts";

export type PendingOp =
  | { action: "save_song"; payload: { song: Song } }
  | { action: "delete_song"; payload: { id: string } }
  | { action: "set_target"; payload: { id: string; key: string } }
  | { action: "toggle_favorite"; payload: { id: string; liked: boolean } }
  | { action: "mark_recent"; payload: { id: string } }
  | { action: "replace_all"; payload: Collection };

const pendingKey = "mchord.pendingSync.v1";
const backendKey = "mchord.hasBackend.v1";

function opSongId(op: PendingOp): string | null {
  if (op.action === "save_song") return op.payload.song.id;
  if (op.action === "replace_all") return null;
  return op.payload.id;
}

export function enqueueOp(queue: PendingOp[], op: PendingOp): PendingOp[] {
  if (op.action === "replace_all") return [op];
  const id = opSongId(op);
  if (op.action === "delete_song" && id) {
    const filtered = queue.filter(
      (item) => item.action === "replace_all" || opSongId(item) !== id,
    );
    return [...filtered, op];
  }
  const filtered = queue.filter(
    (item) => !(item.action === op.action && opSongId(item) === id),
  );
  return [...filtered, op];
}

export function readPendingOps(): PendingOp[] {
  try {
    const raw = localStorage.getItem(pendingKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writePendingOps(ops: PendingOp[]) {
  try {
    if (ops.length) localStorage.setItem(pendingKey, JSON.stringify(ops));
    else localStorage.removeItem(pendingKey);
  } catch {}
}

export function hasKnownBackend(): boolean {
  try {
    return localStorage.getItem(backendKey) === "true";
  } catch {
    return false;
  }
}

export function markBackendKnown() {
  try {
    localStorage.setItem(backendKey, "true");
  } catch {}
}

export function registerServiceWorker(onReady: () => void) {
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker
    .register("./sw.js")
    .then(() => navigator.serviceWorker.ready)
    .then(() => onReady())
    .catch(() => {});
}
