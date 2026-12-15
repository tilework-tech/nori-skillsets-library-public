---
name: sessions-usage-and-billing
description: Use when checking a usage limit, explaining extra compute charges, reading an invoice or deciding whether to change a plan or machine capacity.
---

# Usage and billing

A busy week can mean more conversations, more model use or more paid
compute. Check the measure that matches the question.

| Question | Where to look |
| --- | --- |
| How often did work start? | An admin can run `nori-sessions stats sessions --since 7d`. It counts machine claims by source over the last seven days. One chat can claim several machines over time. |
| Why did the model hit a limit? | Under **Integrations → Token providers**, check **Usage remaining** and the reset time for a Claude or ChatGPT subscription. These readings come from the account's last report. API keys have no subscription bars. |
| What did extra machines cost? | Where available, **Settings → Billing → Usage-based pricing** shows the organization's extra compute for the billing period. Check **Invoices** for the actual bill. |

## Check the subscription

On a self-serve hosted plan, the organization pays for machine capacity.
Your model account covers model usage separately. Self-hosted
installations may have no Billing page.

Admins and owners can open **Fleet settings → Billing** from the
account menu. Check **Machine capacity**, review invoices or update
the payment method there. Run
`nori-sessions billing summary` for the plan or
`nori-sessions billing seats` to check membership.

## Change plans or capacity

For self-serve changes, the minimum is three machines on Developer and
five on Team. A trial can temporarily include more machines.
[Member access](../sessions-access-control/SKILL.md) is separate from
machine capacity.

- **Team to Developer** defaults to three machines. The owner must be
  the only seat. Pending invitations don't count and won't work on
  Developer.
- **Developer to Team** keeps the current subscription quantity,
  raising it to five if needed.

A switch at the default quantity keeps the trial, with or without a
card. Changing capacity separately or picking a different quantity
during the switch ends the trial early and requires a payment method.

For recurring shortages, an owner can choose **Change machine capacity**
or switch plans where offered. Review the amount due now, renewal price
and trial end date before confirming. Check **Machine capacity** again
afterward. Lowering capacity lets active work finish. If a trial ends
without a payment method, the subscription pauses. An admin or owner
can choose **Add payment method** on the trial-ended banner.

## Decide whether to pay for occasional peaks

If waiting in the [fleet queue](../sessions-fleet-management/SKILL.md)
is fine, leave extra machines off. Where eligible, an owner can enable
**Run extra sandboxes when every paid machine is busy**. Check the
rates and set **Monthly limit (USD)** before choosing **Save**.
Leaving it blank sets no owner limit.

Standard eligibility requires metering for your organization, an
active subscription in good standing, a payment method and at least
one paid invoice. A zero-dollar invoice doesn't qualify. Overdue
payments pause new extras.

Approved early access can waive the paid invoice requirement and
allow extras during a trial. You still need a payment method. Trial
usage can appear on the first invoice. The lower of the early access
limit and any limit you set applies.

A new or resumed chat can use an extra machine when included capacity
is busy. A large size can also need one if it exceeds the included
memory budget, even with a slot free. If extras are unavailable,
a request too large for the entire fleet can be refused. Try a smaller
size instead of waiting for a slot.

Nori measures the CPU and memory reserved for each live extra machine.
For example, ten minutes with two reserved vCPUs and 4 GiB of memory
add 20 vCPU-minutes and 40 GiB-minutes, even if the build barely uses
the CPU. Check `nori-sessions billing usage` for totals and rates.

The limit resets each billing period. Reaching it or turning extra
machines off stops new extras. Running work can finish and take spend
past the limit. Charges already incurred still apply.
