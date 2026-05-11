'use strict';

const zapier = require('zapier-platform-core');
const nock = require('nock');
const App = require('../index');
const appTester = zapier.createAppTester(App);

const AUTH = { authData: { api_key: 'bz_test_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa' } };
const META = { meta: { zap: { id: 'zap_1' }, step: { id: 'step_1' } } };

describe('create_booking', () => {
  afterEach(() => nock.cleanAll());

  test('POSTs to /v1/bookings with Idempotency-Key + body envelope', async () => {
    nock('https://api.boothzen.com')
      .post('/v1/bookings', (b) =>
        b.customer_id === 'cu_x' &&
        b.service_id === 'svc_x' &&
        b.event_start_time === '18:00' &&
        b.total.amount === 50000 &&
        b.total.currency === 'GBP'
      )
      .matchHeader('Idempotency-Key', 'bz-zap-zap_1-step_1')
      .reply(201, { data: { id: 'bk_new', status: 'pending', customer_id: 'cu_x' } });

    const bundle = Object.assign({
      inputData: {
        customer_id: 'cu_x',
        service_id: 'svc_x',
        event_date: '2026-07-04',
        event_start_time: '18:00',
        event_end_time: '23:00',
        total_amount: 50000,
        total_currency: 'GBP',
      },
    }, AUTH, META);
    const result = await appTester(App.creates.create_booking.operation.perform, bundle);
    expect(result.id).toBe('bk_new');
  });
});

describe('find_customer', () => {
  afterEach(() => nock.cleanAll());

  test('GET /v1/customers?email=... returns array', async () => {
    nock('https://api.boothzen.com')
      .get('/v1/customers')
      .query({ email: 'jane@acmecorp.com' })
      .reply(200, { data: [{ id: 'cu_1', email: 'jane@acmecorp.com' }], has_more: false, next_cursor: null });

    const bundle = Object.assign({ inputData: { email: 'jane@acmecorp.com' } }, AUTH);
    const result = await appTester(App.searches.find_customer.operation.perform, bundle);
    expect(result).toHaveLength(1);
    expect(result[0].email).toBe('jane@acmecorp.com');
  });

  test('returns empty array when no match', async () => {
    nock('https://api.boothzen.com')
      .get('/v1/customers')
      .query({ email: 'noone@nowhere.com' })
      .reply(200, { data: [], has_more: false, next_cursor: null });

    const bundle = Object.assign({ inputData: { email: 'noone@nowhere.com' } }, AUTH);
    const result = await appTester(App.searches.find_customer.operation.perform, bundle);
    expect(result).toEqual([]);
  });
});

describe('action registry', () => {
  test('exactly 5 creates registered with correct keys', () => {
    expect(Object.keys(App.creates).sort()).toEqual([
      'create_booking', 'create_lead', 'create_note', 'send_invoice', 'update_booking',
    ]);
  });

  test('exactly 1 search registered (find_customer)', () => {
    expect(Object.keys(App.searches)).toEqual(['find_customer']);
  });
});
