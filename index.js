'use strict';

const authentication = require('./authentication');
const { beforeRequest, afterResponse } = require('./client');
const packageJson = require('./package.json');

// Triggers — populated by Plan 02 (7 instant triggers)
const triggers = {};

// Creates — populated by Plan 03 (5 of the 6 actions: create_booking, create_lead, create_note, send_invoice, update_booking)
const creates = {};

// Searches — populated by Plan 03 (1 of the 6 actions: find_customer)
const searches = {};

module.exports = {
  version: packageJson.version,
  platformVersion: require('zapier-platform-core').version,
  authentication,
  beforeRequest: [beforeRequest],
  afterResponse: [afterResponse],
  triggers,
  creates,
  searches,
};
