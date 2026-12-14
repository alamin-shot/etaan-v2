import type {
  DataSourceFetcher,
  DataSourceRequest,
  HttpMethod,
  RawResponse,
} from "@/types/data-source/request";

// Mock knobs, read from env by the resolver and handed to the router (Part 2b §2).
export type MockSettings = {
  latencyMinMs: number;
  latencyMaxMs: number;
  faultRate: number;
  now?: string;
};

// Per-request facts a handler may use: server time (MOCK_NOW aware) and path params.
export type MockContext = { now: Date; params: Record<string, string> };

export type MockHandler = (
  request: DataSourceRequest,
  context: MockContext,
) => Promise<RawResponse> | RawResponse;

// ":name" matches one segment, "*name" the rest of the path (at least one segment).
export type MockRoute = {
  method: HttpMethod;
  pattern: string;
  handler: MockHandler;
};

export type CreateMockRouter = (settings: MockSettings) => DataSourceFetcher;

// Text in both languages; the handler returns one string when `?locale=` is sent.
export type LocalizedText = { en: string; bn: string };
