---
title: "Don't automate the mess"
description: "Automate an unclear process with AI and you get a faster mess. A six-step approach, told through one 8D complaint at an automotive supplier."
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
An automotive supplier builds chassis and powertrain components in twelve plants. One morning a complaint arrives from a carmaker. Cases like this go through the 8D process, a standard with eight disciplines and fixed deadlines. The customer watches closely how fast a containment action is in place and when the report arrives.

The deadlines get missed anyway. The reports are assembled from spreadsheets and email. Group quality management wants to change that and comes with a clear brief: speed up the process with AI agents.

What would you build? That question stays with me through the whole project. The answer only comes at the end.

::: callout Note
The case is a scenario of the kind I know from projects. Company and figures are example values.
:::

## "It's different here"

The first wave covers five plants. All of them run SAP S/4HANA, all follow the same 8D standard. On paper it is one process.

In every plant the first thing we hear is the same sentence: "It's different here." I have learned to take that sentence seriously. So we go there. We talk to people, not in the meeting room but at their desks. A quality engineer shows the spreadsheet she has kept for years. A colleague explains why, for certain customers, he prefers to check again with the lead plant. The conversations give us the *why*.

In parallel we have agents read the traces in the systems. SAP QM holds every case with every timestamp. The old CAQ system, shared mailboxes and SharePoint hold the rest: approval emails, translations, exceptions settled in chat. This process mining gives us the *what*, for every case, not just the ones someone remembers. It looks at the process, not at individuals. The point is where the work gets stuck, not who is slow.

Only both together give the real process. And the plants are right. Plant 03 does everything in SAP QM and gets by with nine steps. Plant 08 records every complaint twice, in the CAQ system and in SAP, follows up twice and needs sixteen steps. The lead plant comes to seventeen steps with six people involved.

Five plants, five paths. Had we taken the brief literally, we would have built five automations. Each of them would only have made the mess faster.

## Where the time goes

The data shows something else. We compare the lead time of a complaint with the time someone actually works on it. It takes three and a half days to get to a containment action. The actual work in that time is a few hours.

The rest is waiting. For the second review at the lead plant, for a translation, for a reply from a shared mailbox. The waiting is the process. An agent that makes the working hours even shorter barely touches the days around them.

## Who owns the process

The next step has nothing to do with AI, and it may be the most important one. The process needs one person who owns it across all plants. Here that is group quality management. They introduce the team in every plant themselves. Without that backing, every plant would have defended its own variant.

The works council and data protection belong in the same step. We bring them in before the mining starts. That way we explain it before rumours start, not after.

## Sorting every step

Now the real process is on the table, all seventeen steps of the lead plant. We go through it step by step. Every step lands in exactly one of four categories, and the order is the method.

<figure>
  <img src="/img/blog/four-buckets-en.svg" alt="Three questions sort every step into one of four categories: delete, rule, agent or human" width="760" height="500" loading="lazy">
  <figcaption>The four categories in their order. Delete first, then rules, then agents. Whatever is left, a person decides.</figcaption>
</figure>

First we ask whether the step is needed at all. The duplicate entry in the CAQ system is not. Neither is the follow-up, which only makes up for nobody knowing where a case stands. The second review at the lead plant exists because nobody trusts the plants' reports. These steps get deleted, not automated.

Then we ask what follows fixed logic. Tracking deadlines, blocking a batch, checking stock: none of that needs a language model. It gets built the classic way.

Whatever is left and can be prepared goes to an agent. It records the complaint and assigns it. It finds similar past 8D reports and hints from the FMEA and prepares the root cause analysis. It writes the draft report. Then it stops.

The rest stays with people. Approving the containment action, confirming the root cause, sending the report to the customer. This is where responsibility is taken, and responsibility can't be delegated.

Seventeen steps become seven, and they apply to all five plants:

1. Record and assign the complaint (agent)
2. Prepare the containment action (agent)
3. Approve the containment action (human)
4. Prepare the root cause analysis (agent)
5. Confirm root cause and corrective action (human)
6. Draft the 8D report (agent)
7. Approve and send the report (human)

The agents read and write directly in SAP QM. The approval levels stay the same, and so does the responsibility. The audit trail under IATF 16949 is complete.

## Measure before, measure after

Before we build, we measure. Three figures go up on the wall: time to containment, the share of 8D reports on time, and effort per complaint. In the scenario they read three and a half days, 41 percent and 16 hours.

Then the process is built once and rolled out to all five plants. Because they all run the same system release, the integration is built only once. Afterwards we measure again. In the scenario containment is in place after 18 hours, 92 percent of reports arrive on time, and effort drops to five hours.

The second measurement is the only proof that it worked. Without the first there would be nothing to compare it with.

## What the answer was

So what did we build? Less than the brief suggested. Most of the effect comes from the deleted steps and the one shared process. The agents make the rest faster, but on their own they would not have cleared up the mess.

That took three skills at once. Someone had to understand quality well enough to know which check is a formality and who really decides. Someone had to build the agents into SAP, with permissions and a rollback. And someone had to show what the model can be trusted with and document it traceably. Hardly anyone combines all three. That is why, to me, Forward Deployed Engineering is teamwork, right inside the customer's process.

I see the same pattern everywhere, in discount approvals in sales just as in order entry at a wholesaler. The process on paper is short, the real one is long, and the difference is rework.

## In short

1. **Find the real process.** Conversations for the why, process mining for the what.
2. **Compare lead time with touch time.** The waiting is the process.
3. **One process, one owner.** Bring in the works council and data protection early.
4. **Sort every step.** Delete, rule, agent, human, in exactly this order.
5. **Baseline before building.** Put the figure on the wall.
6. **Build once, roll out everywhere, measure again.**

## Further reading

- **[Why the Forward Deployed Engineer role needs to be understood now](/en/blog/why-the-fde-role-matters-now/).** My post on what defines the role.
