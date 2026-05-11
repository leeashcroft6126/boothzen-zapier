# Demo Tenant for Zapier Review Team

> **For Zapier reviewers only.** Do not share publicly. Operator: rotate this key after review approval via the BoothZen admin > Settings > API Keys > Revoke flow.

## Test Credentials

- **Login URL:** https://app.boothzen.com/login
- **Email:** zapier-review@boothzen.com
- **Password:** (provided in Zapier app submission notes — never committed here)
- **Tenant slug:** `zapier-demo` (subdomain: zapier-demo.boothzen.com)
- **API Key:** `bz_live_REPLACE_AT_SUBMIT` (paste real key into Zap connection setup; key issued specifically for Zapier review with scope `*` and expiry 2027-12-31)
- **API Base URL:** https://api.boothzen.com/v1

## Pre-seeded Data

The demo tenant contains realistic data so reviewers can immediately exercise every trigger and action:

| Resource    | Count | Notes |
|-------------|-------|-------|
| Customers   | 3     | Mix of corporate + private clients |
| Leads       | 5     | New + Contacted + Qualified states |
| Bookings    | 3     | One `confirmed`, one `cancelled`, one `completed` |
| Payments    | 2     | One `succeeded`, one `refunded` (for `payment.failed` trigger via webhook fan-out) |
| Quotes      | 1     | Accepted — fires `quote.accepted` trigger |
| Services    | 4     | Standard booth, Premium booth, Magic Mirror, 360 Video |
| Units       | 2     | Two physical booths assignable to bookings |

## How to Exercise Each Trigger

The seed script (run nightly on the demo tenant by the BoothZen ops team) re-fires every webhook event so REST hooks subscribed by the reviewer receive fresh payloads within 60 seconds:

1. **New Booking** — wait up to 60s after subscribing; a synthetic booking is created hourly
2. **Booking Updated** — same booking flips status `confirmed -> completed` every 2h
3. **Booking Cancelled** — one booking cancellation fired every 3h
4. **New Lead** — synthetic lead created every 30 minutes
5. **Payment Succeeded** — one fires every 90 minutes
6. **Payment Failed** — one fires every 6 hours (deliberate test_card_declined)
7. **Quote Accepted** — one fires every 4 hours

If the reviewer cannot wait, the `wp boothzen replay <event>` ops command (internal only) re-fires any event on demand — operator on standby during review.

## Acceptance: Reviewer success criteria

- [ ] Zap connection succeeds; connection label shows "BoothZen Demo (zapier-review@boothzen.com)"
- [ ] All 7 triggers can be subscribed and receive at least one payload within 24h
- [ ] Create Booking action successfully creates a booking visible in https://zapier-demo.boothzen.com/admin/bookings
- [ ] Find Customer search returns at least one of the 3 seeded customers when searched by email
- [ ] Send Invoice on an existing booking causes an invoice email to be queued (visible in tenant outbox)
