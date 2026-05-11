# Zapier Beta Recruitment Plan

> **Critical context:** Zapier requires apps to demonstrate **≥10 active users using the integration for ≥30 days** before the public-review gate opens. Our app can be installed in private mode immediately (via shareable invite link), but the public app directory listing requires both this gating threshold AND a successful Zapier review (2–6 weeks). v14.0 launches WITHOUT a public Zapier directory listing — the integration ships as a private app accessible via invite link.

## Threshold

- ≥10 active users (each must connect their own API key + run at least one Zap successfully)
- ≥30 days of sustained use in private state
- ≥1 Zap per user using either a trigger OR an action

## Source of beta users

1. **Existing BoothZen operators** — email 2,000+ existing tenants the day v14.0 launches with subject "Connect BoothZen to 7,000+ apps via Zapier (beta)" and a shareable invite link to the private Zapier app.
2. **Niche communities** — share invite link in:
   - r/photobooth, r/EventProfs subreddits
   - Photo Booth Owners Worldwide Facebook group (35k members)
   - Wedding Pro Network on LinkedIn
3. **Direct outreach** — reach out to 50 operators who have a CRM (HubSpot, Pipedrive, GoHighLevel) and pitch Zapier as the bridge.

## Tracking

Owner monitors active-user count weekly via:
```sql
-- Count distinct API keys with at least one /v1/zapier/subscribe in last 30 days
SELECT COUNT(DISTINCT api_key_id) FROM zapier_subscriptions
  WHERE created_at > NOW() - INTERVAL 30 DAY;
```

Target: 5 active users in week 1, 10 by week 4. If <10 by week 6, expand outreach to international event-planning communities.

## Public submission

Only after threshold met:
1. Visit https://developer.zapier.com/app/<app_id>/versions
2. Click "Submit for Review"
3. Fill review form (app description, use cases, screenshots, demo tenant credentials from DEMO_TENANT.md)
4. Review queue 2–6 weeks
5. Upon approval: app appears at https://zapier.com/apps/boothzen/integrations

## Anti-pattern: do NOT mark Phase 147 "complete" based on this plan alone

Phase 147 success criteria say "both apps submitted to their respective directories". For Zapier, "submitted" is gated on the BETA threshold. The phase **summary** documents this honestly: code shipped, private app live, public submission pending threshold + review. v14.0 launch announcement avoids any phrasing that implies "available in the Zapier directory".

10 active users / 30 days — non-negotiable Zapier policy. 10 active users / 30 days is the minimum.
