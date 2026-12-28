// A piece of the page's code could not be loaded: mostly a tab from before an update.
export const isMissingChunk = (error: unknown) =>
  error instanceof Error && error.name === "ChunkLoadError";
