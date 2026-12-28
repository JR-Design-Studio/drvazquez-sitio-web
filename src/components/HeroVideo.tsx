import type { ReactNode } from "react";

/**
 * Full-width autoplaying, muted background video with an optional overlay.
 * Expects `/videos/<name>-720.mp4`, `/videos/<name>-1080.mp4` and
 * `/videos/<name>-poster.jpg`: phones get the 720p file, larger screens 1080p.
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
  const base = `/videos/${name}`;
  return (
    <section className={`relative overflow-hidden ${className}`}>
      <video
        className="absolute inset-0 size-full object-cover"
        poster={`${base}-poster.jpg`}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
      >
        <source
          src={`${base}-720.mp4`}
          type="video/mp4"
          media="(max-width: 767px)"
        />
        <source src={`${base}-1080.mp4`} type="video/mp4" />
      </video>
      {children}
    </section>
  );
}
