'use strict';

const { makeInstantTrigger } = require('./_shared');
const sample = require('../fixtures/booking-created.json').data.object;

module.exports = makeInstantTrigger({
  key: 'booking_created',
  noun: 'Booking',
  label: 'New Booking',
  description: 'Triggers instantly when a new booking is created in BoothZen — confirmed, pending, or any other status.',
  event: 'booking.created',
  listPath: 'bookings',
  listQuery: { order: '-created_at' },
  sample,
  outputFields: [
    { key: 'id', label: 'Booking ID' },
    { key: 'status', label: 'Status' },
    { key: 'event_date', label: 'Event Date', type: 'datetime' },
    { key: 'event_start_time', label: 'Start Time' },
    { key: 'event_end_time', label: 'End Time' },
    { key: 'venue_name', label: 'Venue' },
    { key: 'venue_address', label: 'Venue Address' },
    { key: 'customer_id', label: 'Customer ID' },
    { key: 'customer_email', label: 'Customer Email' },
    { key: 'customer_name', label: 'Customer Name' },
    { key: 'service_id', label: 'Service ID' },
    { key: 'service_name', label: 'Service Name' },
    { key: 'total__amount', label: 'Total Amount (minor units)' },
    { key: 'total__currency', label: 'Total Currency' },
    { key: 'notes', label: 'Notes' },
    { key: 'created_at', label: 'Created At', type: 'datetime' },
  ],
});
