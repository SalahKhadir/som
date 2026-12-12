// Pairs a story's cover on the index with its plate in the article. Only links
// typed "journal" play it, so it never runs underneath the page curtain.
export function sleeve(slug: string) {
  return {
    name: `cover-${slug}`,
    share: { journal: "sleeve", default: "none" },
    default: "none",
  } as const;
}

/**
 * Shared by the Journal and the article so both request the same file, and the
 * cover is already loaded when it moves between them.
 */
export const portraitCoverSizes =
  "(min-width: 1600px) 500px, (min-width: 760px) 32vw, (min-width: 600px) 432px, 62vw";
