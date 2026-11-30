"use client";

import { useDomRuntime } from "../../_lib/useDomRuntime";
import { initAcs } from "../_lib/acs-runtime";

export function AcsRuntime() {
  useDomRuntime("acs-page", initAcs);
  return null;
}
