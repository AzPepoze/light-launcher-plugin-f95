import { describe, expect, test } from 'bun:test';
import { capturedHeaders, withBrowserHeaders } from '../src/downloads/hosts';
import { resolveDownload } from '../src/downloads/resolve';
import { fakeServices } from './fakes';

describe('withBrowserHeaders', () => {
  test('does not send a forum cookie to a non-forum host', () => {
    const headers = withBrowserHeaders('https://gofile.io/d/abc', { Cookie: 'xf_user=secret' });
    expect(headers.Cookie).toBeUndefined();
  });

  test('keeps the session Cookie on the forum host', () => {
    const headers = withBrowserHeaders('https://f95zone.to/attachments/file.zip', { Cookie: 'xf_user=secret' });
    expect(headers.Cookie).toBe('xf_user=secret');
  });
});

describe('capturedHeaders', () => {
  test('keeps the captured Cookie and User-Agent on a non-forum host', () => {
    const headers = capturedHeaders('https://pixeldrain.com/api/file/abc?download', {
      Cookie: 'pd=1',
      'User-Agent': 'BrowserUA/1.0',
    });
    expect(headers).toEqual({ Cookie: 'pd=1', 'User-Agent': 'BrowserUA/1.0', Referer: 'https://pixeldrain.com/' });
  });

  test('keeps a captured Referer instead of the host default', () => {
    const headers = capturedHeaders('https://pixeldrain.com/api/file/abc?download', { referer: 'https://x.test/' });
    expect(headers).toEqual({ referer: 'https://x.test/' });
  });
});

describe('download host safety', () => {
  test('resolveDownload does not mistake a lookalike host for a supported one', async () => {
    // a supported host would be fetched here; the lookalike must pass straight through
    const url = 'https://evilmediafire.com/file.zip';
    const resolved = await resolveDownload(url, { headers: {}, http: fakeServices().services.http });
    expect(resolved.url).toBe(url);
  });
});
