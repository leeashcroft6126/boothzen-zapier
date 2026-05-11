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

// Creates — 5 of the 6 actions (Plan 147-03 / ZAPIER-02)
const createBooking = require('./creates/create_booking');
const createLead = require('./creates/create_lead');
const createNote = require('./creates/create_note');
const sendInvoice = require('./creates/send_invoice');
const updateBooking = require('./creates/update_booking');

const creates = {
  [createBooking.key]: createBooking,
  [createLead.key]: createLead,
  [createNote.key]: createNote,
  [sendInvoice.key]: sendInvoice,
  [updateBooking.key]: updateBooking,
};

// Searches — 1 of the 6 actions (Plan 147-03 / ZAPIER-02)
const findCustomer = require('./searches/find_customer');

const searches = {
  [findCustomer.key]: findCustomer,
};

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
