import fs from "node:fs";
import path from "node:path";
import { createSeedState, SEED_VERSION } from "@/lib/db/seed-data";
import type { AppState } from "@/lib/types";

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "app-data.json");

type Persisted = AppState & { seedVersion: number };

let cache: AppState | null = null;

function ensureDir() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

export function getState(): AppState {
  if (cache) return cache;

  ensureDir();
  if (fs.existsSync(dataFile)) {
    const parsed = JSON.parse(fs.readFileSync(dataFile, "utf8")) as Persisted;
    if (parsed.seedVersion === SEED_VERSION) {
      cache = parsed;
      return cache;
    }
  }

  cache = createSeedState();
  persist();
  return cache;
}

function persist() {
  if (!cache) return;
  ensureDir();
  const payload: Persisted = { ...cache, seedVersion: SEED_VERSION };
  fs.writeFileSync(dataFile, JSON.stringify(payload, null, 2));
}

export function mutate<T>(fn: (state: AppState) => T): T {
  const state = getState();
  const result = fn(state);
  persist();
  return result;
}

export function resetStore() {
  cache = createSeedState();
  persist();
  return cache;
}
