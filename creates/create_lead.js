'use strict';

const { API_BASE } = require('../constants');

const idempKey = (bundle) => {
  const zap = (bundle.meta && bundle.meta.zap && bundle.meta.zap.id) || 'unknown';
  const step = (bundle.meta && bundle.meta.step && bundle.meta.step.id) || 'unknown';
  return 'bz-zap-' + zap + '-' + step;
};

const perform = async (z, bundle) => {
  const input = bundle.inputData || {};
  const body = {};
  if (input.name) body.name = input.name;
  if (input.email) body.email = input.email;
  if (input.phone) body.phone = input.phone;
  body.source = input.source || 'zapier';
  if (input.event_date) body.event_date = input.event_date;
  if (input.event_type) body.event_type = input.event_type;
  if (input.venue_name) body.venue_name = input.venue_name;
  if (input.headcount !== undefined && input.headcount !== null && input.headcount !== '') {
    body.headcount = parseInt(input.headcount, 10);
  }
  if (input.budget_amount !== undefined && input.budget_amount !== null && input.budget_amount !== '') {
    body.budget = {
      amount: parseInt(input.budget_amount, 10),
      currency: input.budget_currency || 'GBP',
    };
  }
  if (input.message) body.message = input.message;

  const response = await z.request({
    url: API_BASE + '/leads',
    method: 'POST',
    body,
    headers: {
      'Idempotency-Key': idempKey(bundle),
    },
  });
  return response.data.data;
};

module.exports = {
  key: 'create_lead',
  noun: 'Lead',
  display: {
    label: 'Create Lead',
    description: 'Create a new lead in the BoothZen pipeline.',
  },
  operation: {
    inputFields: [
      { key: 'name', label: 'Name', type: 'string', required: true },
      { key: 'email', label: 'Email', type: 'string', required: true },
      { key: 'phone', label: 'Phone', type: 'string', required: false },
      { key: 'source', label: 'Source', type: 'string', required: false, default: 'zapier', helpText: 'Where this lead came from (e.g. zapier, facebook-ads).' },
      { key: 'event_date', label: 'Event Date', type: 'datetime', required: false },
      { key: 'event_type', label: 'Event Type', type: 'string', required: false, choices: { wedding: 'Wedding', corporate: 'Corporate', birthday: 'Birthday', other: 'Other' } },
      { key: 'venue_name', label: 'Venue Name', type: 'string', required: false },
      { key: 'headcount', label: 'Headcount', type: 'integer', required: false },
      { key: 'budget_amount', label: 'Budget (minor units)', type: 'integer', required: false, helpText: 'Minor units, e.g. 80000 for £800.00.' },
      { key: 'budget_currency', label: 'Budget Currency', type: 'string', required: false, default: 'GBP' },
      { key: 'message', label: 'Message', type: 'text', required: false },
    ],
    perform,
    sample: require('../fixtures/lead-created.json').data.object,
  },
};
