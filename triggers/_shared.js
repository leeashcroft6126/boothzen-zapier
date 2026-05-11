'use strict';

const { API_BASE } = require('../constants');

/**
 * subscribeHook — returns a performSubscribe function bound to a specific event name.
 * Registers a REST hook with BoothZen via POST /v1/zapier/subscribe.
 * Zapier stores the return value on bundle.subscribeData; unsubscribeHook reads .id from it.
 */
const subscribeHook = (eventName) => async (z, bundle) => {
  const response = await z.request({
    url: `${API_BASE}/zapier/subscribe`,
    method: 'POST',
    body: {
      target_url: bundle.targetUrl,
      event: eventName,
    },
  });
  // BoothZen envelope: {data: {id, target_url, event, created_at}}
  return response.data.data;
};

/**
 * unsubscribeHook — DELETE /v1/zapier/subscribe/{id}.
 * Idempotent if subscribeData is missing (returns {}).
 */
const unsubscribeHook = async (z, bundle) => {
  const id = bundle.subscribeData && bundle.subscribeData.id;
  if (!id) {
    return {};
  }
  await z.request({
    url: `${API_BASE}/zapier/subscribe/${encodeURIComponent(id)}`,
    method: 'DELETE',
  });
  return {};
};

/**
 * makeInstantTrigger — factory that builds a complete Zapier instant-trigger module.
 * Every Plan 147-02 trigger is a thin wrapper around this factory; Plan 147-04 (Make.com)
 * mirrors the same shape with adapter-specific naming.
 *
 * @param {object} cfg
 * @param {string} cfg.key            Trigger key (snake_case, e.g. 'booking_created')
 * @param {string} cfg.noun           Singular noun shown in Zap mapper (e.g. 'Booking')
 * @param {string} cfg.label          Display label (e.g. 'New Booking')
 * @param {string} cfg.description    Short user-facing description
 * @param {string} cfg.event          WEBHOOK-02 event name (e.g. 'booking.created')
 * @param {string} cfg.listPath       /v1 collection for performList (e.g. 'bookings')
 * @param {object} [cfg.listQuery]    Extra query params for performList (e.g. {status: 'succeeded'})
 * @param {object} cfg.sample         Static sample payload (from fixtures/<event>.json#data.object)
 * @param {array}  cfg.outputFields   Field hints for Zap mapper UI
 */
const makeInstantTrigger = (cfg) => ({
  key: cfg.key,
  noun: cfg.noun,
  display: {
    label: cfg.label,
    description: cfg.description,
    important: true,
  },
  operation: {
    type: 'hook',
    performSubscribe: subscribeHook(cfg.event),
    performUnsubscribe: unsubscribeHook,
    perform: (z, bundle) => {
      // Webhook POST body is the BoothZen Stripe-shape envelope {id, type, data: {object}}
      const body = bundle.cleanedRequest || {};
      if (body && body.data && body.data.object) {
        return [body.data.object];
      }
      return [body];
    },
    performList: async (z, bundle) => {
      const params = Object.assign({ limit: 10 }, cfg.listQuery || {});
      const response = await z.request({
        url: `${API_BASE}/${cfg.listPath}`,
        method: 'GET',
        params,
      });
      // BoothZen list envelope: {data: [...], has_more, next_cursor}
      return (response.data && response.data.data) || [];
    },
    sample: cfg.sample,
    outputFields: cfg.outputFields,
  },
});

module.exports = { subscribeHook, unsubscribeHook, makeInstantTrigger };
