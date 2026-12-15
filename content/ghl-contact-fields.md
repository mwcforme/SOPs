---
title: GHL Contact Page Fields
subtitle: What the Fields Mean and When to Act
audience: All staff
category: General
lastUpdated: Dec 15, 2026
---

# GHL Contact Page Fields

Every contact in GHL has fields that the system fills automatically. These fields tell you where a person is in the booking, confirmation, and intake process. **Don't edit these fields by hand** — the system manages them. Use them to understand what's happening and what to do next.

## Reference: Confirmation fields

These fields track whether the person confirmed their appointment.

| Field | Possible Values | What It Means |
| --- | --- | --- |
| **confirmation_status** | `pending` | They booked but haven't confirmed yet. Wait for their YES reply or follow up |
| | `confirmed` | They're locked in. Check `confirmation_method` to see how |
| | `follow_up_sent` | The system sent a follow-up text. Still waiting for a reply |
| | `staff_queue` | The system couldn't reach them by text. **Staff needs to call** |
| | `released` | The appointment was released because nobody confirmed after staff called twice |
| **confirmation_method** | `patient_reply` | They confirmed by replying YES to the text |
| | `intake_complete` | They confirmed by completing their medical intake form |
| | `staff_call` | Staff called and confirmed on their behalf |
| | `auto_confirmed` | Same-day booking — confirmed automatically, no YES needed |
| **staff_call_attempts** | `0`, `1`, `2` | How many times staff called to try to confirm. The system releases the appointment after 2 failed attempts |
| **confirmed_at** | Date and time | The exact moment the appointment was confirmed |
| **follow_up_sms_sent_at** | Date and time or empty | When the system sent the follow-up text. Empty if they confirmed before the follow-up was needed |
| **staff_queue_at** | Date and time or empty | When the system moved them to the staff call queue. Empty if they confirmed before that step |

## How to act on confirmation status

| Status | What to Do |
| --- | --- |
| **pending** | Nothing yet — wait for their reply or the system's follow-up |
| **confirmed** | Nothing — they're locked in |
| **follow_up_sent** | Wait for their reply. If you have a "J2 Call to confirm visit" task, call them |
| **staff_queue** | **Call them today.** The system couldn't reach them by text. You'll have a task for this |
| **released** | The time slot was given up. If they reply YES late, you get a high-priority rebook task |

## Reference: Funnel progress fields

These fields track where the person is in the booking and intake journey.

| Field | What It Shows |
| --- | --- |
| **Funnel Stage** | Where they are: `Booking`, `Intake`, or `Complete` |
| **Funnel Status** | Whether they finished that stage: `In Progress` or `Completed` |
| **Last Step Reached** | The last screen they saw (e.g., `I17 — Consent + submit`) |
| **Last Step Completed** | The last step they actually finished. If this matches Last Step Reached, they completed everything |
| **Funnel Resume URL** | If they left mid-intake, this link takes them back to where they stopped. **Send this link if they ask to finish their intake** |
| **Last Activity Date & Time** | The last time they did anything in the funnel |

## How to use funnel fields

- **Funnel Status = Completed** — they finished everything. Nothing to do.
- **Funnel Status = In Progress** — they started but didn't finish. Check Last Step Reached to see where they stopped.
- **Last Step Reached ≠ Last Step Completed** — they opened a page but didn't finish it. They might need help.
- **Funnel Resume URL** — if a patient calls and says "I couldn't finish the intake," send them this link. It picks up where they left off.

## Do's and don'ts: Contact fields

| Do | Don't |
| --- | --- |
| Read these fields to understand where the patient is | Don't edit confirmation_status, confirmation_method, or any funnel fields by hand |
| Use the Funnel Resume URL if a patient needs to finish intake | Don't copy intake or resume links between contacts — each link is unique |
| Check confirmation_method to know how they confirmed | Don't assume "confirmed" means they replied YES — it could be intake, staff call, or auto |
| Act on staff_queue — call them | Don't ignore a staff_queue status — the patient is waiting |
