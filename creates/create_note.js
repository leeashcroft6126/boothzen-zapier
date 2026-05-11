'use strict';

const { API_BASE } = require('../constants');

const idempKey = (bundle) => {
  const zap = (bundle.meta && bundle.meta.zap && bundle.meta.zap.id) || 'unknown';
  const step = (bundle.meta && bundle.meta.step && bundle.meta.step.id) || 'unknown';
  return 'bz-zap-' + zap + '-' + step;
};

const perform = async (z, bundle) => {
  const input = bundle.inputData || {};
  const body = {
    parent_type: input.parent_type,
    parent_id: input.parent_id,
    body: input.body,
    pinned: input.pinned === true || input.pinned === 'true',
  };

  const response = await z.request({
    url: API_BASE + '/notes',
    method: 'POST',
    body,
    headers: {
      'Idempotency-Key': idempKey(bundle),
    },
  });
  return response.data.data;
};

module.exports = {
  key: 'create_note',
  noun: 'Note',
  display: {
    label: 'Create Note',
    description: 'Attach a note to a booking, lead, or customer.',
  },
  operation: {
    inputFields: [
      {
        key: 'parent_type',
        label: 'Parent Type',
        type: 'string',
        required: true,
        choices: { booking: 'Booking', lead: 'Lead', customer: 'Customer' },
      },
      {
        key: 'parent_id',
        label: 'Parent ID',
        type: 'string',
        required: true,
        helpText: 'Booking ID bk_..., Lead ID ld_..., or Customer ID cu_.... Use Find Customer search to look up by email.',
      },
      { key: 'body', label: 'Body', type: 'text', required: true },
      { key: 'pinned', label: 'Pinned', type: 'boolean', required: false, default: 'false' },
    ],
    perform,
    sample: {
      id: 'nt_01HG6X9K7QZE5MJ8YBKZN',
      object: 'note',
      parent_type: 'booking',
      parent_id: 'bk_01HG6X9K7QZE5MJ8YBKZ2',
      body: 'Customer confirmed delivery time of 16:00.',
      pinned: false,
      created_by: 'zapier',
      created_at: '2026-05-11T12:05:00Z',
    },
  },
};
