import test from 'node:test';
import assert from 'node:assert/strict';
import { cacheRepositoryCount, fetchPublicRepositoryCount, GITHUB_CACHE_TTL, readRepositoryCountCache } from '../src/services/githubApi.ts';

test('GitHub devuelve public_repos del perfil en una sola petición sin credenciales', async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  const controller = new AbortController();
  try {
    globalThis.fetch = async (url, options) => {
      calls.push({ url, options });
      return Response.json({ login: 'NereaTM', public_repos: 22 });
    };
    assert.equal(await fetchPublicRepositoryCount('NereaTM', controller.signal), 22);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, 'https://api.github.com/users/NereaTM');
    assert.equal(calls[0].options.signal, controller.signal);
    assert.equal(calls[0].options.headers.Authorization, undefined);
  } finally { globalThis.fetch = originalFetch; }
});

test('GitHub acepta cero repositorios y rechaza respuestas fallidas o no válidas', async () => {
  const originalFetch = globalThis.fetch;
  try {
    globalThis.fetch = async () => Response.json({ public_repos: 0 });
    assert.equal(await fetchPublicRepositoryCount('NereaTM', new AbortController().signal), 0);
    for (const response of [
      new Response('', { status: 403 }),
      Response.json({ message: 'rate limited' }),
      Response.json({ public_repos: -1 }),
      Response.json({ public_repos: '22' }),
      Response.json(null),
    ]) {
      globalThis.fetch = async () => response;
      await assert.rejects(fetchPublicRepositoryCount('NereaTM', new AbortController().signal));
    }
    await assert.rejects(fetchPublicRepositoryCount('bad/user', new AbortController().signal));
  } finally { globalThis.fetch = originalFetch; }
});

test('la caché guarda solo el número, caduca, rechaza datos corruptos y es opcional', () => {
  const originalWindow = globalThis.window;
  const storage = new Map();
  try {
    globalThis.window = { localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) } };
    cacheRepositoryCount('NereaTM', 22);
    assert.equal(readRepositoryCountCache('NereaTM'), 22);
    assert.equal(readRepositoryCountCache('OtherUser'), null);
    const key = [...storage.keys()][0];
    assert.deepEqual(Object.keys(JSON.parse(storage.get(key))).sort(), ['count', 'fetchedAt']);
    storage.set(key, JSON.stringify({ count: 22, fetchedAt: Date.now() - GITHUB_CACHE_TTL - 10 }));
    assert.equal(readRepositoryCountCache('NereaTM'), null);
    storage.set(key, JSON.stringify({ count: 'muchos', fetchedAt: Date.now() }));
    assert.equal(readRepositoryCountCache('NereaTM'), null);
    storage.set(key, '{broken');
    assert.equal(readRepositoryCountCache('NereaTM'), null);
    globalThis.window = { get localStorage() { throw new Error('Blocked'); } };
    assert.equal(readRepositoryCountCache('NereaTM'), null);
    assert.doesNotThrow(() => cacheRepositoryCount('NereaTM', 22));
  } finally {
    if (originalWindow === undefined) delete globalThis.window;
    else globalThis.window = originalWindow;
  }
});
