---
name: sessions-usage-and-billing
description: Use when someone asks what Nori or Jiro costs, about plans, prices, the free trial, token markup, Enterprise or on-prem pricing, or when checking a usage limit, explaining extra compute charges, reading an invoice, cancelling, or deciding whether to change a plan or machine capacity.
---

# Usage and billing

Hosted Nori (Jiro) is priced per machine, not per token: Developer is $99/month with 3 machines, Team is $250/month with 5 machines and unlimited members, and extra machines are $50/month each. Every new organization starts with a 30-day free trial and no credit card. Enterprise is priced per deployment. Nori never marks up model tokens.

A busy week can mean more conversations, more model use or more paid compute. Check the measure that matches the question.

| Question | Where to look |
| --- | --- |
| How often did work start? | An admin can run nori-sessions stats sessions --since 7d. It counts machine claims by source over the last seven days. One chat can claim several machines over time. |
| Why did the model hit a limit? | Under Integrations → Token providers, check Usage remaining and the reset time for a Claude or ChatGPT subscription. These readings come from the account's last report. API keys have no subscription bars. |
| What did extra machines cost? | Where available, Fleet settings → Billing → Usage-based pricing shows the organization's extra compute for the billing period. Check Invoices for the actual bill. |

## Plans and prices

Jiro is the hosted, self-serve version of Nori. It is priced per machine, not per token. Current list prices are on <https://jiro.bot/#pricing>; your organization's Billing page shows the amounts that apply to you.

| | Developer | Team |
| --- | --- | --- |
| Price | $99/month, 3 machines included | $250/month for 5 machines ($50 per machine) |
| Extra machines | $50/month each | $50/month each |
| People | one person, the owner | unlimited members |
| Slack and Discord | members only | your chosen access mode |

Nori doesn't mark up or bill model tokens. Agents run on your own Claude or ChatGPT subscription or API key, connected under Integrations → Token providers, and your model provider bills that usage directly.

To sign up, choose a plan on <https://jiro.bot>. Signup starts a 30-day free trial that needs no card. Billing is per organization, through Stripe.

On Developer you can't add members, invite people or allow outside users, and pending invitations stop working. Slack runs in Guarded mode (or Restricted, if already set) and Discord runs members-only. Your saved settings come back if you switch to Team. Nobody is removed automatically: an organization with several members sees "The Developer plan is for one person. Remove members or switch to Team." A seat is an enabled member with an email address. Outside users you allow don't count.

## Free trial

The trial lasts 30 days and needs no card. A Developer trial runs five machines; after the trial it bills for three.

If the trial ends with no payment method, the subscription pauses. New sessions can't start, and running ones finish normally. If you're an admin or owner, follow these steps. Otherwise, ask one to activate the subscription.

1. Choose Activate subscription on the Your free trial has ended banner or in Fleet settings → Billing.
2. In Stripe, choose Start subscription, add a payment method if needed, and confirm payment. Saving a card alone leaves the subscription paused.
3. Return to Billing. Nori checks the subscription status with Stripe. To check again before the hourly refresh, run nori-sessions billing refresh.

## Check the subscription

On a self-serve hosted plan, the organization pays for machine capacity. Your model account covers model usage separately. Self-hosted installations may have no Billing page.

Admins and owners can open Fleet settings → Billing from the account menu. Check Machine capacity, review invoices or update the payment method there. Run nori-sessions billing summary for the plan or nori-sessions billing seats to check membership.

| Action | Admin | Owner |
| --- | --- | --- |
| Open Billing, view invoices | yes | yes |
| Update payment method, Manage in Stripe, Cancel subscription | yes | yes |
| Change machine capacity, Switch to Developer / Switch to Team | no | yes |
| Turn usage-based pricing on or off | no | yes |

To cancel, choose Cancel subscription on the Billing page or use Manage in Stripe.

## If your subscription ends

The banner shows your actual removal date and a Resubscribe button. The usual schedule:

| Day | What happens |
| --- | --- |
| 0 | Everyone sees Subscription ended. Owners and admins get an email. Everything keeps working. |
| 14 | Subscription ended: new sessions are paused. Running sessions finish. History and settings stay available. |
| 45 | Owners and admins get a final-notice email. |
| 60 | The workspace and its hosts are removed. |

Resubscribing before removal restores sessions. Save work you need well before the removal date.

## Change plans or capacity

For self-serve changes, Developer allows 3 to 10 machines and Team allows 5 to 10. Mid-period changes are prorated. A trial can temporarily include more machines. Member access (../sessions-access-control/SKILL.md) is separate from machine capacity.

- Team to Developer defaults to three machines. The owner must be the only seat. Pending invitations don't count and won't work on Developer.
- Developer to Team keeps the current subscription quantity, raising it to five if needed.

A switch at the default quantity keeps the trial, with or without a card. Changing capacity separately or picking a different quantity during the switch ends the trial early and requires a payment method.

For recurring shortages, an owner can choose Change machine capacity or switch plans where offered. Review the amount due now, renewal price and trial end date before confirming. Check Machine capacity again afterward. Lowering capacity lets active work finish.

## Decide whether to pay for occasional peaks

If waiting in the fleet queue (../sessions-fleet-management/SKILL.md) is fine, leave extra machines off. Where eligible, an owner can enable Run extra sandboxes when every paid machine is busy. Check the rates and set Monthly limit (USD) before choosing Save. Leaving it blank sets no owner limit.

Standard eligibility requires metering for your organization, an active subscription in good standing, a payment method and at least one paid invoice. A zero-dollar invoice doesn't qualify. Overdue payments pause new extras.

Approved early access can waive the paid invoice requirement and allow extras during a trial. You still need a payment method. Trial usage can appear on the first invoice. The lower of the early access limit and any limit you set applies.

A new or resumed chat can use an extra machine when included capacity is busy. A large size can also need one if it exceeds the included memory budget, even with a slot free. If extras are unavailable, a request too large for the entire fleet can be refused. Try a smaller size instead of waiting for a slot.

Nori measures the CPU and memory reserved for each live extra machine. For example, ten minutes with two reserved vCPUs and 4 GiB of memory add 20 vCPU-minutes and 40 GiB-minutes, even if the build barely uses the CPU. At the time of writing the rates are 0.23652¢ per vCPU-minute and 0.08004¢ per GiB-minute. Check nori-sessions billing usage for totals, eligibility and current rates.

An owner can set extras and the limit from the CLI. Each save replaces the previous limit. Give either --monthly-limit-cents or --unlimited.

```bash
nori-sessions billing set-usage --enabled true --monthly-limit-cents 20000
nori-sessions billing usage
```

The limit resets each billing period. Reaching it or turning extra machines off stops new extras. Running work can finish and take spend past the limit. Charges already incurred still apply.

## Enterprise, on-prem and self-hosted

Nori Enterprise runs on-prem or in your own AWS or Azure account, with integration services and SAML, SCIM and OIDC included. Source licensing is available on request. Pricing is custom per deployment. See <https://noriagentic.com/enterprise> and book a call at <https://noriagentic.com/book-a-demo>. A pilot team can start on hosted Jiro meanwhile.

## Common questions

What does a 5-machine team cost? $250/month on Team, with any number of members. Model usage goes to your provider.

Does Nori mark up tokens? No. Nori bills machines only.

Do I need a card to try Nori? No. The 30-day trial needs no card.

Can an admin raise machine capacity? No. Capacity and plan changes are owner-only.
