const SYMBOLS: Record<string, string> = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>' };

// Text written for web pages has codes in it, so an apostrophe arrives as &#39;.
export const readable = (text: string) =>
  text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&(\w+);/g, (written, name) => SYMBOLS[name] ?? written);
