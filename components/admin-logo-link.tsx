"use client";

import Image from "next/image";
import { useCallback, useRef } from "react";
import { assets } from "@/data/site";

const REQUIRED_CLICKS = 5;
const RESET_MS = 4000;

function goToAdminLogin() {
  const path = "/admin/login";
  try {
    if (window.top && window.top !== window) {
      window.top.location.href = path;
      return;
    }
  } catch {
    // cross-origin parent; fall through
  }
  window.location.href = path;
}

export function AdminLogoLink() {
  const clickCount = useRef(0);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTapMs = useRef(0);

  const scheduleReset = useCallback(() => {
    if (resetTimer.current) {
      clearTimeout(resetTimer.current);
    }
    resetTimer.current = setTimeout(() => {
      clickCount.current = 0;
    }, RESET_MS);
  }, []);

  const registerTap = useCallback(() => {
    const now = Date.now();
    if (now - lastTapMs.current < 120) {
      return;
    }
    lastTapMs.current = now;

    clickCount.current += 1;
    scheduleReset();

    if (clickCount.current >= REQUIRED_CLICKS) {
      clickCount.current = 0;
      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
      }
      goToAdminLogin();
    }
  }, [scheduleReset]);

  return (
    <button
      type="button"
      className="shrink-0 cursor-pointer border-0 bg-transparent p-0 touch-manipulation active:opacity-80"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        registerTap();
      }}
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