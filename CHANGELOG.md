# Changelog

## 0.1.0 - 2026-05-11

Initial release.

- 7 instant triggers via REST hooks: booking.created, booking.updated, booking.cancelled, lead.created, payment.succeeded, payment.failed, quote.accepted
- 6 actions: Create Booking, Create Lead, Find Customer, Create Note, Send Invoice, Update Booking
- API-key authentication via Bearer token (bz_live_… / bz_test_… keys from app.boothzen.com)
- Stripe-style error envelope mapping (RefreshAuth on 401, Throttled on 429)
- Idempotency-Key auto-attached on every create + update
- Zapier Platform CLI v15+
- Demo tenant credentials documented for Zapier reviewer
