import type { Metadata } from "next";
import "./pallet-buffer.css";
import { PalletBufferContent } from "./_components/PalletBufferContent";
import { PalletBufferRuntime } from "./_components/PalletBufferRuntime";

export const metadata: Metadata = {
  title: "Pallet Buffer Management | ANSCER Robotics",
  description:
    "Pallet buffer management by ANSCER Robotics: fixed vision cameras keep every buffer slot's status true, so an autonomous AMR fleet is always sent to the right pallet and the right free slot.",
  openGraph: {
    type: "website",
    title: "Pallet Buffer Management | ANSCER Robotics",
    description:
      "Fixed vision keeps a pallet buffer's digital twin continuously true, so a fully autonomous AMR fleet is always dispatched to the right slot.",
  },
};

export default function PalletBufferPage() {
  return (
    // `no-js` keeps scroll-reveal content visible until the runtime takes over.
    <main id="pallet-buffer-page" className="pb-page no-js">
      <PalletBufferContent />
      <PalletBufferRuntime />
    </main>
  );
}
