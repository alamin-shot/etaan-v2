// Waits until the address answers, for at most `limitMs`; every single try has its own limit too.
// `isAlive` lets it give up at once when the server has already stopped.
export async function waitForHttp(url, limitMs, isAlive = () => true) {
  const deadline = Date.now() + limitMs;
  while (Date.now() < deadline) {
    if (!isAlive())
      throw new Error(`The server stopped before ${url} answered`);
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(5_000) });
      if (response.ok) return;
    } catch {
      // not up yet
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`${url} did not answer within ${limitMs / 1000} s`);
}
