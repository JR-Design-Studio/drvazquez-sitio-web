import type { ReactNode } from "react";
import { HeroVideoPlayer } from "./HeroVideoPlayer";

/**
 * Full-width autoplaying, muted background video with an optional overlay.
 * Expects `/videos/<name>-720.mp4`, `-1080.mp4`, `-1440.mp4` (HEVC) and
 * `-poster.jpg`: phones get 720p, large or retina screens 1440p when the
 * browser can play HEVC, and everything else 1080p.
 */
export function HeroVideo({
  name,
  className = "",
  children,
}: {
  name: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <section className={`relative overflow-hidden ${className}`}>
      <HeroVideoPlayer name={name} />
      {children}
    </section>
  );
}
