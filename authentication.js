'use strict';

const { API_BASE } = require('./constants');

module.exports = {
  type: 'custom',
  test: {
    url: `${API_BASE}/me`,
    method: 'GET',
  },
  fields: [
    {
      key: 'api_key',
      label: 'API Key',
      required: true,
      type: 'password',
      helpText: 'Paste your BoothZen API key. Get one at https://app.boothzen.com/admin/settings/api-keys — keys start with `bz_live_` (production) or `bz_test_` (sandbox).',
    },
  ],
  connectionLabel: '{{bundle.inputData.tenant_name}} ({{bundle.inputData.tenant_email}})',
};
