---
title: Contact Center Guide
subtitle: Handling Leads and Appointments (J2)
audience: Contact center staff, SDRs
category: Contact Center
lastUpdated: Dec 14, 2026
---

# Contact Center Guide

The J2 system handles most texts, emails, card moves and record-keeping automatically. Your job is to **talk to patients, book them, and work the tasks the system gives you**.

## The basics: 5 golden rules

- **Let the system move cards.** The only exception is recording the visit outcome (see "How to record the outcome").
- **Don't edit system fields.** Anything marked "System — do not edit" is managed automatically. *(PVO visit-outcome fields are in progress — skip those for now.)*
- **Work your tasks.** Every alert creates a task assigned to the lead's owner. Complete it, then mark it done.
- **Always pick a call result.** After every call, choose a disposition. The system uses it to decide what happens next.
- **Don't touch calendar settings.** Book, move and cancel appointments — that's it.

## How to handle new leads

**Owner is assigned automatically.** Each new lead gets an owner. If no one owns it yet, it defaults to the clinic owner:

| Clinic | Default Owner |
| --- | --- |
| Richmond | D'Sean |
| Newport News | Ashley |
| Virginia Beach | Conner |
| Unknown clinic | Rob |

**Texts and emails go out automatically.** The lead gets follow-up messages from the clinic, signed with the owner's first name. You don't need to send these.

**If the clinic is unknown**, the system texts: "Which clinic can I get you into today? Reply 1 Richmond, 2 Newport News, 3 Virginia Beach." The clinic is set from their reply or from the calendar they book on.

**Your job: call fast.** You get a "J2 Call new lead" task and a "New lead" email. Call within **15 minutes** during open hours. You may also get a "J2 Call new lead (2nd)" for a follow-up call.

**Missed calls** get an automatic AI reply. You still get a callback task.

### What to pick after a call

| Call Result | What Happens Next |
| --- | --- |
| Requested Appointment | You get a "J2 Book this lead" task. Book them on their clinic calendar. |
| Follow Up Needed | You get a "J2 Call back" task. Call them back. |
| Not Interested / Not Qualified | Follow-up texts stop. If they have a visit booked, you get "J2 Cancel visit (negative call)". |
| Do Not Call / Incorrect Number | All texts and calls are blocked. Follow-up stops completely. |
| Bad Number — Valid Lead | You get "J2 Fix phone." Find a working number. Don't mark them DND. |
| No Answer / Voicemail / Hung Up / Call Completed | Logged on the lead. Keep working your tasks. |

## How to book, confirm, reschedule and cancel

**Always book on the patient's clinic calendar** (Richmond, Newport News or Virginia Beach). The system handles the rest:

- **Booked more than 24 hours ahead** — the patient gets a "your visit is held" text and is asked to reply **YES** to confirm.
- **Booked within 24 hours** — the patient gets a "you're confirmed" text. No YES needed.
- **Reminders are automatic** — intake-form nudges, an evening-before text, and a day-of text. When the intake form is submitted, they get an "all set" message.
- **Not confirmed?** The system sends a check-in text. If there's still no YES, you get a "J2 Call to confirm visit" task. If nobody confirms, the time slot is released and the patient is notified by text.

**When you book manually** (phone booking, walk-in, rebook after a cancel), leave the appointment status as **New**. Do not set it to Confirmed — the system handles confirmation automatically.

### Rescheduling — the right way

1. Open the **existing** appointment and change the date/time.
2. Save. The system texts the new time automatically.
3. If the new time is more than 24 hours away, the patient is asked to reply YES again. Within 24 hours, it confirms automatically.

**You can also change the calendar/location** on the same appointment. If a contact asks to book at a different clinic, just edit the existing appointment and swap the calendar — no need to delete or create a new one.

**Do NOT cancel and rebook.** That sends cancellation texts to the patient.

### Fixing a wrong appointment

If an appointment was booked incorrectly (wrong time, wrong clinic, wrong contact):

1. **Mark the appointment as Invalid** first.
2. **Delete** the invalid appointment immediately.
3. **Create a new appointment** with the correct details — it will start with unconfirmed status.

**Never cancel an incorrect appointment.** Cancelling triggers win-back texts to the patient, which makes no sense for a booking error. Invalid + delete avoids that.

### Cancelling

**Only cancel when the patient explicitly tells you to cancel.** Never cancel on your own or to fix a mistake — use the Invalid + Delete process above instead.

When a patient truly wants to cancel, the system sends win-back texts automatically. If they can't be texted, you get a "J2 Rebook cancelled visit" task.

### Opt-outs

If a patient texts **STOP**, they're opted out automatically. Never text them by hand. If they had a visit booked, you get a task to call about it.

## Edge cases: Gated leads (people who can't book online)

Some leads have a history of no-shows, cancellations, or multiple reschedules. When they try to book again, **online booking is blocked** ("gated").

You get a "Booking gated" email at info@ and a task "J2 Booking gated — reach out."

**What to do:**

1. Call them.
2. Kindly find out what happened before and what stopped them from coming.
3. Help them pick a visit time they can realistically keep.
4. Book it for them on their clinic calendar.

The alert clears itself once they're booked or show up. You don't need to change anything on the contact.

## How to record the outcome after a visit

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

- **Sold:** products, terms, prices, pay type, discount, amount collected, down payment, down payment method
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

### Mission Control

The "J2 Mark outcome" task still asks you to mark the outcome in Mission Control. **Keep doing that until you're told otherwise.**

## Reference: Tasks and alerts

Tasks are assigned to the lead's owner and are due the same day. Most come with an email to info@menswellnesscenters.com.

| Task | Why | What to Do |
| --- | --- | --- |
| J2 Call new lead + "New lead" email | New lead came in | Call within 15 min during open hours |
| J2 Call new lead (2nd) + "Second call" email | Lead still not booked | Make the second call. If it says no SMS consent, don't text |
| J2 Get phone number | Lead has no phone | Find and add their phone number |
| J2 Find clinic | Clinic not known | Find out which clinic they want |
| J2 Lead came back + "Lead came back" email | Lead already in follow-up booked or replied again | Check their history and reach out |
| J2 Member enquiry | An existing member enquired | Follow up with them |
| J2 Member replied + "Patient replied" email | Patient texted back; auto texts stopped | Answer by text within 15 min (7 AM — 10 PM ET) |
| J2 Member replied (no clinic) / (chat/social) | Reply with no clinic, or from chat/social | Read it, find their clinic, and answer |
| J2 Call back + "Missed call" email | Patient called and nobody picked up | Call back today |
| J2 Book this lead | You picked Requested Appointment | Book them on their clinic calendar |
| J2 Call back | You picked Follow Up Needed or price objection | Call them back |
| J2 Fix phone | Number not working | Find and save a working number. Don't mark DND |
| J2 Lead not dispositioned | No call result 2+ hours after lead came in | Call if needed and pick the call result |
| J2 Confirm visit (preference) | Patient chose how/when to be confirmed | Confirm the visit their way, at their best time |
| J2 Unconfirmed visit | Intake form not done | Call to confirm the visit |
| J2 Unconfirmed visit (no SMS) | Can't text this patient | Call to confirm the visit |
| J2 Move visit (closure) | Clinic is closed that day | Call and move the visit (edit the appointment) |
| J2 Call to confirm visit + email | Patient hasn't replied YES | Call to confirm today |
| Late YES task + email | Patient replied YES after time was released | **High priority**: call and rebook today |
| J2 Booking gated + email | Past no-shows/cancels/reschedules | See "Edge cases: Gated leads" above |
| J2 Opted out while booked + email | Patient opted out but still has a visit | Text opt-out: call (don't text). Phone opt-out: don't text or call — decide with the clinic |
| J2 Re-opt-in | Patient texted START | Review their request to get texts again |
| J2 Cancel visit (negative call) | Negative call result but visit still booked | Cancel the visit if they don't want it |
| J2 Mark outcome | Visit time passed with no outcome | Record the outcome and mark in Mission Control |
| J2 No-show call + email | Patient missed their visit | Call to rebook today |
| J2 Rebook cancelled visit | Patient cancelled and can't be texted | Call to rebook |
| J2 Check visit (member/other clinic) | Member cancelled/no-show, or visit at different clinic | Check and rebook if needed |
| J2 Fix clinic | Visit outcome but no clinic on the contact | Set the right clinic |
| J2 Service recovery + email | Patient complained after their visit | Call them today and make it right |

**FYI emails (no task):** "New booking" and "Visit moved" emails go to consult-results@menswellnesscenters.com. You'll also see GHL bell notifications for new leads and second calls.

## Reference: Contact Center KPIs (individual performance)

1. **Speed to lead:** how fast a new lead gets its first call or text after coming in.
2. **Calls logged:** how many calls were logged in GHL with a result.
3. **Overdue tasks:** how many assigned tasks are past due. Lower is better.
4. **Intake completed:** how many patients finished their intake before the visit.
5. **Outcome logged:** how many calls or tasks have an outcome recorded.
6. **Calls made:** total outbound calls.
7. **Connect rate:** the percent of calls where you actually reached the person.
8. **Text response time:** how fast you reply when a patient texts in.

## Do's and don'ts

| Do | Don't |
| --- | --- |
| Let the system move cards | Don't drag cards between stages (except to record the visit outcome) |
| Fill PVO — Start Here after every visit | Don't edit system fields or tags |
| Mark outcomes in Mission Control when the task says | Don't cancel and rebook to move a visit — edit the appointment instead |
| Fix wrong appointments: Invalid → Delete → Create new | Don't cancel an appointment unless the patient explicitly asks to cancel |
| Complete tasks when done | Don't send booking, reminder or reschedule texts by hand — they're automatic |
| | Don't text anyone who opted out (STOP) |
| | Don't change calendar settings or notifications |
| | Don't leave tasks open |

Questions? **Ask your manager or Rob.**
