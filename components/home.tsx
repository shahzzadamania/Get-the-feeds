"use client";
import type { MouseEvent } from "react";
import { replayNavigate } from "@/lib/navigation";
import MarketingHome from "@landing/app/page";

/** Keep the marketing page from main; route every preview CTA into the real replay. */
export function Home({ startHref }: { startHref: string }) {
  const preview = (event: MouseEvent<HTMLDivElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const link = (event.target as HTMLElement).closest("a");
    if (link?.getAttribute("href") !== "/start") return;
    event.preventDefault();
    replayNavigate(startHref);
  };
  return (
    <div className="marketing-page" onClickCapture={preview}>
      <MarketingHome />
    </div>
  );
}
