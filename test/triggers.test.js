'use strict';

const zapier = require('zapier-platform-core');
const nock = require('nock');
const App = require('../index');
const appTester = zapier.createAppTester(App);
zapier.tools.env.inject();

const AUTH = { authData: { api_key: 'bz_test_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa' } };

describe('booking_created trigger', () => {
  afterEach(() => nock.cleanAll());

  test('performSubscribe POSTs target_url + event=booking.created and returns {id}', async () => {
    nock('https://api.boothzen.com')
      .post('/v1/zapier/subscribe', (body) => body.target_url === 'https://hooks.zapier.com/abc' && body.event === 'booking.created')
      .reply(201, { data: { id: 'zsub_01HABCDEFG', target_url: 'https://hooks.zapier.com/abc', event: 'booking.created', created_at: '2026-05-11T12:00:00Z' } });

    const bundle = Object.assign({ targetUrl: 'https://hooks.zapier.com/abc' }, AUTH);
    const result = await appTester(App.triggers.booking_created.operation.performSubscribe, bundle);
    expect(result.id).toBe('zsub_01HABCDEFG');
  });

  test('performUnsubscribe DELETEs by id', async () => {
    const scope = nock('https://api.boothzen.com')
      .delete('/v1/zapier/subscribe/zsub_01HABCDEFG')
      .reply(204);

    const bundle = Object.assign({ subscribeData: { id: 'zsub_01HABCDEFG' } }, AUTH);
    await appTester(App.triggers.booking_created.operation.performUnsubscribe, bundle);
    expect(scope.isDone()).toBe(true);
  });

  test('perform extracts [data.object] from webhook envelope', async () => {
    const bundle = Object.assign({
      cleanedRequest: {
        id: 'evt_x', type: 'booking.created',
        data: { object: { id: 'bk_123', status: 'confirmed', event_date: '2026-07-04' } },
      },
    }, AUTH);
    const result = await appTester(App.triggers.booking_created.operation.perform, bundle);
    expect(result).toEqual([{ id: 'bk_123', status: 'confirmed', event_date: '2026-07-04' }]);
  });

  test('performList GETs /v1/bookings?limit=10&order=-created_at', async () => {
    nock('https://api.boothzen.com')
      .get('/v1/bookings')
      .query({ limit: 10, order: '-created_at' })
      .reply(200, { data: [{ id: 'bk_recent_1' }, { id: 'bk_recent_2' }], has_more: false, next_cursor: null });

    const result = await appTester(App.triggers.booking_created.operation.performList, AUTH);
    expect(result).toHaveLength(2);
    expect(result[0].id).toBe('bk_recent_1');
  });
});

describe('payment_failed trigger', () => {
  afterEach(() => nock.cleanAll());

  test('performSubscribe sends event=payment.failed', async () => {
    nock('https://api.boothzen.com')
      .post('/v1/zapier/subscribe', (body) => body.event === 'payment.failed')
      .reply(201, { data: { id: 'zsub_pf' } });

    const bundle = Object.assign({ targetUrl: 'https://hooks.zapier.com/pf' }, AUTH);
    const result = await appTester(App.triggers.payment_failed.operation.performSubscribe, bundle);
    expect(result.id).toBe('zsub_pf');
  });

  test('performList includes status=failed filter', async () => {
    const scope = nock('https://api.boothzen.com')
      .get('/v1/payments')
      .query({ limit: 10, status: 'failed' })
      .reply(200, { data: [{ id: 'py_failed_1' }], has_more: false, next_cursor: null });

    const result = await appTester(App.triggers.payment_failed.operation.performList, AUTH);
    expect(scope.isDone()).toBe(true);
    expect(result).toHaveLength(1);
  });
});

describe('trigger registry', () => {
  test('exactly 7 triggers registered', () => {
    expect(Object.keys(App.triggers)).toHaveLength(7);
    expect(Object.keys(App.triggers).sort()).toEqual([
      'booking_cancelled',
      'booking_created',
      'booking_updated',
      'lead_created',
      'payment_failed',
      'payment_succeeded',
      'quote_accepted',
    ]);
  });

  test('every trigger is type=hook (instant) with all required operation functions', () => {
    Object.values(App.triggers).forEach((t) => {
      expect(t.operation.type).toBe('hook');
      expect(typeof t.operation.performSubscribe).toBe('function');
      expect(typeof t.operation.performUnsubscribe).toBe('function');
      expect(typeof t.operation.perform).toBe('function');
      expect(typeof t.operation.performList).toBe('function');
      expect(t.operation.sample).toBeDefined();
      expect(Array.isArray(t.operation.outputFields)).toBe(true);
    });
  });
});
