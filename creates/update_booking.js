'use strict';

const { API_BASE } = require('../constants');

const idempKey = (bundle) => {
  const zap = (bundle.meta && bundle.meta.zap && bundle.meta.zap.id) || 'unknown';
  const step = (bundle.meta && bundle.meta.step && bundle.meta.step.id) || 'unknown';
  return 'bz-zap-' + zap + '-' + step;
};

const present = (v) => v !== undefined && v !== null && v !== '';

const perform = async (z, bundle) => {
  const input = bundle.inputData || {};
  const body = {};
  if (present(input.status)) body.status = input.status;
  if (present(input.event_date)) body.event_date = input.event_date;
  if (present(input.event_start_time)) body.event_start_time = input.event_start_time;
  if (present(input.event_end_time)) body.event_end_time = input.event_end_time;
  if (present(input.venue_name)) body.venue_name = input.venue_name;
  if (present(input.notes)) body.notes = input.notes;
  if (present(input.total_amount)) {
    body.total = {
      amount: parseInt(input.total_amount, 10),
      currency: input.total_currency || 'GBP',
    };
  }
  if (present(input.balance_due_amount)) {
    body.balance_due = {
      amount: parseInt(input.balance_due_amount, 10),
      currency: input.balance_due_currency || 'GBP',
    };
  }

  const response = await z.request({
    url: API_BASE + '/bookings/' + encodeURIComponent(input.booking_id),
    method: 'PATCH',
    body,
    headers: {
      'Idempotency-Key': idempKey(bundle),
    },
  });
  return response.data.data;
};

const completedSample = (() => {
  const base = Object.assign({}, require('../fixtures/booking-created.json').data.object);
  base.status = 'completed';
  base.updated_at = '2026-07-05T02:30:00Z';
  return base;
})();

module.exports = {
  key: 'update_booking',
  noun: 'Booking',
  display: {
    label: 'Update Booking',
    description: 'Update fields on an existing booking - status, dates, notes, total. Only supplied fields are changed.',
  },
  operation: {
    inputFields: [
      { key: 'booking_id', label: 'Booking ID', type: 'string', required: true, helpText: 'The bk_... ID to update.' },
      {
        key: 'status',
        label: 'Status',
        type: 'string',
        required: false,
        choices: {
          pending: 'Pending',
          provisional: 'Provisional',
          confirmed: 'Confirmed',
          completed: 'Completed',
          cancelled: 'Cancelled',
        },
      },
      { key: 'event_date', label: 'Event Date', type: 'datetime', required: false },
      { key: 'event_start_time', label: 'Event Start Time', type: 'string', required: false },
      { key: 'event_end_time', label: 'Event End Time', type: 'string', required: false },
      { key: 'venue_name', label: 'Venue Name', type: 'string', required: false },
      { key: 'notes', label: 'Notes', type: 'text', required: false },
      { key: 'total_amount', label: 'Total (minor units)', type: 'integer', required: false },
      { key: 'total_currency', label: 'Total Currency', type: 'string', required: false, default: 'GBP' },
      { key: 'balance_due_amount', label: 'Balance Due (minor units)', type: 'integer', required: false },
      { key: 'balance_due_currency', label: 'Balance Due Currency', type: 'string', required: false, default: 'GBP' },
    ],
    perform,
    sample: completedSample,
  },
};
