import { HttpClient, type HttpTransport } from '@light-launcher/plugin-sdk/helpers';
import type { HttpRequestParams, HttpRequestResult } from '@light-launcher/plugin-sdk/types';
import type { AssistCookie, BrowserAssist, BrowserCapture } from '../src/browser-assist';
import type { HostServices, SitemapRow } from '../src/host';
import { settingsFrom } from '../src/settings';

export type Responder = (url: string, params: HttpRequestParams) => Partial<HttpRequestResult>;

export interface FakeHttpCall {
  url: string;
  options: HttpRequestParams;
}

export interface FakeServicesOptions {
  /** answers each GET; the default is an empty 200 response */
  respond?: Responder;
  credential?: string | null;
  /** answers each browser capture; the default captures nothing */
  capture?: (url: string) => BrowserCapture | Promise<BrowserCapture>;
  /** seeds the thread index used by browse and listFilters */
  sitemap?: SitemapRow[];
}

export interface FakeDump {
  name: string;
  body: string;
}

export interface FakeServices {
  services: HostServices;
  calls: FakeHttpCall[];
  logs: string[];
  /** the URLs sent to browser assist */
  browserCalls: string[];
  /** the cookies sent with each browser assist call, in call order */
  browserCookies: AssistCookie[][];
  /** the credential the plugin last stored, or the initial one */
  credential: () => string | null;
  /** the raw pages the plugin asked to dump */
  dumps: FakeDump[];
}

/** In-memory HostServices: no network, no disk, no database. */
export function fakeServices(options: FakeServicesOptions = {}): FakeServices {
  const calls: FakeHttpCall[] = [];
  const logs: string[] = [];
  const dumps: FakeDump[] = [];
  const sitemap = new Map<string, { syncedAt: string; rows: SitemapRow[] }>();
  if (options.sitemap) sitemap.set('f95', { syncedAt: new Date().toISOString(), rows: options.sitemap });
  let credential = options.credential ?? null;

  const transport: HttpTransport = {
    request: async (params) => {
      calls.push({ url: params.url, options: params });
      return {
        status: 200,
        url: params.url,
        text: '',
        headers: {},
        notModified: false,
        ...(options.respond?.(params.url, params) ?? {}),
      };
    },
  };

  const browserCalls: string[] = [];
  const browserCookies: AssistCookie[][] = [];
  const browser: BrowserAssist = {
    capture: async (url, captureOptions) => {
      browserCalls.push(url);
      browserCookies.push(captureOptions?.cookies ?? []);
      return options.capture?.(url) ?? { capturedUrl: null };
    },
    close: async () => {},
  };

  const services: HostServices = {
    browser,
    http: new HttpClient(transport),
    secrets: {
      get: async () => credential,
      set: async (_key, value) => {
        credential = value;
      },
      delete: async () => {
        credential = null;
      },
    },
    storage: { get: async () => null, set: async () => {} },
    settings: async () => settingsFrom({}),
    credential: {
      get: async () => credential,
      set: async (value) => {
        credential = value;
      },
    },
    dump: (name, body) => {
      dumps.push({ name, body });
    },
    log: (level, message) => {
      logs.push(`${level} ${message}`);
    },
    sitemapCache: {
      count: (source) => sitemap.get(source)?.rows.length ?? 0,
      syncedAt: (source) => sitemap.get(source)?.syncedAt ?? null,
      rows: (source) => sitemap.get(source)?.rows ?? [],
      replace: (source, rows) => {
        sitemap.set(source, { syncedAt: new Date().toISOString(), rows });
      },
    },
  };

  return { services, calls, logs, dumps, browserCalls, browserCookies, credential: () => credential };
}
