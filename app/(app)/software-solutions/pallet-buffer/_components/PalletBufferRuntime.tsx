"use client";

import { useDomRuntime } from "../../_lib/useDomRuntime";
import { initPalletBuffer } from "../_lib/pallet-buffer-runtime";

export function PalletBufferRuntime() {
  useDomRuntime("pallet-buffer-page", initPalletBuffer);
  return null;
}
