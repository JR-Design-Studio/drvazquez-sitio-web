/** Title from Sanity: words between *asterisks* are set in italics. */
export function ArticleTitle({ children }: { children: string }) {
  return children
    .split(/\*([^*]+)\*/)
    .map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}

/** Same title as plain text, for the browser tab and search engines. */
export const plainTitle = (title: string) => title.replaceAll("*", "");
