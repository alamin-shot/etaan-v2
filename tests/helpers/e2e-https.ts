// Safari's engine keeps secure cookies only on https: an https front for the shop server, when
// E2E_TLS_DIR has a throwaway certificate (CI makes one). Without it that one test is skipped.
const TLS_PORT = 3106;
export const TLS_DIR = process.env.E2E_TLS_DIR;
export const TLS_URL = `https://localhost:${TLS_PORT}`;

export const httpsFrontOf = (httpPort: number) =>
  TLS_DIR
    ? [
        {
          command: `node tests/stubs/https-front.mjs ${httpPort} ${TLS_PORT}`,
          url: `${TLS_URL}/robots.txt`,
          reuseExistingServer: false,
          ignoreHTTPSErrors: true,
          env: { E2E_TLS_DIR: TLS_DIR },
          timeout: 60_000,
        },
      ]
    : [];
