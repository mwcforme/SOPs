---
title: Outcome Capture Field Requirements
subtitle: Mandatory Fields for GHL → Mission Control Sync
audience: Developers, Managers
category: Technical
lastUpdated: Dec 14, 2026
---

# Outcome Capture Field Requirements

When GHL sends disposition data back to Mission Control via the outcome capture webhook, these are the field requirements. Missing mandatory fields will cause broken calculations, failed validations, or incomplete records.

## Must send — MC cannot function without these

| Field | Why It's Mandatory |
| --- | --- |
| `contactId` | MC can't find the disposition without it — the entire match fails |
| `outcome` | MC uses this to decide every clearing rule, every guard, every computed field |

## Must send for Sold — financial math breaks without these

| Field | What Breaks If Missing |
| --- | --- |
| `price1` | Gross = 0, remaining balance = 0, all financial fields wrong |
| `product1` | MC requires at least one product for Sold — validation rejects without it |
| `term1` | Renewal date can't be computed — it needs the longest term |
| `payType` | MC requires this for Sold. Also drives the `financed` boolean (PIF = not financed, everything else = financed) |
| `amountCollected` | Stored as `monetary_value` — MC's net collected figure. If missing, it's 0 |
| `downPayment` | Remaining balance = gross minus down payment. If missing, remaining balance = gross |

## Must send for A&D — MC rejects without these

| Field | What Breaks If Missing |
| --- | --- |
| `adReason` | MC requires this for A&D outcomes — validation fails without it |
| `adExplanation` | Required when adReason is "Others" — validation fails |

## Must send for Disqualified

| Field | What Breaks If Missing |
| --- | --- |
| `disqualifiedReason` | No record of why the contact was disqualified |

## Should send — data is incomplete without these

| Field | What Happens If Missing |
| --- | --- |
| `opportunityId` | MC falls back to contactId match (less precise — grabs latest appointment, which might be wrong) |
| `creditedPcc` | No credited consultant on the disposition |
| `provider` | Reports show no provider |
| `pipelineStage` | No confirmation of where the card landed in GHL |
| `consultNotes` | No consult notes on the record |
| `type` | MC doesn't know if it's new or renewal — `op_sale_type` stays null |
| `discountType` | If there's a discount amount but no type, MC doesn't know if it's percent or dollar — gross calculation may be wrong |
| `discountAmount` | If discountType is sent but amount isn't, discount is treated as 0 |
| `price2`, `price3` | Not added to gross — total program amount is understated |
| `term2`, `term3` | Renewal date uses the longest term — if a longer term is on slot 2 or 3 and it's missing, renewal date is too early |

## Don't care — MC handles missing gracefully

| Field | What Happens If Missing |
| --- | --- |
| `j2Outcome` | Just stored for reference — no logic depends on it |
| `j2OutcomeDate` | Just stored for reference |
| `sameDayComeBack` | Defaults to false/false — no breakage |
| `downPaymentMethod` | Null is fine — only required when down payment is greater than 0 on a Sold |
| `reportedSource` | Stored in `op_referred_by` — purely informational |
| `product2`, `product3` | Null is fine — optional product slots |

## Reference: Summary for Hammad

**Always send:** `contactId`, `outcome`

**Send for Sold:** `price1`, `product1`, `term1`, `payType`, `amountCollected`, `downPayment` plus any product 2/3 slots that have values

**Send for A&D:** `adReason` plus `adExplanation` if reason is "Others"

**Send for Disqualified:** `disqualifiedReason`

**Always try to send:** `opportunityId`, `creditedPcc`, `provider`, `pipelineStage`

Everything else is nice to have but won't break the record.
