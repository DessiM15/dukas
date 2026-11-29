import type { Metadata } from "next";
import { MonumentHome } from "@/components/home/MonumentHome";
import { HomeLower } from "@/components/home/HomeLower";

export const metadata: Metadata = { title: "The Monument" };

export default function Monument() {
  return (
    <MonumentHome>
      <HomeLower />
    </MonumentHome>
  );
}
