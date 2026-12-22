// Next.js calls this once when a server starts, before the first request.
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { warnIfManyProcesses } =
    await import("@/lib/server-start/warn-if-many-processes");
  warnIfManyProcesses();
}
