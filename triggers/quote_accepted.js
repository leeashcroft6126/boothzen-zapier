'use strict';

const { makeInstantTrigger } = require('./_shared');
const sample = require('../fixtures/quote-accepted.json').data.object;

module.exports = makeInstantTrigger({
  key: 'quote_accepted',
  noun: 'Quote',
  label: 'Quote Accepted',
  description: 'Triggers instantly when a customer accepts a quote. Wire to contract-signature flows, deposit invoices, calendar holds.',
  event: 'quote.accepted',
  listPath: 'quotes',
  listQuery: { status: 'accepted' },
  sample,
  outputFields: [
    { key: 'id', label: 'Quote ID' },
    { key: 'status', label: 'Status' },
    { key: 'customer_id', label: 'Customer ID' },
    { key: 'customer_email', label: 'Customer Email' },
    { key: 'total__amount', label: 'Total Amount' },
    { key: 'total__currency', label: 'Currency' },
    { key: 'accepted_at', label: 'Accepted At', type: 'datetime' },
    { key: 'expires_at', label: 'Expires At', type: 'datetime' },
  ],
});
