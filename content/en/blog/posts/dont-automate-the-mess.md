---
title: "Don't automate the mess"
description: "Automate an unclear process with AI and you get a faster mess. A six-step approach, from the real process to the baseline, and three examples: discount approval, 8D complaints, order entry."
date: 2026-12-10
draft: false
translationKey: start-with-the-work
teaser:
  tiles:
    - {k: "01 · Needed?", b: "Delete", s: "Rework goes, no replacement", variant: del}
    - {k: "02 · Fixed logic?", b: "Rule", s: "No judgment, built classically"}
    - {k: "03 · Prepare?", b: "Agent", s: "Prepares, then stops", variant: agent}
    - {k: "04 · What's left", b: "Human", s: "Approves, negotiates, signs"}
tags:
  - agentic-workflows
  - best-practices
---
An automotive supplier receives a complaint from a carmaker. Five plants handle such cases under the same standard. Reconstruct from the systems what actually happens there and you find five paths. One plant needs nine steps, another sixteen. In between sit follow-up emails, a spreadsheet and a second review at the lead plant.

The brief is to speed this process up with AI agents. What would you build? Automate the five paths as they are and you get five automations. Each of them only makes the mess faster.

AI rarely fails because of the technology. It fails because of processes nobody fully knows. In this post I show in six steps and three examples how to get to know those processes, and what comes after.

## Finding the real process

Before anything is built, you need the process as it actually runs. There are two sources for that, and you need both.

The first source is people. Ten to twenty conversations are usually enough, but on site and at the desk. In a meeting room people describe the process as it is meant to be. At the desk someone shows you the spreadsheet they have kept for years. You see the workaround and the unwritten threshold above which a colleague would rather double-check. You learn who really decides and what is just a formality. The conversations give you the *why*.

The second source is the systems. Here I use process mining agents, in two places. The first is the core systems: SAP, Salesforce, Dynamics or ServiceNow. Every case lives there with every timestamp and every handover. From that you get lead time, volume per step, error rate and the share of exceptions. The second place is everything else: SharePoint, Teams, Outlook, Confluence, Excel and Slack. That is where the approval emails live, the exceptions settled in chat and the work instructions. Mining gives you the *what*, at full volume. It has no memory.

Only both together give you the real process. Every step then has a volume, a waiting time and a responsible role. The mining works at the level of the process, not of individual people. The point is where the work gets stuck, not who is slow.

## Measuring where the time goes

The data shows one figure that surprises almost everyone. You compare a case's lead time with the time someone actually works on it. The actual work often takes minutes. The rest is waiting for an answer, an approval or a part.

The waiting is the process. An agent that makes the minutes even shorter changes little about the days before them.

## One person who owns the process

The third step has nothing to do with AI. Often it is the most important one. A process needs one person who owns it across all departments. Without that person each department negotiates its own part, and in the end each path gets automated on its own again.

The works council and data protection belong in the same step. Involve them early and you explain the mining before rumors start. Involve them late and you explain it afterwards.

## Sorting every step

Once the real process is on the table, you go through it step by step. Every step lands in exactly one of four categories. The order is the method.

<figure>
  <img src="/img/blog/four-buckets-en.svg" alt="Three questions sort every step into one of four categories: delete, rule, agent or human" width="760" height="500" loading="lazy">
  <figcaption>The four categories in their order. Delete first, then rules, then agents. Whatever is left, a person decides.</figcaption>
</figure>

**Delete.** Many steps only compensate for another, unreliable step. Rework is one of them, double checks are another. Steps like that go without replacement. They get deleted, not automated.

**Rule.** Whatever follows fixed logic and needs no judgment is built the classic way. An availability check doesn't need a language model.

**Agent.** Whatever is left and can be prepared goes to an agent. It reads, searches, calculates and compiles. Then it stops.

**Human.** Approving, negotiating and signing stay with people. This is where responsibility is taken, and responsibility can't be delegated.

Start with the model and you go looking for tasks for the model. Start by deleting and you often find that a good part of the work needs no intelligence at all. It just needs fewer steps.

::: callout Note
The three examples are scenarios of the kind I know from projects. Companies, names and figures are example values. In a real project the figures are measured as a baseline before anything is built.
:::

## Example 1: Discount approval in B2B sales

An industrial company sells directly to other businesses. When sales wants to grant a special discount, the request runs through pricing, controlling, legal and credit management. The event log shows twenty steps from request to signature. What stands out are the loops. A proposal goes back and forth between sales and the pricing team several times.

| Category | Steps |
|---|---|
| Delete (8) | Sales support query, rebuild the proposal, back to sales, resubmit twice, second pricing round, second approval, second dispatch |
| Rule (4) | Submit, route to the pricing team, send, generate the new proposal |
| Agent (5) | Create the proposal, check terms, controlling, legal, credit check |
| Human (3) | Approve, negotiate, sign |

Eight of twenty steps go away. The agents prepare every check. A person approves, negotiates and signs.

A single request shows what that looks like day to day. A salesperson wants to give 22 percent off a three-year deal. The policy allows 15 percent. The agent compiles the pricing policy, the price floor and nine comparable cases. It sees that comparable customers got 18 percent on average. It also sees that this customer almost always pays on time.

Then it doesn't wait for someone to open the CRM. It posts in the approval channel in Slack, where the head of pricing works anyway. The message holds all the facts, an approval memo and three buttons: approve as requested, approve with conditions, defer. She goes for 18 percent and shorter payment terms. The agent rebuilds the proposal and marks the changes.

The agent stops. A person decides. In the scenario the share of approvals within policy rises from 12 to 68 percent. A proposal sits for 6 days instead of 23.

## Example 2: 8D complaints at an automotive supplier

Back to the supplier from the start. It builds chassis and powertrain components in twelve plants across six countries. Complaints from carmakers run through the 8D process. That is a standard in eight disciplines, with fixed deadlines and a lot of attention from the customer. Deadlines are missed, and reports are put together from Excel and email.

Two things make the project possible. The first is a sponsor with reach. Group quality management introduces the team in every plant personally. The second is a shared system landscape. The first wave covers five plants on SAP S/4HANA. One integration is built once and rolled out to every plant.

In every plant you first hear the same sentence: "It's different here." The data proves them right. Plant 03 does everything in SAP QM and gets by with nine steps. Plant 08 keeps every complaint twice, in a legacy CAQ system and in SAP. It follows up twice and needs sixteen steps. In between there are translations, shared inboxes and second reviews at the lead plant.

Instead of automating five variants, the process is defined once. It has seven steps:

1. Capture and assign the complaint (agent)
2. Prepare the containment action (agent)
3. Approve the containment action (human)
4. Prepare the root cause analysis (agent)
5. Confirm root cause and corrective action (human)
6. Write the 8D report (agent)
7. Approve and send the report (human)

The agents read and write directly in SAP QM: batch, stock, inspection data, actions. They draw on similar past 8D reports and hints from the FMEA. The approval levels stay the same, and so does the responsibility. The audit trail under IATF 16949 is complete.

At the lead plant, seventeen steps with six parties become a process with seven steps. Of six loops, one remains. The example values:

| Metric | Before | After |
|---|---|---|
| Time to containment action | 3.5 days | 18 hours |
| 8D on time | 41 % | 92 % |
| Effort per complaint | 16 hours | 5 hours |

## Example 3: Order entry at a mid-sized company

The third example is smaller and shows that the method scales down as well. A technical wholesaler turns over about 180 million euros and has around 3,000 active business customers. Each one orders differently: by PDF, email, Excel, EDI or web shop. The COO initiated the project.

The process manual describes order entry in six steps. Receive, enter, check, confirm, deliver, invoice. The event log shows fourteen. For 40 percent of orders someone has to follow up with the customer. For 18 percent the customer disputes the order confirmation, which then gets corrected and sent again. The gap between six and fourteen is pure rework and coordination.

| Category | Steps |
|---|---|
| Delete (4) | Follow up, re-enter, correct the order confirmation, resend it |
| Rule (4) | Check availability, order confirmation, delivery, invoice |
| Agent (4) | Read the order, query the customer, pre-enter the order, agree the delivery date |
| Human (2) | Decide on special prices, talk to the customer |

After that, the standard runs through. An agent reads the order in whatever format and captures customer, items and price. Rules check availability in SAP and send the confirmation, the delivery notice and the invoice. In the scenario 62 percent of orders go through without anyone touching them.

The rest are exceptions: an unclear item, a price deviation, a shortage, a dispute over the confirmation. Each exception reaches sales support already prepared, with customer history, terms and alternative dates. Decisions take minutes instead of days.

| Metric | Before | After |
|---|---|---|
| Order to confirmation | 1.5 days | 3 hours |
| Customer queries | 40 % | 12 % |
| Confirmation corrections | 18 % | 4 % |
| Entry time per order | 9 minutes | 2 minutes |

At around 600 orders a day, that is about 70 hours less data entry, every day. Around nine full-time staff move from typing to advising customers.

## Baseline before building

Every figure above has a before. That is no accident, it is the fifth step. Before building, you measure, and the metric goes on the wall. Policy, approvals and audit trail stay the same. Only then can you say later what the agents changed and what they didn't.

The sixth step follows from that. Build once, roll out everywhere, measure again. Twelve months later the second measurement is the only proof that it worked.

## Three skills in one team

Each of the three examples needed three skills at once. The first is knowledge of process and industry. Someone has to understand sales, quality or sales support well enough to know which step is a formality and who really decides.

The second is engineering. The agents don't run next to the core systems but inside them. That means interfaces to SAP, Salesforce, Dynamics or ServiceNow, permissions, and a rollback when something goes wrong.

The third is AI engineering. Someone has to know what a model can be trusted with and back that up with evaluations. The platform underneath should be model-independent, and everything has to be documented traceably in the spirit of the EU AI Act.

Hardly anyone combines all three. That is why, to me, Forward Deployed Engineering is a team sport: three profiles in one team, right inside the client's process.

## Sort it yourself

To finish, five steps from invoice checking. Which category does each belong in? The answer is behind each step.

<div class="accordions-group">
<details class="accordion">
<summary class="accordion__title">An invoice is printed, initialed and scanned back in.</summary>
<div class="accordion__body">

**Delete.** The step exists because paper used to be signed. The approval can be recorded in the system.

</div>
</details>
<details class="accordion">
<summary class="accordion__title">Match the invoice amount against the purchase order and goods receipt.</summary>
<div class="accordion__body">

**Rule.** Matching three documents follows fixed logic and tolerances.

</div>
</details>
<details class="accordion">
<summary class="accordion__title">Work out from a supplier's free-text letter which items a credit note refers to.</summary>
<div class="accordion__body">

**Agent.** Unstructured text, and the result can be checked against the documents.

</div>
</details>
<details class="accordion">
<summary class="accordion__title">Prepare an email to the supplier with all relevant documents attached.</summary>
<div class="accordion__body">

**Agent, then human.** The agent prepares and stops. A person sends the email.

</div>
</details>
<details class="accordion">
<summary class="accordion__title">Accept or reject a deviation above tolerance.</summary>
<div class="accordion__body">

**Human.** Something is decided here, and someone has to own it.

</div>
</details>
</div>

## In short

1. **Find the real process.** Conversations for the why, agents on the core systems and everything else for the what.
2. **Measure lead time against processing time.** The waiting is the process. The actual work takes minutes.
3. **One process, one owner.** Involve the works council and data protection early. Nothing about this step is AI.
4. **Sort every step.** Delete, rule, agent, human, in exactly this order.
5. **Baseline before building.** Write the metric on the wall.
6. **Build once, roll out everywhere, measure again.**

## Further reading

- **[Why the Forward Deployed Engineer role needs to be understood now](/en/blog/why-the-fde-role-matters-now/).** My post on what defines the role.
