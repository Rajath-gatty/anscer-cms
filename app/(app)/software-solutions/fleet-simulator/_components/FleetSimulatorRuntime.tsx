"use client";

import { useDomRuntime } from "../../_lib/useDomRuntime";
import { initFleetSimulator } from "../_lib/fleet-simulator-runtime";

export function FleetSimulatorRuntime() {
  useDomRuntime("fleet-simulator-page", initFleetSimulator);
  return null;
}
