# BoothZen Zapier App

Official Zapier integration for [BoothZen](https://boothzen.com) — embed your photo booth booking events into 7000+ apps.

## Triggers (7 — instant via REST hooks)
- New Booking (`booking.created`)
- Booking Updated (`booking.updated`)
- Booking Cancelled (`booking.cancelled`)
- New Lead (`lead.created`)
- Payment Succeeded (`payment.succeeded`)
- Payment Failed (`payment.failed`)
- Quote Accepted (`quote.accepted`)

## Actions (6)
- Create Booking
- Create Lead
- Find Customer (search)
- Create Note
- Send Invoice
- Update Booking

## Authentication
API-key based. Operator generates a key at https://app.boothzen.com/admin/settings/api-keys and pastes it into the Zap connection setup. Keys are prefixed `bz_live_` (production) or `bz_test_` (sandbox).

## Development
```bash
npm install
zapier login
zapier register "BoothZen"   # first time only — writes .zapierapprc
npm test
npm run validate
npm run push                  # push to private app for testing
```

## License
MIT — see LICENSE.
