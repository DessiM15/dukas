import type { Metadata } from "next";
import { Confirmed } from "@/components/Confirmed";

export const metadata: Metadata = { title: "Order received" };

export default function ConfirmedPage() {
  return <Confirmed />;
}
