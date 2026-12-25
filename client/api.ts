import { type Song } from "./library";
import { type Collection, parseLibrary } from "./storage";
import { type PendingOp } from "./offline";

const endpoint = "./api/index.php";

async function post(action: string, payload: unknown): Promise<boolean> {
  try {
    const res = await fetch(`${endpoint}?action=${action}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const ct = res.headers.get("content-type") || "";
    if (!res.ok || !ct.includes("application/json")) return false;
    const data = await res.json();
    return Boolean(data?.ok);
  } catch {
    return false;
  }
}

export const sendApiAction = (action: PendingOp["action"], payload: unknown) =>
  post(action, payload);

export async function flushPendingOps(
  ops: PendingOp[],
): Promise<{ ok: boolean; remaining: PendingOp[] }> {
  for (let i = 0; i < ops.length; i++) {
    const ok = await post(ops[i].action, ops[i].payload);
    if (!ok) return { ok: false, remaining: ops.slice(i) };
  }
  return { ok: true, remaining: [] };
}

export async function loadRemote(): Promise<Collection | null> {
  try {
    const res = await fetch(endpoint, { cache: "no-store" });
    const ct = res.headers.get("content-type") || "";
    if (!res.ok || !ct.includes("application/json")) return null;
    const body = await res.json();
    if (!body?.ok || !Array.isArray(body.songs)) return null;
    return parseLibrary(
      JSON.stringify({
        songs: body.songs,
        favorites: Array.isArray(body.favorites) ? body.favorites : [],
        recent: Array.isArray(body.recent) ? body.recent : [],
        targets:
          body.targets && typeof body.targets === "object" ? body.targets : {},
      }),
    );
  } catch {
    return null;
  }
}

export const apiSaveSong = (song: Song) => post("save_song", { song });
export const apiDeleteSong = (id: string) => post("delete_song", { id });
export const apiSetTarget = (id: string, key: string) =>
  post("set_target", { id, key });
export const apiToggleFavorite = (id: string, liked: boolean) =>
  post("toggle_favorite", { id, liked });
export const apiMarkRecent = (id: string) => post("mark_recent", { id });
export const apiReplaceAll = (collection: Collection) =>
  post("replace_all", collection);
