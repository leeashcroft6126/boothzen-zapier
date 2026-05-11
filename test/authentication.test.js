'use strict';

const zapier = require('zapier-platform-core');
const nock = require('nock');
const App = require('../index');
const appTester = zapier.createAppTester(App);
zapier.tools.env.inject();

describe('authentication', () => {
  afterEach(() => nock.cleanAll());

  test('authentication test succeeds with valid key', async () => {
    nock('https://api.boothzen.com')
      .get('/v1/me')
      .matchHeader('Authorization', 'Bearer bz_test_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa')
      .reply(200, { data: { tenant_id: 'ten_1', tenant_name: 'Acme', tenant_email: 'op@acme.com', scopes: ['*'] } });

    const bundle = { authData: { api_key: 'bz_test_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa' } };
    const response = await appTester(App.authentication.test, bundle);
    expect(response.data.tenant_name).toBe('Acme');
  });

  test('authentication test surfaces 401 as RefreshAuthError', async () => {
    nock('https://api.boothzen.com')
      .get('/v1/me')
      .reply(401, { error: { type: 'authentication_error', code: 'api_key_invalid', message: 'Invalid API key.' } });

    const bundle = { authData: { api_key: 'bz_live_invalid_invalid_invalid_inva' } };
    await expect(appTester(App.authentication.test, bundle)).rejects.toThrow(/Invalid API key/);
  });
});
