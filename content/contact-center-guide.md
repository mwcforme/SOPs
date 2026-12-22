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

### Notes, tasks, and communication

**Leave good notes — on both the opportunity card and the contact page**

Every time you interact with a lead, leave a note. You can add notes in two places:

- **Opportunity card → Notes tab:** Use this for notes specific to the visit or the sales journey — what happened during a call, what the lead is interested in, their concerns, pricing questions, what was discussed.
- **Contact page → Notes tab:** Use this for general information about the person that carries across all opportunities — preferred contact time, language preference, family member who referred them, previous experience at another clinic.

The opportunity card is a shortcut — it's where most daily notes go. But the contact page is the long-term record. Good notes in both places set you up for success in lead management and help your peers when they pick up where you left off.

**Create tasks for yourself and others**

Tasks keep you aware of what you need to do next. After every call, ask yourself: *"What's the next step?"* Then create a task for it.

- **For yourself:** "Call Rob back Thursday at 10 AM — he's checking with his wife about the schedule."
- **For a peer:** "Ashley — Rob prefers Newport News but his insurance question needs a manager. Due today."
- **For the PCC:** "Ryan — Rob booked for Friday 2 PM Richmond. Interested in TRT, concerned about cost, asked about financing. Notes on the card."

Always include: **who** needs to do it, **what** they need to do, **why** (the context), and **when** it's due. A task with no due date gets forgotten. A task with no context gets ignored.

**Communicate with your peers**

Contact center members and PCCs share leads. When something changes — a lead books, cancels, reschedules, has a concern, or moves to a new stage — tell the people who need to know.

- **When you book a lead:** Message the assigned PCC with the visit details and what you learned on the call.
- **When a lead has a concern:** Note it on the card AND message the PCC so they can prepare.
- **When an outcome needs attention:** If a visit happened and the outcome isn't recorded, flag it. Don't wait for the system to create a task.
- **When a lead is shared between centers:** Make sure the receiving PCC has the full picture — not just a name, but what stage the lead is in, what's been tried, and what needs to happen next.

The goal: **no one should ever open a card and wonder what's going on.** Your notes, tasks, and messages are what make that possible.

### The golden rule

You are the bridge between the lead and the PCC. Every call you make, every note you leave, every message you send to the PCC — that's what turns a cold lead into a booked visit and a booked visit into a sale.

**Speed. Notes. Communication.** That's what sets a great contact center team apart.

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

**Do not cancel and rebook.** Keep the original appointment status as **Confirmed** and create a **new** appointment with status **New**. This way the patient gets a fresh confirmation text and can reply YES.

1. Leave the original appointment as-is — do not change its status.
2. Create a **new appointment** for the new date/time. Set the status to **New**.
3. The patient will receive the confirmation text for the new appointment.

**You can also change the calendar/location** on the same appointment if the patient just wants a different clinic. Edit the existing appointment and swap the calendar — no need to delete or create a new one.

### Fixing a wrong appointment

If an appointment was booked incorrectly (wrong time, wrong clinic, wrong contact):

1. **Mark the appointment as Invalid** first.
2. **Delete** the invalid appointment immediately.
3. **Create a new appointment** with the correct details — it will start with unconfirmed status.

**Never cancel an incorrect appointment.** Cancelling triggers win-back texts to the patient, which makes no sense for a booking error. Invalid + delete avoids that.

### Cancelling

**Only cancel if the patient explicitly told you to cancel** — by phone, email, or text. Never cancel on your own judgment or to fix a mistake.

- If they just want to cancel and **not** rebook, change the appointment status to **Cancelled**.
- If they want to rebook at a different time, **don't cancel** — keep the original as Confirmed and create a new appointment as New (see "Rescheduling" above).

When a patient truly cancels, the system sends win-back texts automatically. If they can't be texted, you get a "J2 Rebook cancelled visit" task.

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

### Escalation form (coming soon)

When a situation goes beyond your normal workflow, escalate to Rob B or Matt B. Always include a clear explanation of what happened.

**Escalation Description** — explain what happened, what the patient said, what you offered, and where it stands now. Write it so someone reading it for the first time has the full picture without needing to ask follow-up questions.

**Escalation Type** — pick the one that matches:

- **Angry/upset about experience** — the patient is unhappy with their visit, billing, wait time, or a staff interaction. They're not threatening, but they need someone with authority to resolve it.
- **Threatening to harm an employee** — any threat of violence, verbal or physical, in person or over the phone. Stop the conversation immediately and escalate. Do not engage further.
- **Threatening a 1-star review** — the patient says they'll leave a negative review unless something is resolved. This is a service recovery opportunity — the right response can turn it around.
- **Requesting a refund** — the patient wants money back or is disputing a charge. Include the amount, what it's for, the date of the charge, and their reason.
- **Medical complaint** — the patient reports a side effect, adverse reaction, or concern about their treatment. Do not give medical advice. Escalate to the provider.
- **Repeated no-contact** — the patient has been unreachable after multiple call attempts and has an active issue (open complaint, pending refund, unresolved visit). Include how many attempts, which channels you tried, and what the open issue is.

**Last Known Stage** — where in the pipeline the person was when the problem happened:

- **Consultation Booked / Intake Received** — they haven't visited yet
- **Showed** — they came in for their visit
- **Sold** — they already paid
- **Renewal** — existing member
- **A&D** — showed but didn't buy
- **MAR** — waiting on doctor review
- **Disqualified** — told they're not a fit
- **Lost** — already closed out

## Best practices for the Contact Center

Your job is to be the first point of contact. You call, text, email, and get the lead ready for their visit. The PCC closes the deal — but they can only do that if you've done your part first.

### Work your stages

Your focus is **New Lead** and **SDR Outreach Started**. Every card sitting in these stages is a person waiting to hear from you.

![Pipeline stages: New Lead, SDR Outreach Started, Contacted](/images/cc-guide/3stages-newlead-sdroutreach-contacted.png)

- **New Lead** — nobody has reached out yet. This is your highest priority. Call within **5 minutes** during open hours. If you can't call, send a text. Speed matters.
- **SDR Outreach Started** — you called but didn't reach them. Keep following up. Call again, text, email. Don't let them sit here without activity.

### Make the first call count

Call new leads right away. Introduce yourself, find out what they're looking for, and answer their questions. Your goal: get them booked on the right clinic's calendar.

**After every call, pick a call result. No exceptions.** The system uses your call result to decide what happens next. If you skip it, the follow-up breaks.

### Leave good notes

After every call, leave a note on the opportunity card. Write what you talked about, what the lead's concerns are, what they're interested in, and anything the PCC needs to know.

**Good note** — includes what they're interested in, their concerns, clinic preference, and what was booked:

![Good note example](/images/cc-guide/Goodnote.png)

**Bad note** — no context, no details, the PCC has nothing to work with:

![Bad note example](/images/cc-guide/badnote.png)

Your notes are the PCC's preparation. When the PCC opens that card before the visit, your notes are what they read. The better your notes, the more prepared the PCC is, and the better the visit goes.

### How to create good tasks

When you create a task on the opportunity card, give it a clear title, a due date, and a description with enough context that someone else could pick it up.

**Good task** — clear title, specific description, due date set. Example description: *"Lead is interested in TRT. Reach out to find a time that works for them and get them scheduled for a consultation."*

![Good task example](/images/cc-guide/goodtask.png)

**Bad task** — vague description, no context. Example description: *"Follow up"* — if someone else picks this up, they don't know who to call, why, or what the lead is interested in:

![Bad task example](/images/cc-guide/badtask.png)

**Rule:** If someone else is picking up this task for you, the more details the better.

### Message the assigned PCC

Every lead has an owner — the PCC assigned based on the contact's preferred location. Richmond leads go to Richmond PCCs. Newport News leads go to Newport News PCCs. Virginia Beach leads go to Virginia Beach PCCs.

When you book a visit or when something important happens, message the assigned PCC directly:

*"Hey, I just booked Rob for Thursday at 2 PM at Richmond. He's interested in TRT, main concern is cost, asked about financing. Notes are on the card."*

Don't assume the PCC will check the card on their own. A quick message makes sure nothing falls through the cracks.

### Send texts and emails that help

Keep messages short, friendly, and helpful. Answer their question. Confirm their appointment. Remind them about the intake form. **Don't send anything the system already sends** — booking confirmations, reminders, and intake nudges go out automatically.

If a lead texts back, reply within **15 minutes** during open hours. Patients who text are warm leads. A slow reply loses them.

### Know the contact page

The contact page has several tabs that help you track everything about a person. Here's what each one is for:

**Notes tab** — this is where you log additional notes about the contact. Use it for anything that doesn't belong on the opportunity card: general observations, preferences, special requests, or follow-up reminders. Notes here stay with the person across all their opportunities.

![Contact page Notes tab](/images/cc-guide/contactpage-note-tab.png)

**Opportunities tab** — shows all opportunity cards associated with this contact and which pipeline and stage they're in. Use it to quickly check if the contact already has an active card.

![Contact page Opportunities tab](/images/cc-guide/contactpage-oppsTab.png)

**Tasks tab** — just like the opportunity card, you can track and create tasks here. Tasks created on the contact page are associated with the person, not a specific opportunity.

![Contact page Tasks tab](/images/cc-guide/contactpage-task-tab.png)

**Appointments tab** — shows all upcoming and past appointments for this contact. Check here before booking to avoid duplicates.

![Contact page Appointments tab](/images/cc-guide/contactpage-Appointment-View.png)

**Conversations tab** — shows all inbound and outbound communication: phone calls, emails, SMS, plus opportunity stage changes. This is your full history with the contact.

![Contact page Conversations](/images/cc-guide/AdvancedFilters.png)

**Activity tab** — the full history of everything that's happened to this contact behind the scenes. It's a read-only log — you can't change anything from here.

![Contact page Activity tab](/images/cc-guide/contactpage-activity-tab.png)

Each entry shows:
- **What changed:** tags added or removed, opportunity stage moves, status or value changes, appointments, and so on
- **Who or what did it:** a staff member, or an automation (the blue link, like "05. Clinic Appt Outcome")
- **When it happened:** the date and time on the right

You can narrow it down with the filters at the top:
- **Duration:** pick a date range
- **Activity:** show only certain types of changes
- **Users:** show only changes made by a certain person

Click the arrow on any entry to see more detail. Click **Refresh** to load the newest changes.

**Tip:** Use this tab when you need to know why something changed — like why an opportunity moved to Lost or who cancelled an appointment.

The conversation icon dropdown (top right of the contact's conversation area) filters what shows in their timeline. It doesn't delete or change anything — it only controls what you see:
- **All:** shows everything, both messages and activity
- **Conversations:** shows only texts, emails, and calls with the patient
- **Activities:** shows only system updates, like appointments booked or cancelled and opportunity changes

You can also narrow it down to one type, like Email, Internal Comment, Appointments, Opportunities, or Payments.

**Tip:** If the timeline looks empty or something seems missing, check this dropdown and set it back to "All".

Use the **filter dropdown** to narrow by type — conversations, activities, calls, emails, appointments, opportunities, and more:

![Conversation filter dropdown](/images/cc-guide/conversation-icon-dropdown.png)

Use the **search bar** to find specific messages or events in the conversation history:

![Conversation search](/images/cc-guide/conversationsearch-contactpage.png)

Use the **phone icon** to call the contact directly from the contact page.

**DND (Do Not Disturb)** — check this tab to see which channels the contact has opted out of. It's very important we obey these preferences. If a channel is checked, do not contact them on that channel.

![DND channels on contact page](/images/cc-guide/DND-channels-contactpage.png)

### Opportunity views: Kanban vs Table

You can view opportunity cards in two ways:

**Kanban view** — the default board view with columns for each stage. Drag cards between stages.

![Kanban view](/images/cc-guide/kanbanview-opporutntiy.png)

**Table view** — a spreadsheet-style list with columns for name, contact, stage, value, status, owner, tags, and dates. Good for filtering and sorting large lists.

![Table view](/images/cc-guide/tableview.png)

Switch between them using the view toggle icons in the top right of the Opportunities page.


## Reference: Contact Center KPIs (individual performance)

1. **Speed to lead:** how fast a new lead gets its first call or text after coming in.
2. **Calls logged:** how many calls were logged in GHL with a result.
3. **Overdue tasks:** how many assigned tasks are past due. Lower is better.
4. **Intake completed:** how many patients finished their intake before the visit.
5. **Outcome logged:** how many calls or tasks have an outcome recorded.
6. **Calls made:** total outbound calls.
7. **Connect rate:** the percent of calls where you actually reached the person.
8. **Text response time:** how fast you reply when a patient texts in.

### Renewal appointments: use the right calendar

**All renewal appointments must be booked on the MWC Renewal calendar — not the regular clinic calendars.**

| Calendar | Use For |
| --- | --- |
| Book in Richmond | **New patients only** |
| Book in Newport News | **New patients only** |
| Book in Virginia Beach | **New patients only** |
| **MWC Renewal** | **All renewals — existing members rebooking** |

If you book a renewal on a regular clinic calendar, the system treats it as a new patient. The wrong texts go out, the wrong workflows fire, and the opportunity card won't track it correctly.

**How to tell if it's a renewal:** If you're not sure whether a patient is a new lead or a renewal, ask Rob, Matt, or the lead owner before booking. They can confirm which type of appointment it is — New or Renewal.

**The Renewals system is live now.** If someone books a renewal on the default location calendars (Book in Richmond, Newport News, or Virginia Beach), the system will send a notification to the contact owner and followers and create a task to invalidate that appointment and rebook it on the MWC Renewal calendar.

## Do's and don'ts

| Do | Don't |
| --- | --- |
| Book renewals on the **MWC Renewal** calendar | Don't book renewals on the regular clinic calendars (Book in Richmond/Newport News/Virginia Beach) |
| Let the system move cards | Don't drag cards between stages (except to record the visit outcome) |
| Fill PVO — Start Here after every visit | Don't edit system fields or tags |
| Mark outcomes in Mission Control when the task says | Don't cancel and rebook to move a visit — edit the appointment instead |
| Fix wrong appointments: Invalid → Delete → Create new | Don't cancel an appointment unless the patient explicitly asks to cancel |
| Complete tasks when done | Don't send booking, reminder or reschedule texts by hand — they're automatic |
| | Don't text anyone who opted out (STOP) |
| | Don't change calendar settings or notifications |
| | Don't leave tasks open |

Questions? **Ask your manager or Rob.**
