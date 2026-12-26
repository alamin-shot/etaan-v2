// Everything that isn't admin goes to the real backend as usual, so the shop keeps its own data.
const SKIP =
  /^(host|connection|content-length|transfer-encoding|content-encoding)$/;
const kept = (headers) =>
  Object.fromEntries([...headers].filter(([name]) => !SKIP.test(name)));

const unavailable = {
  status: 503,
  headers: { "content-type": "application/json" },
  body: JSON.stringify({
    error: { status: 503, code: "UNAVAILABLE", message: "No backend." },
  }),
};

export async function passOn(req, backend) {
  if (!backend) return unavailable;
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  try {
    const answer = await fetch(backend.replace(/\/$/, "") + req.url, {
      method: req.method,
      headers: kept(Object.entries(req.headers)),
      ...(chunks.length && { body: Buffer.concat(chunks) }),
      signal: AbortSignal.timeout(20_000),
    });
    return {
      status: answer.status,
      headers: kept(answer.headers),
      body: Buffer.from(await answer.arrayBuffer()),
    };
  } catch {
    return unavailable;
  }
}
