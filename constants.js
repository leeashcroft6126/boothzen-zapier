'use strict';

module.exports = {
  API_BASE: 'https://api.boothzen.com/v1',
  APP_VERSION: require('./package.json').version,

  // 7 instant trigger events (REST hooks — ZAPIER-01) — match WEBHOOK-02 catalog
  TRIGGER_EVENTS: [
    'booking.created',
    'booking.updated',
    'booking.cancelled',
    'lead.created',
    'payment.succeeded',
    'payment.failed',
    'quote.accepted',
  ],

  // 6 action keys (ZAPIER-02)
  ACTION_KEYS: {
    CREATE_BOOKING: 'create_booking',
    CREATE_LEAD: 'create_lead',
    FIND_CUSTOMER: 'find_customer',
    CREATE_NOTE: 'create_note',
    SEND_INVOICE: 'send_invoice',
    UPDATE_BOOKING: 'update_booking',
  },
};
