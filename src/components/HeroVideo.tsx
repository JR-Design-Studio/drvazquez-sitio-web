import type { ReactNode } from "react";
import { preload } from "react-dom";
import { HeroVideoPlayer } from "./HeroVideoPlayer";

/**
 * Full-width autoplaying, muted background video with an optional overlay.
 * Expects `/videos/<name>-720.mp4`, `-1080.mp4`, `-1440.mp4` (HEVC) and
 * `-poster.jpg`: phones get 720p, large or retina screens 1440p when the
 * browser can play HEVC, and everything else 1080p.
 * The 720p files stop before the white ending with the logo, so phones loop
 * without a white flash; the others keep it. `hero-inicio` has no such ending:
 * its fade from and to black is cut in every size.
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
  preload(`/videos/${name}-poster.jpg`, { as: "image", fetchPriority: "high" });
  return (
    <section className={`relative overflow-hidden ${className}`}>
      <HeroVideoPlayer name={name} />
      {children}
    </section>
  );
}
