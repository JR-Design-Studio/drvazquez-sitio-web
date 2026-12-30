"use client";

import type { ReactNode } from "react";

/**
 * Link to a section of the same page that scrolls there smoothly. Smooth
 * scrolling is only on during the jump: as a global style it would also animate
 * the browser's "back" button, from the top down to where the visitor was.
 */
export function JumpLink({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={`#${id}`}
      className={className}
      onClick={() => {
        const { style } = document.documentElement;
        style.scrollBehavior = "smooth";
        setTimeout(() => (style.scrollBehavior = ""), 1000);
      }}
    >
      {children}
    </a>
  );
}
