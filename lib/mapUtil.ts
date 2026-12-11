import type { StoreCity } from "./storeData";

export type MapMode = "ebo" | "tx" | "both";

export const countFor = (c: StoreCity, mode: MapMode) => (mode === "ebo" ? c.ebo : mode === "tx" ? c.tx : c.ebo + c.tx);
