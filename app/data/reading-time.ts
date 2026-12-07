/** Reading speed used for the "min read" label. */
export const WORDS_PER_MINUTE = 200;

export const wordCount = (body: string) => body.split(/\s+/).filter(Boolean).length;

export const readingMinutes = (body: string) =>
   Math.max(1, Math.round(wordCount(body) / WORDS_PER_MINUTE));
