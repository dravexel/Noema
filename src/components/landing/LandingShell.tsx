"use client";

import type { ReactNode } from "react";
import ClickSpark from "@/components/reactbits/ClickSpark";
import { useIsTouchDevice, usePrefersReducedMotion } from "./useEnvironment";

export function LandingShell({ children }: { children: ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  if (reducedMotion || isTouch) {
    return <>{children}</>;
  }

  return (
    <ClickSpark
      sparkColor={["#7C5CFF", "#22D3EE", "#EDEEF3"]}
      sparkSize={8}
      sparkRadius={18}
      sparkCount={7}
      duration={380}
    >
      {children}
    </ClickSpark>
  );
}
