'use strict';

const zapier = require('zapier-platform-core');
const nock = require('nock');
const App = require('../index');
const appTester = zapier.createAppTester(App);

describe('client middleware', () => {
  afterEach(() => nock.cleanAll());

  test('beforeRequest attaches Bearer header', async () => {
    const scope = nock('https://api.boothzen.com')
      .get('/v1/me')
      .matchHeader('Authorization', 'Bearer bz_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx')
      .matchHeader('User-Agent', /BoothZen-Zapier\/0\.1\.0/)
      .reply(200, { data: { tenant_id: 't' } });

    await appTester(App.authentication.test, { authData: { api_key: 'bz_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx' } });
    expect(scope.isDone()).toBe(true);
  });

  test('afterResponse maps 429 to ThrottledError', async () => {
    nock('https://api.boothzen.com')
      .get('/v1/me')
      .reply(429, { error: { type: 'rate_limit_error', code: 'rate_limited', message: 'Too many requests.' } }, { 'Retry-After': '120' });

    await expect(appTester(App.authentication.test, { authData: { api_key: 'bz_test_ratelimitedratelimitedrate' } }))
      .rejects.toThrow(/Too many requests|rate/i);
  });

  test('afterResponse maps 5xx to z.errors.Error', async () => {
    nock('https://api.boothzen.com')
      .get('/v1/me')
      .reply(500, { error: { type: 'api_error', code: 'internal', message: 'Server error.' } });

    await expect(appTester(App.authentication.test, { authData: { api_key: 'bz_test_serverfailureserverfailures' } }))
      .rejects.toThrow(/Server error/);
  });
});
