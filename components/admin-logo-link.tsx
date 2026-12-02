"use client";

import Image from "next/image";
import { useCallback, useRef } from "react";
import { assets } from "@/data/site";

const REQUIRED_CLICKS = 5;
/** Time allowed between consecutive taps before the counter resets. */
const RESET_MS = 3500;

export function AdminLogoLink() {
  const clickCount = useRef(0);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleReset = useCallback(() => {
    if (resetTimer.current) {
      clearTimeout(resetTimer.current);
    }
    resetTimer.current = setTimeout(() => {
      clickCount.current = 0;
    }, RESET_MS);
  }, []);

  const onLogoPointerDown = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      if (event.button !== 0) {
        return;
      }
      event.preventDefault();
      clickCount.current += 1;
      scheduleReset();

      if (clickCount.current >= REQUIRED_CLICKS) {
        clickCount.current = 0;
        if (resetTimer.current) {
          clearTimeout(resetTimer.current);
        }
        window.location.assign("/admin/login");
      }
    },
    [scheduleReset],
  );

  return (
    <button
      type="button"
      className="shrink-0 cursor-pointer border-0 bg-transparent p-0 touch-manipulation"
      onPointerDown={onLogoPointerDown}
      aria-label="Michael Scott Boudreaux"
    >
      <Image
        src={assets.logo}
        alt=""
        width={150}
        height={150}
        className="pointer-events-none h-12 w-auto select-none md:h-[82px]"
        draggable={false}
        priority
      />
    </button>
  );
}