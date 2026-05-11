'use strict';

const { API_BASE } = require('../constants');

const perform = async (z, bundle) => {
  const response = await z.request({
    url: API_BASE + '/customers',
    method: 'GET',
    params: { email: bundle.inputData.email },
  });
  return response.data.data || [];
};

module.exports = {
  key: 'find_customer',
  noun: 'Customer',
  display: {
    label: 'Find Customer',
    description: 'Look up a customer by email address. Returns the matching customer or nothing.',
  },
  operation: {
    inputFields: [
      { key: 'email', label: 'Email', type: 'string', required: true },
    ],
    perform,
    sample: require('../fixtures/customer.json'),
  },
};
