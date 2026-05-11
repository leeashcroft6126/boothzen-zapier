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
  const body = {
    customer_id: input.customer_id,
    service_id: input.service_id,
    event_date: input.event_date,
    event_start_time: input.event_start_time,
    event_end_time: input.event_end_time,
  };
  if (present(input.unit_id)) body.unit_id = input.unit_id;
  if (present(input.venue_name)) body.venue_name = input.venue_name;
  if (present(input.venue_address)) body.venue_address = input.venue_address;
  if (present(input.status)) body.status = input.status;
  if (present(input.notes)) body.notes = input.notes;
  if (present(input.total_amount)) {
    body.total = {
      amount: parseInt(input.total_amount, 10),
      currency: input.total_currency || 'GBP',
    };
  }

  const response = await z.request({
    url: API_BASE + '/bookings',
    method: 'POST',
    body,
    headers: {
      'Idempotency-Key': idempKey(bundle),
    },
  });
  return response.data.data;
};

module.exports = {
  key: 'create_booking',
  noun: 'Booking',
  display: {
    label: 'Create Booking',
    description: 'Create a new confirmed or pending booking in BoothZen.',
  },
  operation: {
    inputFields: [
      { key: 'customer_id', label: 'Customer ID', type: 'string', required: true, helpText: 'cu_... ID. Use Find Customer search to look up by email.' },
      { key: 'service_id', label: 'Service ID', type: 'string', required: true, helpText: 'svc_... ID - see Services list in BoothZen admin.' },
      { key: 'unit_id', label: 'Unit ID', type: 'string', required: false, helpText: 'unt_... ID - leave blank to auto-assign.' },
      { key: 'event_date', label: 'Event Date', type: 'datetime', required: true },
      { key: 'event_start_time', label: 'Event Start Time', type: 'string', required: true, helpText: '24h format, HH:MM e.g. 18:00' },
      { key: 'event_end_time', label: 'Event End Time', type: 'string', required: true, helpText: '24h format, HH:MM e.g. 23:00' },
      { key: 'venue_name', label: 'Venue Name', type: 'string', required: false },
      { key: 'venue_address', label: 'Venue Address', type: 'text', required: false },
      {
        key: 'status',
        label: 'Status',
        type: 'string',
        required: false,
        default: 'pending',
        choices: { pending: 'Pending', confirmed: 'Confirmed', provisional: 'Provisional' },
      },
      { key: 'total_amount', label: 'Total (minor units)', type: 'integer', required: false, helpText: 'Minor units, e.g. 75000 for £750.00' },
      { key: 'total_currency', label: 'Total Currency', type: 'string', required: false, default: 'GBP' },
      { key: 'notes', label: 'Notes', type: 'text', required: false },
    ],
    perform,
    sample: require('../fixtures/booking-created.json').data.object,
  },
};
