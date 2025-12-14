"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

// Pages that should not redirect on reload
const allowedPaths = ["/", "/thoughts", "/builds"];

export function ReloadRedirect() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Check if this is a page reload (not initial navigation)
    const navigationEntries = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    const isReload = navigationEntries.length > 0 && navigationEntries[0].type === "reload";

    // Check if current path is allowed
    const isAllowedPath = allowedPaths.some(path => pathname === path || pathname.startsWith("/thoughts/") || pathname.startsWith("/builds/"));

    // If it's a reload and we're not on an allowed path, redirect to home
    if (isReload && !isAllowedPath) {
      router.replace("/");
    }
  }, [pathname, router]);

  return null;
}

