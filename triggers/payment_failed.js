'use strict';

const { makeInstantTrigger } = require('./_shared');
const sample = require('../fixtures/payment-failed.json').data.object;

module.exports = makeInstantTrigger({
  key: 'payment_failed',
  noun: 'Payment',
  label: 'Payment Failed or Refunded',
  description: 'Triggers when a payment fails (card declined, refund issued, chargeback). Wire to alerts, retry sequences, or accounting reconciliation.',
  event: 'payment.failed',
  listPath: 'payments',
  listQuery: { status: 'failed' },
  sample,
  outputFields: [
    { key: 'id', label: 'Payment ID' },
    { key: 'booking_id', label: 'Booking ID' },
    { key: 'amount__amount', label: 'Amount (minor units)' },
    { key: 'amount__currency', label: 'Currency' },
    { key: 'method', label: 'Method' },
    { key: 'status', label: 'Status' },
    { key: 'stripe_payment_intent_id', label: 'Stripe PaymentIntent ID' },
    { key: 'failure_code', label: 'Failure Code' },
    { key: 'failure_message', label: 'Failure Message' },
    { key: 'failed_at', label: 'Failed At', type: 'datetime' },
  ],
});
