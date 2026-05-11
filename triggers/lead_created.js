'use strict';

const { makeInstantTrigger } = require('./_shared');
const sample = require('../fixtures/lead-created.json').data.object;

module.exports = makeInstantTrigger({
  key: 'lead_created',
  noun: 'Lead',
  label: 'New Lead',
  description: 'Triggers instantly when a new lead enters the BoothZen pipeline — website form, manual entry, or imported source.',
  event: 'lead.created',
  listPath: 'leads',
  listQuery: { order: '-created_at' },
  sample,
  outputFields: [
    { key: 'id', label: 'Lead ID' },
    { key: 'status', label: 'Status' },
    { key: 'source', label: 'Source' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'event_date', label: 'Event Date', type: 'datetime' },
    { key: 'event_type', label: 'Event Type' },
    { key: 'venue_name', label: 'Venue' },
    { key: 'headcount', label: 'Headcount', type: 'integer' },
    { key: 'budget__amount', label: 'Budget Amount' },
    { key: 'budget__currency', label: 'Budget Currency' },
    { key: 'message', label: 'Message' },
    { key: 'created_at', label: 'Created At', type: 'datetime' },
  ],
});
