'use strict';

const authentication = require('./authentication');
const { beforeRequest, afterResponse } = require('./client');
const packageJson = require('./package.json');

// Triggers — 7 instant REST-hook triggers (Plan 147-02 / ZAPIER-01)
const bookingCreated = require('./triggers/booking_created');
const bookingUpdated = require('./triggers/booking_updated');
const bookingCancelled = require('./triggers/booking_cancelled');
const leadCreated = require('./triggers/lead_created');
const paymentSucceeded = require('./triggers/payment_succeeded');
const paymentFailed = require('./triggers/payment_failed');
const quoteAccepted = require('./triggers/quote_accepted');

const triggers = {
  [bookingCreated.key]: bookingCreated,
  [bookingUpdated.key]: bookingUpdated,
  [bookingCancelled.key]: bookingCancelled,
  [leadCreated.key]: leadCreated,
  [paymentSucceeded.key]: paymentSucceeded,
  [paymentFailed.key]: paymentFailed,
  [quoteAccepted.key]: quoteAccepted,
};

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
