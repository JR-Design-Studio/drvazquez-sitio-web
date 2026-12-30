/*
 * Gray block with a moving light, shown in place of a photo while it loads.
 * It is an animated SVG because next/image takes it as the background of the
 * <img> and removes it by itself once the photo is ready.
 */
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><style>
.l{animation:m 1.5s ease-in-out infinite}
@keyframes m{from{transform:translateX(-60%)}to{transform:translateX(100%)}}
@media (prefers-reduced-motion:reduce){.l{display:none}}
</style><defs><linearGradient id="g"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<rect width="100%" height="100%" fill="#d3d9de"/><rect class="l" width="60%" height="100%" fill="url(#g)"/></svg>`;

export const SKELETON = `data:image/svg+xml;base64,${btoa(svg.replaceAll("\n", ""))}` as const;
