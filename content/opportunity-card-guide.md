---
title: Opportunity Card Guide
subtitle: How to Use the Opportunity Card (J2)
audience: Contact center staff, PCCs
category: Pipeline
lastUpdated: Dec 14, 2026
---

# Opportunity Card Guide

Every patient has **one opportunity card** in the MWC Master Pipeline 12/2026. It tracks where the patient is in their journey. The system creates it, moves it, and fills most of it. **You read it, and after a visit you record the outcome on it.**

## The card at a glance

- **Who creates it:** The system — as soon as a new lead's clinic is known, or when a patient books, calls, or replies and doesn't have a card yet.
- **One card per patient:** The system always finds the patient's latest card and updates it. **Never create a second card.**
- **Owner:** Set on the contact automatically. Tasks go to that owner. The card's "Opportunity Owner" box is normally empty — that's fine.
- **Filled automatically (don't edit):** Stage, Status (open/won/lost), Visit Location, and Sale Type (new/renewal).
- **Filled by you:** Only the PVO fields, after a visit.

## Reference: Pipeline stages

A new patient typically moves through these stages:

**New Lead → SDR Outreach → Contacted → Consultation Booked → Intake Received → Outcome Pending → Final Stage**

| Stage | What It Means | What You Do |
| --- | --- | --- |
| New Lead | A new lead came in and their clinic is known | Work the "J2 Call new lead" task |
| SDR Outreach Started | You called and picked No Answer, Hung Up, or Bad Number — Valid Lead | Keep following up from your tasks |
| Contacted | The lead was reached (Callback Needed, Price Objection, Appointment Set) or replied | Get them booked |
| Qualified | Moved by daily automation — leave these alone | Nothing |
| Consultation Booked | A visit is on the calendar (booked or confirmed, before intake) | Help them confirm and finish intake if a task asks |
| Intake Received | Visit is confirmed and the intake form is submitted | Nothing — they're ready |
| Outcome Pending | 10 minutes after the visit start, no outcome recorded yet | **Record the outcome** (see "How to record" below) |
| Sold | Visit outcome was a sale (new patient). Card marked **won** | Nothing — post-visit texts are automatic |
| Renewal Appt — Sold | An existing member renewed. Card marked **won** | Nothing |
| A&D — Follow Up | Patient showed but didn't buy (Advised & Declined) | Follow up as your tasks say |
| No Show | Patient missed the visit | Work the "J2 No-show call" task. Win-back texts are automatic |
| Cancelled | The visit was cancelled | Rebook if they want. Win-back texts are automatic |
| Renewal — Missed | An existing member cancelled or didn't show | Work the "J2 Check visit (member)" task |
| Renewals | An existing member booked a new visit | Nothing — normal booking steps apply |
| Rebook Attempted | After a no-show or cancel, you logged a call result | Keep trying to rebook |
| Rebooked | The patient booked again after a no-show or cancel | Nothing — normal booking steps apply |
| No Book — Nurture | The lead didn't book after the follow-up series | Nothing unless a task appears |
| Disqualified | Outcome "Not a fit", or call result Not Qualified / Incorrect Number. Card marked **lost** | Nothing |
| Lost / Closed | Not Interested, Do Not Call, or win-back ended with no rebook. Card marked **lost** | Nothing. Don't text Do Not Call patients |

**How cards move:** The card moves to Sold, A&D, No Show, or Disqualified when the outcome is recorded in Mission Control. A cancelled appointment moves it to Cancelled. If the patient books again, the card moves back to a booked stage automatically.

## Reference: Card sections and fields

| Section | What's in It | Your Role |
| --- | --- | --- |
| **PVO — Start Here** | PVO — Outcome: Sold, A&D, Disqualified, or No-show | **Fill after the visit** |
| **PCC Visit Outcome** | Type (New/Renewal), Same Day/Come-Back, Product 1–3, Term 1–3, Price 1–3, Pay Type, Discount, Amount Collected, Down Payment, A&D Reason, Disqualified Reason, Provider, Reported Source, Credited PCC, Consult Notes | **Fill what applies to the visit** |
| Opportunity Details | Name, Pipeline, Stage, Status, Owner, Source | Leave alone |
| 03 Attribution & System | Visit Location (auto-filled) and tracking codes | Leave alone |
| 01 Sales Disposition | Sale Type — new/renewal (auto-filled) | Leave alone |
| 04 · System (do not edit) | System and older fields | Leave alone |

## How to record a post-visit outcome

**TEMPORARY — PVO fields are not live yet.** Until PVO fields are turned on, record all outcomes in **Mission Control only**. Do not use the PVO dropdown or the PVO fields on the card. The steps below describe the future process — follow them once you are told PVO is live.

### Current process (until PVO is live)

1. Open **Mission Control**.
2. Find the appointment on the **Consult Board**.
3. Record the outcome there (Sold, A&D, No-Show, etc.) with all required fields.
4. Mark the "J2 Mark outcome" task complete in GHL.

### Future process (once PVO is live)

### Option A — The dropdown (recommended)

1. Open the patient's card in the **MWC Master Pipeline 12/2026**.
2. Go to **"PVO — Start Here"**.
3. Pick **PVO — Outcome**: Sold, A&D, Disqualified, or No-show.
4. Fill in the required fields that appear.
5. Click **Save**.
6. Reload the screen. The card will move to the correct stage.
7. Open the card again and go to the **"PCC Visit Outcome"** tab. Fill in any optional fields, or fix anything you entered incorrectly, then **Save**.
8. Mark the "J2 Mark outcome" task complete.

### Option B — Drag the card

1. Drag the card from **Outcome Pending** to the correct outcome stage.
2. A form will show every field that outcome requires. Fill them in and click **Save**. The card will stay in the stage you dropped it in. If the required fields aren't filled, the outcome won't save and the card goes back to "Outcome Pending" on its own.
3. For optional fields, open the card, go to the **"PCC Visit Outcome"** tab, fill them in, then **Save**.

**Correcting an outcome with Option B:** When you change the outcome for a contact whose disposition is already written (e.g., marked Sold but should be A&D), drag the card to the correct stage. You will see some old fields from the previous outcome — **ignore them**. This is a GHL display glitch. Only the fields for the new outcome matter. Fill in the required fields for the correct outcome and save.

### Needs doctor review (MAR)

1. Drag the card to the **"MAR"** stage.
2. Write **Consult Notes** explaining why (at least 25 characters).
3. **Save**.

### Which fields go with which outcome

- **Sold:** products, terms, prices, pay type, discount, amount collected, down payment (optional — leave blank if none, do not type $0), down payment method
- **A&D:** A&D Reason (and A&D Other if the reason is "Others")
- **Disqualified:** Disqualified Reason (MUT or Not a fit)
- **MAR:** Consult Notes (at least 25 characters)
- **Any outcome:** Provider, Credited PCC, Consult Notes (recommended)

### Made a mistake?

1. Open the card, go to the **"PCC Visit Outcome"** tab, fix the fields, then **Save**.
2. If the card is in the wrong stage, drag it to the right one.
3. If it still looks wrong, tell your manager.

### Summary

- Every first-time outcome goes in the **"PVO — Start Here"** tab.
- Optional fields and any fixes go in the **"PCC Visit Outcome"** tab.

## Reference: Tasks and notes

| Task / Note | Why | What to Do |
| --- | --- | --- |
| J2 Mark outcome | Visit time passed with no outcome | Record the outcome (see above), including in Mission Control |
| J2 Check visit (member) | An existing member cancelled or didn't show (no texts sent) | Call to rebook if needed |
| J2 Check visit (other clinic) | The visit was at a different clinic than their preferred one | Check the visit and their preferred clinic |
| J2 Fix clinic (outcome without clinic) | An outcome came in but the patient has no clinic set | Check their details and set the right clinic |
| Notes starting with "J2:" | The system explaining what it did (e.g., "member kept as member, no texts sent") | Read only. No action needed |

## Do's and don'ts

| Do | Don't |
| --- | --- |
| Book renewals on the **MWC Renewal** calendar | Don't book renewals on the regular clinic calendars (Book in Richmond/Newport News/Virginia Beach) |
| Let the system create and move cards | Don't create cards by hand — it makes duplicates |
| Fill **PVO — Start Here** after every visit | Don't delete cards, even old or lost ones |
| Mark outcomes in Mission Control when the task says | Don't edit Stage, Status, Visit Location, Sale Type, or System sections |
| Drag a card only to put it in its matching outcome stage | Don't drag cards for any other reason |
| Fix a wrong outcome by changing PVO — Outcome | Don't make a new card to "start over" |

Questions? **Ask your manager or Rob.**
