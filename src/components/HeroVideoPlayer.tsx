"use client";

import { useLayoutEffect, useRef } from "react";
import { SKELETON } from "@/lib/skeleton";

/** The player that was on screen a moment ago, while a page change is applied. */
let handover: { name: string; video: HTMLVideoElement } | null = null;

const markup = (name: string) => {
  const base = `/videos/${name}`;
  return `<video class="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500" autoplay muted loop playsinline preload="metadata" aria-hidden="true">
<source src="${base}-720.mp4" type="video/mp4" media="(max-width: 767px)">
<source src="${base}-1440.mp4" type='video/mp4; codecs="hvc1.1.6.L150.B0"' media="(min-width: 1921px), (min-width: 1024px) and (min-resolution: 1.5dppx)">
<source src="${base}-1080.mp4" type="video/mp4">
</video>`;
};

/**
 * Background video. When the language changes, the same <video> element moves
 * to the new page, so it keeps playing instead of starting over. React does
 * not manage the element (it is plain HTML), which is what allows moving it.
 */
export function HeroVideoPlayer({ name }: { name: string }) {
  const box = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = box.current!;
    if (handover?.name === name) {
      if (handover.video.parentElement !== el) el.replaceChildren(handover.video);
    } else if (!el.firstElementChild) {
      el.innerHTML = markup(name); // its player had moved to another page
    }
    handover = null;
    // Browsers pause a video that moves; autoplay may also be blocked
    const player = el.querySelector("video");
    player?.play().catch(() => {});
    // Until it really moves, the poster behind it is what is seen
    const reveal = () => {
      if (player!.currentTime > 0) player!.style.opacity = "1";
    };
    player?.addEventListener("timeupdate", reveal);

    return () => {
      player?.removeEventListener("timeupdate", reveal);
      const video = el.querySelector("video");
      if (!video) return;
      const mine = { name, video };
      handover = mine;
      setTimeout(() => {
        if (handover !== mine) return;
        handover = null; // nobody took it: the visitor went to another page
        video.pause();
      }, 500);
    };
  }, [name]);

  // The poster is the background and the video fades in over it: with the
  // video's own `poster` there is a flash between the photo and its first frame.
  const poster = `url(/videos/${name}-poster.jpg)`;
  return (
    <div
      ref={box}
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `${poster}, url(${SKELETON})` }}
      dangerouslySetInnerHTML={{ __html: markup(name) }}
    />
  );
}
