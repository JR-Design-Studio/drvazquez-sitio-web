import type { ReactNode } from "react";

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
        <source
          src={`${base}-1440.mp4`}
          type='video/mp4; codecs="hvc1.1.6.L150.B0"'
          media="(min-width: 1921px), (min-width: 1024px) and (min-resolution: 1.5dppx)"
        />
        <source src={`${base}-1080.mp4`} type="video/mp4" />
      </video>
      {children}
    </section>
  );
}
