'use strict';

const { makeInstantTrigger } = require('./_shared');
const sample = require('../fixtures/payment-succeeded.json').data.object;

module.exports = makeInstantTrigger({
  key: 'payment_succeeded',
  noun: 'Payment',
  label: 'Payment Succeeded',
  description: 'Triggers instantly when a deposit, balance, or full payment is collected successfully.',
  event: 'payment.succeeded',
  listPath: 'payments',
  listQuery: { status: 'succeeded' },
  sample,
  outputFields: [
    { key: 'id', label: 'Payment ID' },
    { key: 'booking_id', label: 'Booking ID' },
    { key: 'amount__amount', label: 'Amount (minor units)' },
    { key: 'amount__currency', label: 'Currency' },
    { key: 'method', label: 'Method' },
    { key: 'status', label: 'Status' },
    { key: 'stripe_payment_intent_id', label: 'Stripe PaymentIntent ID' },
    { key: 'paid_at', label: 'Paid At', type: 'datetime' },
  ],
});
