'use strict';

const { APP_VERSION } = require('./constants');

/**
 * beforeRequest — attach Authorization: Bearer + User-Agent + JSON headers + Idempotency-Key (if set in bundle).
 */
const beforeRequest = (request, z, bundle) => {
  request.headers = request.headers || {};
  if (bundle && bundle.authData && bundle.authData.api_key) {
    request.headers.Authorization = `Bearer ${bundle.authData.api_key}`;
  }
  request.headers.Accept = 'application/json';
  request.headers['User-Agent'] = `BoothZen-Zapier/${APP_VERSION}`;
  if (request.body && typeof request.body === 'object') {
    request.headers['Content-Type'] = request.headers['Content-Type'] || 'application/json';
  }
  if (bundle && bundle.idempotencyKey) {
    request.headers['Idempotency-Key'] = bundle.idempotencyKey;
  }
  return request;
};

/**
 * afterResponse — map BoothZen Stripe-style error envelope to Zapier z.errors.
 * Success branch returns response.data (the parsed JSON).
 */
const afterResponse = (response, z) => {
  const { status, data } = response;

  if (status === 401 || status === 403) {
    throw new z.errors.RefreshAuthError(
      (data && data.error && data.error.message) || 'API key invalid or revoked. Reconnect at Zapier > My Apps.'
    );
  }

  if (status === 429) {
    throw new z.errors.ThrottledError(
      (data && data.error && data.error.message) || 'Rate limit exceeded.',
      parseInt(response.headers && response.headers['retry-after'], 10) || 60
    );
  }

  if (status >= 400) {
    const err = (data && data.error) || {};
    throw new z.errors.Error(
      err.message || `Request failed with status ${status}`,
      err.code || `http_${status}`,
      status
    );
  }

  return response;
};

module.exports = { beforeRequest, afterResponse };
