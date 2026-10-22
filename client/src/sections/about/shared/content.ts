import type { Lang } from "../../../context/language";

/** Page copy is keyed by the site's supported languages. */
export type LocalizedContent<T> = Record<Lang, T>;
