---
title: PCC Workflow Guide
subtitle: Roles, Lead Journey, Tasks and Edge Cases (J2)
audience: PCCs, VAs, Managers
category: Sales Operations
lastUpdated: Dec 14, 2026
---

# PCC Workflow Guide

This guide covers how leads move through the pipeline, who owns what, and what every role does at each stage.

## Roles and responsibilities

### PCCs — Location-based ownership

Each clinic has assigned PCCs. When a new lead comes in, the lead is assigned to a PCC **based on the lead's clinic location** — not round-robin.

| Clinic | PCC Lead | What They Do |
| --- | --- | --- |
| **Richmond** | D'Sean | Owns leads for Richmond. One PCC per lead, accountable for the outcome |
| **Newport News** | Ashley | Owns leads for Newport News |
| **Virginia Beach** | Conner | Owns leads for Virginia Beach |

**Key rule:** Lead ownership follows the **clinic location**, not a round-robin rotation. When a lead's clinic is known, the lead goes to a PCC at that clinic.

### VAs — Follow every lead

| VA | Role |
| --- | --- |
| R. Barolin | Follower — added to every lead |
| A. Candilada | Follower — added to every lead |
| A. Mapa | Follower — added to every lead |
| G. Young | Follower — added to every lead |
| C. Pablico | Follower — added to every lead |

VAs do the daily work: calls, texts, booking, and follow-up. They follow the contact and work the tasks shown on the opportunity card.

**Task ownership note:** A GHL task has one owner, so VAs can't be added to the task itself. They follow the contact and see the tasks on the card.

### Escalation

| Person | Role |
| --- | --- |
| Rob B | Override — service recovery and escalations. Can override any task or assignment |
| Matt B | Override — service recovery and escalations. Can override any task or assignment |

## How a lead arrives

| Step | What Happens |
| --- | --- |
| 1. New lead | Form submission, ad click, or phone call |
| 2. Location assignment | Lead is assigned to a PCC **based on the lead's clinic** |
| 3. PCC owns it | One accountable owner per lead |
| 4. 5 VAs follow | Added by workflow automatically |
| 5. All notified | Owner and followers get alerts |
| 6. First call | VA within 5 minutes, logs the result |

## Reference: The pipeline stages

### Capture — reach the lead fast

| Stage | How It Gets Here | What Happens | Moves To |
| --- | --- | --- | --- |
| **New Lead** | A new lead comes in, clinic is known, card is created | Call task and staff alert. First text right away. Follow-ups on days 1, 2, 3, 4, 7, 14, 45, 85 | SDR Outreach, Contacted, Booked, Nurture, Lost, or DQ |
| **SDR Outreach Started** | No answer or bad number on the first call | Follow-ups keep running | Contacted, Booked, Nurture, or Lost |
| **Contacted** | The lead replied or a call connected | Get them booked | Booked, Nurture, or Lost |
| **Qualified** | Marked by daily automation — can't slide back | Nothing. Leave these alone | Booked or Nurture |

### Book — get them in a clinic

| Stage | How It Gets Here | What Happens | Moves To |
| --- | --- | --- | --- |
| **Consultation Booked** | First visit is on the calendar | Reminder texts run. Help with confirmation and intake | Intake Received or Cancelled |
| **Intake Received** | Intake form filled. Visit is auto-confirmed | Nothing — they're ready | Outcome Pending |
| **Outcome Pending** | No result logged 4 hours after visit start. A task is created | **Record the outcome** | Sold, A&D, No Show, or Cancelled |
| **Rebooked** | A missed visit books again | Same reminders apply | Outcome Pending |

### Outcome — clinic records the result

| Stage | What Happened | What Runs Next |
| --- | --- | --- |
| **Sold** | Sale completed | Welcome text and review ask. Follow-ups stop |
| **A&D — Follow Up** | Showed, didn't buy | Recovery texts: that evening, day 2, day 14 |
| **No Show** | Missed the visit | Call task right away, then recovery texts |
| **Cancelled** | Visit was cancelled | Recovery text after a short wait |

**A closed lead that books again** returns to Consultation Booked automatically.

### Recover and renew

| Stage | What Happened | What to Do |
| --- | --- | --- |
| **Rebook Attempted** | After no-show or cancel, VA logged a call attempt | Keep calling and log every attempt |
| **Renewals** | An existing member books a renewal visit | Nothing — normal booking steps apply |
| **Renewal — Missed** | Member cancelled or didn't show | No texts. VA calls the member to rebook |

### Close — nothing further runs

| Stage | What It Means |
| --- | --- |
| **No Book — Nurture** | 85 days with no booking. Nothing further runs |
| **Disqualified** | Not qualified, wrong number, or not a lead. Card marked lost |
| **Lost / Closed** | Not interested, do not call, no response, MUT, or price. Card marked lost |

## How to read a stage

Every stage has three definitions that together show where a lead sits:

1. **How it gets here** — what puts the lead in this stage
2. **What happens** — the tasks, texts, and emails that run
3. **Moves to** — where the lead goes next

## Reference: Task assignments

VAs do the daily tasks. Rob B and Matt B take escalations.

### New leads

| Task | Assigned To |
| --- | --- |
| Call new lead (1st and 2nd) | VA |
| Book this lead | VA |
| Lead not dispositioned | VA |
| Lead came back | VA |

### Bookings

| Task | Assigned To |
| --- | --- |
| Unconfirmed visit | VA |
| Move visit | VA |
| Mark outcome | VA |
| No-show call | VA |
| Rebook cancelled visit | VA |

### Replies and fixes

| Task | Assigned To |
| --- | --- |
| Member replied by text | VA |
| Callback requested | VA |
| Fix phone number | VA |
| Fix clinic | VA |
| Member enquiry | VA |

### Escalation

| Task | Assigned To |
| --- | --- |
| Service recovery | Rob B / Matt B, with VA support |
| Chat or social reply | Rob B / Matt B |
| Re-opt-in | Rob B / Matt B |
| Find clinic | Rob B / Matt B |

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

## Edge cases: Special situations

### No answer or bad number

Card moves to **SDR Outreach Started**. A bad number creates a "Fix phone" task.

### Opted out while booked

A VA calls about the visit directly. Do not text them.

### After-hours lead

The first text goes out at **8 AM** the next business day.

### No text consent

Nurture ends on **day 4** instead of day 85. No-show leads get **3 days** to be called.

### Unhappy patient

The review ask is replaced by a **service recovery task** for Rob B / Matt B.

### Closed lead books anyway

The card moves back to **Consultation Booked** automatically. The lead goes through the normal booking flow from there.

### Fixing a wrong appointment

If an appointment was booked incorrectly (wrong time, wrong clinic, wrong contact):

1. **Mark the appointment as Invalid** first.
2. **Delete** the invalid appointment immediately.
3. **Create a new appointment** with the correct details — it will start with unconfirmed status.

**Never cancel an incorrect appointment.** Cancelling triggers win-back texts to the patient. Invalid + delete avoids that. Only cancel when the patient explicitly asks to cancel.

## Reference: PCC KPIs (pipeline conversion)

1. **Lead to sold rate:** the percent of leads that end up buying.
2. **Book rate:** the percent of leads that book an appointment.
3. **Show rate:** the percent of booked appointments where the patient shows up.
4. **Close rate:** the percent of patients who showed up and bought.
5. **Rebook rate:** the percent of cancels and no-shows that get booked again.
6. **Average sale value:** the average dollar amount per sale. (Currently about $4,500.)
7. **Same-day close rate:** the percent of sales made at the first visit, not on a come-back.
8. **A&D rate and top reasons:** the percent of shows that don't buy, and the most common reasons why.
9. **Payment mix:** the split between paid in full (PIF) and financed (SF, CARE, MAG).

## How to work leads: notes, communication, and the contact page

### Leave good notes

After every visit or call, leave a note on the opportunity card. Write what happened, what the patient decided, their concerns, and anything the contact center needs for follow-up.

**Good note** — includes what happened at the visit, the outcome, and next steps:

![Good note example](/images/cc-guide/Goodnote.png)

**Bad note** — no context, no details. The contact center has nothing to work with for follow-up:

![Bad note example](/images/cc-guide/badnote.png)

Your notes are the contact center's guide for follow-up. When a VA opens that card to make a callback or rebook, your notes are what they read. The better your notes, the better the follow-up goes.

You can add notes in two places:

- **Opportunity card → Notes tab:** Use this for notes specific to the visit or the sales journey — what happened during the consult, what was discussed, the outcome, pricing details.
- **Contact page → Notes tab:** Use this for general information about the person that carries across all opportunities — preferred contact time, language preference, family member who referred them, medical concerns mentioned.

![Contact page Notes tab](/images/cc-guide/contactpage-note-tab.png)

The opportunity card is a shortcut — it's where most daily notes go. But the contact page is the long-term record. Good notes in both places set you up for success in lead management and help your peers when they pick up where you left off.

### How to create good tasks

When you create a task on the opportunity card, give it a clear title, a due date, and a description with enough context that someone else could pick it up.

**Good task** — clear title, specific description, due date set. Example description: *"Lead is interested in TRT. Reach out to find a time that works for them and get them scheduled for a consultation."*

![Good task example](/images/cc-guide/goodtask.png)

**Bad task** — vague description, no context. Example description: *"Follow up"* — if someone else picks this up, they don't know who to call, why, or what the lead is interested in:

![Bad task example](/images/cc-guide/badtask.png)

**Rule:** If someone else is picking up this task for you, the more details the better.

Task examples for PCCs:

- **For yourself:** "Call Rob back Thursday at 10 AM — he's checking with his wife about the schedule."
- **For the contact center:** "D'Sean — Rob called back, wants to reschedule from Friday to Monday. Notes on the card."
- **For another PCC:** "Ashley — Rob's renewal is due, he prefers Newport News. Last visit notes on the card."

Always include: **who** needs to do it, **what** they need to do, **why** (the context), and **when** it's due. A task with no due date gets forgotten. A task with no context gets ignored.

### Communicate with your peers

PCCs and contact center members share leads. When something changes — a visit outcome is recorded, a patient has a concern, a card moves stages — tell the people who need to know.

- **When an outcome is recorded:** Make sure the contact center knows so follow-up tasks get completed.
- **When a patient has a concern:** Note it on the card AND message the contact center so they can adjust their follow-up.
- **When a lead is shared between centers:** Make sure the receiving team has the full picture — not just a name, but what stage the lead is in, what's been tried, and what needs to happen next.
- **When something looks wrong:** If a card is in the wrong stage, an outcome is missing, or a task was missed — flag it. Don't wait.

The goal: **no one should ever open a card and wonder what's going on.** Your notes, tasks, and messages are what make that possible.

### Know the contact page

The contact page has several tabs that help you track everything about a person:

**Opportunities tab** — shows all opportunity cards associated with this contact and which pipeline and stage they're in. Use it to quickly check if the contact already has an active card.

![Contact page Opportunities tab](/images/cc-guide/contactpage-oppsTab.png)

**Tasks tab** — just like the opportunity card, you can track and create tasks here. Tasks created on the contact page are associated with the person, not a specific opportunity.

![Contact page Tasks tab](/images/cc-guide/contactpage-task-tab.png)

**Appointments tab** — shows all upcoming and past appointments for this contact. Check here before the visit to review their history.

![Contact page Appointments tab](/images/cc-guide/contactpage-Appointment-View.png)

**Conversations tab** — shows all inbound and outbound communication: phone calls, emails, SMS, plus opportunity stage changes. This is your full history with the contact.

![Contact page Conversations](/images/cc-guide/conversationsearch-contactpage.png)

**Activity tab** — the full history of everything that's happened to this contact behind the scenes. It's a read-only log. Use it when you need to know why something changed — like why an opportunity moved to Lost or who cancelled an appointment.

![Contact page Activity tab](/images/cc-guide/contactpage-activity-tab.png)

Use the **filter dropdown** to narrow by type — conversations, activities, calls, emails, appointments, opportunities, and more:

![Conversation filter dropdown](/images/cc-guide/conversation-icon-dropdown.png)

Use the **search bar** to find specific messages or events in the conversation history.

**DND (Do Not Disturb)** — check this tab to see which channels the contact has opted out of. It's very important we obey these preferences. If a channel is checked, do not contact them on that channel.

![DND channels on contact page](/images/cc-guide/DND-channels-contactpage.png)

### Opportunity views: Kanban vs Table

You can view opportunity cards in two ways:

**Kanban view** — the default board view with columns for each stage. Drag cards between stages.

![Kanban view](/images/cc-guide/kanbanview-opporutntiy.png)

**Table view** — a spreadsheet-style list with columns for name, contact, stage, value, status, owner, tags, and dates. Good for filtering and sorting large lists.

![Table view](/images/cc-guide/tableview.png)

Switch between them using the view toggle icons in the top right of the Opportunities page.

### Advanced filters

The **Advanced filters** panel lets you filter opportunity cards by any field — owner, status, pipeline, stage, source, tags, value, dates, and more. Click **Advanced filters** at the top of the Opportunities page to open it.

![Advanced filters panel](/images/cc-guide/AdvancedFilters.png)

Use advanced filters to:

- **Find your leads:** filter by Owner to see only your assigned opportunities
- **Check a stage:** filter by Stage to see everyone in "Outcome Pending" or "No Show"
- **Track follow-ups:** filter by Last stage change date to find cards that haven't moved recently
- **Find lost opportunities:** filter by Status = Lost and Lost reason to review why leads dropped off
- **Search by tags:** filter by Primary contact's tags to find contacts with specific markers

**Tip:** You can combine multiple filters. For example, filter by Owner = you + Stage = SDR Outreach Started to see only your leads that need follow-up. Click the X to remove a filter, or clear all to reset.

### Cancelling and rebooking appointments

**Cancelling:** Only cancel if the patient explicitly told you to — by phone, email, or text. If they just want to cancel and not rebook, change the appointment status to **Cancelled**.

**Rebooking:** If the patient wants a different time, **don't cancel** the original. Keep the original appointment status as **Confirmed** and create a **new** appointment with status **New**. The patient gets a fresh confirmation text and can reply YES.

**The key difference:** cancelling = patient doesn't want any appointment. Rebooking = patient wants a different time, so the old one stays Confirmed and a new one starts the confirmation flow.

### Down Payment field is now optional

**If there is no down payment, leave the field blank** — do not type $0. Typing $0 was blocking opportunity cards from moving to the correct stage. Leave it empty and the card will move correctly.

### How to create a walk-in appointment

A walk-in is someone who shows up at the clinic without a booking. They may not exist in GHL yet. Here's how to handle it step by step.

**Step 1: Check if the contact already exists**

Go to **Contacts** in the left sidebar menu. Search by name, phone number, or email. If they're already in the system, skip to Step 3. **Do not create a duplicate.**

**Step 2: Create the contact**

If they don't exist, hover over the **person icon** next to Contacts in the left sidebar and click to create a new contact. Fill in:

- **First name** and **Last name**
- **Phone number**
- **Email** (if available)
- **Timezone:** Eastern (EST)
- **Preferred location:** the clinic they're at (Richmond, Newport News, or Virginia Beach)
- **Contact type:** Lead
- **Channel:** Walk-in

Always choose **Walk-in** as the channel type — this is how the system knows this person came in without booking online.

**Step 3: Create the appointment**

Once the contact is created (or found), go to their contact page:

1. In the **right sidebar**, click the **Calendar** icon.
2. Click **Add** to create a new appointment.
3. Choose the **clinic calendar** that matches their location (Book in Richmond, Newport News, or Virginia Beach). If they're a renewal, use **MWC Renewal** instead.
4. Keep the appointment title as it is — don't change it.
5. If the walk-in arrived at an odd time (like 8:32 instead of 8:30), choose **Custom appointment** to set the exact time.
6. Set the appointment status to **Confirmed** — walk-ins are already at the clinic, so they are confirmed immediately. **Do not set to New.**
7. Add a **note** to the appointment (e.g., "Walk-in, arrived at 8:30 AM, interested in TRT").
8. Review everything — name, clinic, time, status — before clicking **Create**.

**Important:** Walk-ins are the **only** exception to the "always set to New" rule. Every other manually created appointment stays New and goes through the confirmation flow. Walk-ins skip it because the patient is already there.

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
| Book renewals on the **MWC Renewal** calendar | Don't book renewals on the regular clinic calendars |
| Assign leads based on **clinic location** | Don't use round-robin — ownership follows the clinic |
| Let the system move cards between stages | Don't drag cards unless recording a visit outcome |
| Fix wrong appointments: Invalid → Delete → Create new | Don't cancel an appointment unless the patient explicitly asks to cancel |
| Work tasks and mark them complete | Don't leave tasks open |
| Log every call result after every call | Don't skip the disposition — the system needs it |
| Call within 5 minutes on new leads | Don't wait — speed to lead matters |
| Escalate to Rob B / Matt B when needed | Don't try to handle complaints alone |

Questions? **Ask your manager or Rob.**
