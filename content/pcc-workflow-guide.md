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

| Role | People | What They Do |
| --- | --- | --- |
| **PCC — Richmond** | PCCs assigned to Richmond | Own leads for Richmond. One PCC per lead, accountable for the outcome |
| **PCC — Newport News** | PCCs assigned to Newport News | Own leads for Newport News |
| **PCC — Virginia Beach** | PCCs assigned to Virginia Beach | Own leads for Virginia Beach |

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

## Best practices: Notes, tasks, and communication

**Leave good notes — on both the opportunity card and the contact page**

Every time you interact with a lead, leave a note. You can add notes in two places:

- **Opportunity card → Notes tab:** Use this for notes specific to the visit or the sales journey — what happened during a call, what the lead is interested in, their concerns, pricing questions, what was discussed.
- **Contact page → Notes tab:** Use this for general information about the person that carries across all opportunities — preferred contact time, language preference, family member who referred them, previous experience at another clinic.

The opportunity card is a shortcut — it's where most daily notes go. But the contact page is the long-term record. Good notes in both places set you up for success in lead management and help your peers when they pick up where you left off.

**Create tasks for yourself and others**

Tasks keep you aware of what you need to do next. After every call, ask yourself: *"What's the next step?"* Then create a task for it.

- **For yourself:** "Call Rob back Thursday at 10 AM — he's checking with his wife about the schedule."
- **For a peer:** "Ashley — Rob prefers Newport News but his insurance question needs a manager. Due today."
- **For the contact center:** "D'Sean — Rob called back, wants to reschedule from Friday to Monday. Notes on the card."

Always include: **who** needs to do it, **what** they need to do, **why** (the context), and **when** it's due. A task with no due date gets forgotten. A task with no context gets ignored.

**Communicate with your peers**

PCCs and contact center members share leads. When something changes — a lead books, cancels, reschedules, has a concern, or moves to a new stage — tell the people who need to know.

- **When an outcome is recorded:** Make sure the contact center knows so follow-up tasks get completed.
- **When a lead has a concern:** Note it on the card AND message the contact center so they can adjust their follow-up.
- **When a lead is shared between centers:** Make sure the receiving team has the full picture — not just a name, but what stage the lead is in, what's been tried, and what needs to happen next.
- **When something looks wrong:** If a card is in the wrong stage, an outcome is missing, or a task was missed — flag it. Don't wait.

The goal: **no one should ever open a card and wonder what's going on.** Your notes, tasks, and messages are what make that possible.

## Do's and don'ts

| Do | Don't |
| --- | --- |
| Assign leads based on **clinic location** | Don't use round-robin — ownership follows the clinic |
| Let the system move cards between stages | Don't drag cards unless recording a visit outcome |
| Fix wrong appointments: Invalid → Delete → Create new | Don't cancel an appointment unless the patient explicitly asks to cancel |
| Work tasks and mark them complete | Don't leave tasks open |
| Log every call result after every call | Don't skip the disposition — the system needs it |
| Call within 5 minutes on new leads | Don't wait — speed to lead matters |
| Escalate to Rob B / Matt B when needed | Don't try to handle complaints alone |

Questions? **Ask your manager or Rob.**
