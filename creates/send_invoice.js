'use strict';

const { API_BASE } = require('../constants');

const idempKey = (bundle) => {
  const zap = (bundle.meta && bundle.meta.zap && bundle.meta.zap.id) || 'unknown';
  const step = (bundle.meta && bundle.meta.step && bundle.meta.step.id) || 'unknown';
  return 'bz-zap-' + zap + '-' + step;
};

const perform = async (z, bundle) => {
  const input = bundle.inputData || {};
  const body = { note: input.note || null };

  const response = await z.request({
    url: API_BASE + '/bookings/' + encodeURIComponent(input.booking_id) + '/invoice/send',
    method: 'POST',
    body,
    headers: {
      'Idempotency-Key': idempKey(bundle),
    },
  });
  return response.data.data;
};

module.exports = {
  key: 'send_invoice',
  noun: 'Invoice',
  display: {
    label: 'Send Invoice',
    description: 'Send (or resend) the invoice email for a booking. BoothZen generates the invoice if one does not yet exist.',
  },
  operation: {
    inputFields: [
      {
        key: 'booking_id',
        label: 'Booking ID',
        type: 'string',
        required: true,
        helpText: 'The bk_... ID. Use New Booking trigger output or Update Booking output to chain.',
      },
      {
        key: 'note',
        label: 'Note',
        type: 'text',
        required: false,
        helpText: 'Optional note appended to the invoice email.',
      },
    ],
    perform,
    sample: {
      id: 'in_01HG6X9K7QZE5MJ8YBKZI',
      object: 'invoice',
      booking_id: 'bk_01HG6X9K7QZE5MJ8YBKZ2',
      status: 'sent',
      total: { amount: 75000, currency: 'GBP' },
      sent_at: '2026-05-11T12:06:00Z',
      due_at: '2026-06-04T00:00:00Z',
    },
  },
};
