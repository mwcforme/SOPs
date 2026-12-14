---
title: Opportunity Card Guide
subtitle: How to Use the Opportunity Card (J2)
audience: Contact center staff, PCCs
category: Pipeline
lastUpdated: Dec 14, 2026
---

# How to Use the Opportunity Card (J2) 

Men's Wellness Centers · Contact center & PCC reference · Live setup as of Dec 14, 2026 

Every patient has one opportunity card in the MWC Master Pipeline 12/2026. It shows where the patient is in their journey. The system creates it, moves it and fills most of it. You read it, and after a visit you record the outcome on it. Keep this guide handy. 

## The card at a glance 

Who creates it: the system, as soon as a new lead's clinic is known (or when a patient books, calls or replies and has no card yet). The card is named after the patient. 

One card per patient: the system always finds the patient's latest card in this pipeline and updates it. Never make a second card. 

Owner: the patient's owner is on the contact (set automatically). Tasks go to that owner. The card's own "Opportunity Owner" box is normally empty – that's fine. 

Filled automatically (don't edit): Stage, Status (open / won / lost), Visit Location (Richmond, Newport News or Virginia Beach, from the patient's preferred clinic) and Sale Type (new or renewal). 

Filled by you: only the PVO fields, after a visit (Section 4). 

## Reference: Pipeline stages 

Usual path of a new patient: 

New Lead 

SDR Outreach Started / Contacted 

Consultation Booked 

Intake Received 

Outcome Pending 

Sold / A&D — Follow Up 

No Show / Cancelled → Rebooked 

 

Stage (exact name) 

What it means / how the card gets there 

What you do 

New Lead 

A new lead came in and their clinic is known. The system creates the card here. 

Work the "J2 Call new lead" task. 

SDR Outreach Started 

You called a new lead and picked No Answer, Hung Up or Bad Number – Valid Lead. 

Keep following up from your tasks. 

Contacted 

The lead was reached (for example Callback Needed, Price Objection or Appointment Set) or replied. 

Get them booked. 

Qualified 

Not moved there by the daily automation. Leave cards here alone. 

Nothing. 

Consultation Booked 

A visit is on the calendar (booked, or confirmed before the intake form is in). 

Help them confirm and finish intake if a task asks. 

Intake Received 

Visit is confirmed and the intake form is in. 

Nothing – they're ready. 

Outcome Pending 

10 minutes after the visit start, if no outcome has come in yet. 

Record the outcome (Section 4). 

Sold 

Visit outcome was a sale (new patient). Card is marked won. 

Nothing more. Post-visit texts are automatic. 

Renewal Appt - Sold 

An existing member renewed. Card is marked won. 

Nothing more. 

A&D — Follow Up 

Patient showed but didn't buy (A&D), new or renewal. 

Follow up as your tasks say. 

No Show 

Patient missed the visit. 

Work the "J2 No-show call" task. Win-back texts are automatic. 

Cancelled 

The visit was cancelled. 

Rebook if they want. Win-back texts are automatic. 

Renewal – Missed 

An existing member cancelled or didn't show. 

Work the "J2 Check visit (member)" task. 

Renewals 

An existing member booked a new visit. 

Nothing – normal booking steps apply. 

Rebook Attempted 

After a no-show or cancel, you logged a call result. 

Keep trying to rebook. 

Rebooked 

The patient booked again after a no-show or cancel. 

Nothing – normal booking steps apply. 

No Book — Nurture 

The lead didn't book after the follow-up series. 

Nothing unless a task appears. 

Disqualified 

Outcome "Not a fit", or call result Not Qualified / Incorrect Number. Card is marked lost. 

Nothing. 

Lost / Closed 

Call result Not Interested or Do Not Call, or win-back ended with no rebook. Card is marked lost. 

Nothing. Don't text Do Not Call patients. 

 

Good to know: the card moves to Sold, A&D — Follow Up, No Show or Disqualified when the visit outcome is marked in Mission Control. A cancelled appointment moves it to Cancelled. If the patient books again, the card moves back to a booked stage on its own. 

## Reference: Card sections and fields 

Section 

What's in it 

You… 

PVO – Start Here 

PVO – Outcome: Sold, A&D, Disqualified or No-show. 

Fill after the visit. 

PCC Visit Outcome 

Type (New/Renewal), Same Day / Come-Back, Product 1–3, Term 1–3, Price 1–3, Pay Type (PIF, SF, CARE, MAG, Other), Discount Type and Discount, Amount Collected, Down Payment and Down Payment Method, A&D Reason and A&D Other, Disqualified Reason (MUT, Not a fit), Provider, Reported Source, Credited PCC, Consult Notes. 

Fill what applies to the visit. 

Opportunity Details 

Name, Pipeline, Stage, Status, Owner, Source and other standard boxes. 

Leave alone. 

03 Attribution & System 

Visit Location (filled automatically) and tracking codes. 

Leave alone. 

01 Sales Disposition 

Sale Type (new/renewal, filled automatically). 

Leave alone. 

04 · System (do not edit) and all other sections 

System and older fields. 

Leave alone. 

 

## How to record a post-visit outcome 

Open the patient's card in MWC Master Pipeline 12/2026. 

Go to "PVO – Start Here" and pick PVO – Outcome: Sold, A&D, Disqualified or No-show. 

Fill in any fields that appear and are marked required. Then add what you know in "PCC Visit Outcome" (see the tip below). 

Click Save. 

Mark the outcome in Mission Control too, as the "J2 Mark outcome" task says. That is what moves the card and starts the right follow-up texts. 

Check the card's stage. If it isn't in the matching stage yet (Sold, A&D — Follow Up, No Show or Disqualified), drag it there. 

Mark the "J2 Mark outcome" task complete if you have one. 

Tip – which fields go with which outcome: Sold – products, terms, prices, pay type, discount, amount collected, down payment. A&D – A&D Reason (and A&D Other). Disqualified – Disqualified Reason (MUT or Not a fit). Any outcome – Provider, Credited PCC, Consult Notes. 

Fixing a mistake: 

Change PVO – Outcome to the right answer, fix the fields and save. 

If the card is in the wrong stage, drag it to the right one. 

If the wrong outcome was marked in Mission Control, correct it there too, or tell your manager. 

## Reference: Tasks and notes 

Task or note 

Why 

What to do 

J2 Mark outcome 

Visit time passed with no outcome 

Do Section 4, including Mission Control. 

J2 Check visit (member) 

An existing member cancelled or didn't show (no texts were sent) 

Call to rebook if needed. 

J2 Check visit (other clinic) 

The cancelled / missed visit was at a different clinic than their preferred one 

Check the visit and their preferred clinic. 

J2 Fix clinic (outcome without clinic) 

An outcome came in but the patient has no clinic set 

Check their details and set the right clinic so follow-up can go out. 

Notes starting with "J2:" 

The system explains what it did (e.g. member kept as member, no texts sent) 

Read only. No action. 

 

## Do's and don'ts 

Do 

Don't 

Let the system create and move cards. 

Don't create cards by hand – it makes duplicates. 

Fill PVO – Start Here after every visit. 

Don't delete cards, even old or lost ones. 

Mark outcomes in Mission Control as the task says. 

Don't edit Stage, Status, Visit Location, Sale Type or anything in System sections. 

Drag a card only to put it in its matching outcome stage. 

Don't drag cards for any other reason. 

Fix a wrong outcome by changing PVO – Outcome. 

Don't make a new card to "start over". 

 

Questions? Ask your manager or Rob. 