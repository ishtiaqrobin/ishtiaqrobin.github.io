"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { Toaster } from "sonner";
import { usePathname } from "next/navigation";
// Static import (NOT next/dynamic with ssr:false): the provider only
// touches Lenis/GSAP inside useEffect, so it is SSR-safe — and a
// dynamic ssr:false import here skipped the ENTIRE page content during
// prerender, leaving the first-load HTML blank (BAILOUT_TO_CLIENT_SIDE_RENDERING).
import SmoothScrollProvider from "@/providers/SmoothScrollProvider";

export default function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Dashboard route-এ Lenis smooth scroll disable
  // নাহলে inner overflow-y-auto scroll কাজ করে না
  const isDashboard = pathname?.includes("dashboard");

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <Toaster />
      {isDashboard ? (
        children
      ) : (
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      )}
    </NextThemesProvider>
  );
}
