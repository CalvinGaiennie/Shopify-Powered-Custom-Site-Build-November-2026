"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useRef } from "react";
import { assets } from "@/data/site";

const REQUIRED_CLICKS = 5;
/** Time allowed between consecutive taps before the counter resets. */
const RESET_MS = 3500;

export function AdminLogoLink() {
  const router = useRouter();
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

  const scrollToHome = useCallback(() => {
    document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const onLogoClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      clickCount.current += 1;
      scheduleReset();

      if (clickCount.current >= REQUIRED_CLICKS) {
        clickCount.current = 0;
        if (resetTimer.current) {
          clearTimeout(resetTimer.current);
        }
        router.push("/admin/login");
        return;
      }

      scrollToHome();
    },
    [router, scheduleReset, scrollToHome],
  );

  return (
    <Link href="#home" className="shrink-0" onClick={onLogoClick} prefetch={false}>
      <Image
        src={assets.logo}
        alt="Michael Scott Boudreaux"
        width={150}
        height={150}
        className="h-12 w-auto md:h-[82px]"
        priority
      />
    </Link>
  );
}