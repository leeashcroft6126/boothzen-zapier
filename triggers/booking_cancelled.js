'use strict';

const { makeInstantTrigger } = require('./_shared');
const sample = require('../fixtures/booking-cancelled.json').data.object;

module.exports = makeInstantTrigger({
  key: 'booking_cancelled',
  noun: 'Booking',
  label: 'Booking Cancelled',
  description: 'Triggers when a booking is cancelled. Useful for refund automations, calendar cleanup, lost-revenue tracking.',
  event: 'booking.cancelled',
  listPath: 'bookings',
  listQuery: { status: 'cancelled' },
  sample,
  outputFields: [
    { key: 'id', label: 'Booking ID' },
    { key: 'status', label: 'Status' },
    { key: 'event_date', label: 'Event Date', type: 'datetime' },
    { key: 'venue_name', label: 'Venue' },
    { key: 'customer_id', label: 'Customer ID' },
    { key: 'customer_email', label: 'Customer Email' },
    { key: 'customer_name', label: 'Customer Name' },
    { key: 'service_id', label: 'Service ID' },
    { key: 'service_name', label: 'Service Name' },
    { key: 'total__amount', label: 'Total Amount (minor units)' },
    { key: 'total__currency', label: 'Total Currency' },
    { key: 'cancelled_at', label: 'Cancelled At', type: 'datetime' },
    { key: 'cancellation_reason', label: 'Cancellation Reason' },
    { key: 'created_at', label: 'Created At', type: 'datetime' },
  ],
});
