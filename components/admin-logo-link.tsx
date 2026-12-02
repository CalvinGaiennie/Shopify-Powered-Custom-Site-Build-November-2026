"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { assets } from "@/data/site";

const REQUIRED_CLICKS = 5;
const RESET_MS = 4500;

function goToAdminLogin() {
  const path = "/admin/login";
  try {
    if (window.top && window.top !== window) {
      window.top.location.href = path;
      return;
    }
  } catch {
    // ignore cross-origin frame access errors
  }
  window.location.href = path;
}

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

  const handleTap = useCallback(() => {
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

  useEffect(() => {
    return () => {
      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
      }
    };
  }, []);

  return (
    <button
      type="button"
      className="shrink-0 cursor-pointer border-0 bg-transparent p-1 touch-manipulation active:opacity-75"
      onMouseDown={(event) => {
        event.preventDefault();
      }}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        handleTap();
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleTap();
        }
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