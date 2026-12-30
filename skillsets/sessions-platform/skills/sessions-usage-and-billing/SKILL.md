---
name: sessions-usage-and-billing
description: Use when someone asks what Nori or Jiro costs, about plans, prices, the free trial, token markup, Enterprise or on-prem pricing, or when checking a usage limit, explaining extra compute charges, reading an invoice, cancelling, or deciding whether to change a plan or machine capacity.
---

# Usage and billing

Hosted Nori (Jiro) is priced per machine, not per token: Developer is $99/month with 3 machines, Team is $250/month with 5 machines and unlimited members, and extra machines are $50/month each. Every new organization starts with a 30-day free trial and no credit card. Enterprise on-prem or in your own cloud is priced per deployment. Nori never marks up model tokens.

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

What counts as a machine? One running conversation uses one machine. A chat, a Slack thread and an automation run each need their own. An idle conversation holds its machine until it is released, so choose Done when you finish. Ready machines that Nori keeps warm don't count.

Nori doesn't mark up or bill model tokens. Agents run on your own Claude or ChatGPT subscription or API key, connected under Integrations → Token providers, and your model provider bills that usage directly.

To sign up, choose a plan on <https://jiro.bot>. Signup starts a 30-day free trial that needs no card. Billing is per organization, through Stripe.

On Developer you can't add members, invite people or allow outside users, and pending invitations stop working. Slack runs in Guarded mode (or Restricted, if already set) and Discord runs members-only. Your saved settings come back if you switch to Team. Nobody is removed automatically: an organization with several members sees "The Developer plan is for one person. Remove members or switch to Team." A seat is an enabled member with an email address. Outside users you allow don't count.

## Free trial

The trial lasts 30 days and needs no card. A Developer trial runs five machines and normally bills for three afterward. If the banner says the trial machines paused for inactivity, an admin or owner can choose **Resume machines · Free**. This keeps the original trial end date.

During the last three days, admins and owners can see a reminder. Open **Review subscription** to check the date and payment method. With a default payment method, billing starts at the end of the trial unless cancellation is scheduled. Without one, new sessions pause and running sessions finish normally.

If the trial has already ended, an admin or owner can resume it from Fleet settings → Billing.

1. Choose **Add payment method** if prompted. Save it in Stripe and return to Billing. Saving the payment method alone leaves the subscription paused.
2. Choose **Review subscription**. Check the plan, payment method, amount due today and next renewal.
3. Choose **Pay and resume**. If you see **Finish payment**, open that invoice in Stripe and complete payment. Return to Billing and check for an active subscription. To refresh the status manually, run nori-sessions billing refresh.

Members can choose **Request activation** on the banner. Admins and owners see the request in Nori. Return to the same browser to see **Access restored** once new sessions can start again.

## Check the subscription

On a self-serve hosted plan, the organization pays for machine capacity. Your model account covers model usage separately. Self-hosted installations may have no Billing page.

Admins and owners can open Fleet settings → Billing from the account menu. Check Machine capacity, review invoices or update the payment method there. Run nori-sessions billing summary for the plan or nori-sessions billing seats to check membership.

| Action | Admin | Owner |
| --- | --- | --- |
| Open Billing, view invoices | yes | yes |
| Update payment method, Manage in Stripe, Cancel subscription | yes | yes |
| Resume, restart or keep a subscription | yes | yes |
| Change machine capacity, Change plan | no | yes |
| Turn usage-based pricing on or off | no | yes |

Check **Payment method for this plan** before changing the default. A subscription can use its own payment method, including Link. **Invoices** shows the remaining balance on open invoices. For an overdue payment, included machines keep running, but extra machines stop starting until you pay.

To cancel, choose **Cancel subscription** or **Manage in Stripe**. Check the end date when you return. If you change your mind before that date, choose **Keep subscription** and confirm. This removes the scheduled cancellation without charging you today. Updating a payment method alone leaves the cancellation in place.

## If your subscription ends

If the subscription has already been canceled, open **Review subscription** on the banner. In Billing, choose **Restart subscription** when available. Check the previous plan, machine count and price, then choose **Pay and restart**. This starts a new subscription today without another trial. If there's an open invoice, choose **Finish payment** instead. Contact Nori if you can't restart or the banner says the workspace is being retired.

If removal is scheduled, check the date on the banner. The usual schedule is below.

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
- Change plan also lists Enterprise. Select it to see its price, machine range and what it includes before you confirm. Contact Nori if you're asked to remove members first, if Review charge says the plan isn't available yet, or to move down from Enterprise.

A switch at the default quantity keeps the trial, with or without a card. Changing capacity separately or picking a different quantity during the switch ends the trial early and requires a payment method.

For recurring shortages, an owner can choose Change machine capacity or Change plan. Choose Review charge to see the charge or credit, renewal price and any change to the trial end date, then Confirm change. A change awaiting payment takes effect once you pay the invoice. Check Machine capacity again afterward. Lowering capacity lets active work finish.

## Decide whether to pay for occasional peaks

If waiting in the fleet queue (../sessions-fleet-management/SKILL.md) is fine, leave extra machines off. Where eligible, an owner can enable Run extra sandboxes when every paid machine is busy. Check the rates and choose **Set an owner limit (USD)** or **Unlimited (no owner limit)**, then **Save**. If Nori set a budget, it still applies when you choose no owner limit. Billing shows a warning at 80% of the saved limit and when you reach it.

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

Nori Enterprise runs on-prem or in your own AWS, Google Cloud (GCP) or Azure account, with integration services and SAML, SCIM and OIDC included. Source licensing is available on request. Pricing for these deployments is custom, set per deployment. For Enterprise on hosted Nori, an owner can see the price under Change plan. See <https://noriagentic.com/enterprise> and book a call at <https://noriagentic.com/book-a-demo>. A pilot team can start on hosted Jiro meanwhile.

## Common questions

What does a 5-machine team cost? $250/month on Team, with any number of members. Model usage goes to your provider.

Does Nori mark up tokens? No. Nori never bills model tokens. During onboarding, before you connect a model, Nori supplies the model at no charge, up to a limit (../sessions-quickstart/SKILL.md).

Do I need a card to try Nori? No. The 30-day trial needs no card.

Can an admin raise machine capacity? No. Capacity and plan changes are owner-only.
