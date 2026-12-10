---
title: "Don't start with the model"
description: "How a Forward Deployed Engineer takes a process apart before using AI: find the real process, sort every step, only then build. With three examples and an exercise for next week."
date: 2026-12-10
draft: false
translationKey: start-with-the-work
teaser:
  tiles:
    - {k: "01 · Needed?", b: "Delete", s: "No step, no problem", variant: del}
    - {k: "02 · Fixed rules?", b: "Code", s: "Deterministic, testable"}
    - {k: "03 · Decision?", b: "Human", s: "Approval stays with people"}
    - {k: "04 · What's left", b: "Agent", s: "Checkable against documents", variant: agent}
tags:
  - agentic-workflows
  - best-practices
---
Almost every conversation about AI with a client starts with the same question. Which model should we use? Sometimes it arrives as a list of use cases, sometimes as a tender for a platform. The question is fair. It just comes too early.

In this post I want to show why. And I want to show what I do instead when I take on a process at a client as a Forward Deployed Engineer (FDE). At the end there is an exercise you can try yourself next week.

## A process everyone knows

Take vacation planning in a team. There is an HR system where you enter your leave. There is a shared calendar. And there is a chat where you ask first.

The system is simple. One request, one approval, done. That is also what the process description says.

Day to day it looks different. Two people from the same module should not be away at the same time. Whoever has school-age children gets the summer holidays first. Before a release you check with the team lead before you even file a request. None of these rules lives in the system. They live in people's heads, in the chat history and in a spreadsheet a colleague has kept for years.

If you now set out to "improve this process with AI", what would you build? Probably an assistant that fills in leave requests. Filling them in was never the problem.

## Now the same thing in a large company

The following case is made up. The processes behind it exist in many companies.

A company has a good forecasting system. It predicts the share each product class will have in each market. Then the manual work begins. Planners distribute demand across plants on three continents. Each plant has its own holidays, blackout periods for line changeovers and limited buffer storage. Not every plant may supply every market.

On paper this is a diagram with five boxes. Petra, the most experienced planner, has three screens. On the left the forecast, in the middle the capacities, on the right her own spreadsheet. Asked what is in it, she says: "Everything that isn't right."

The brief to the service provider is to automate the distribution with AI. The vacation example has already shown where that leads if you start with the model.

## Finding the real process

Before anything is built, you need the process as it actually runs. There are two sources for that, and you need both.

The first source is people. I recommend full days next to the people doing the work instead of one-hour interviews. In an interview people describe the process as it is meant to be. At the desk you see the detours. Nobody notices them any more because they have been part of the job for years. This is where you learn *why* something happens. Petra lowers the December volume for one plant because it never manages what the plan says before the local holiday.

The second source is the traces in the systems. Spreadsheet versions, change histories, email threads, tickets. They show *what* actually happens and how often. They also show how long a case sits idle and how long someone actually works on it. The gap is usually bigger than anyone involved would guess.

Only both together give you the real process. In the case, the new diagram has twice as many boxes as the old one. Some of them carry a name instead of a system. Where there is a name, a rule is missing.

A second question gets settled along the way: who owns the process? In the case, a sponsor requested the project. The actual client, though, is the head of program planning. She is the one who has to work with the result and stand behind it. Notice that too late and you build for the wrong person.

## Sorting every step

Once the real process is on the table, you go through it step by step. For each step I ask three questions, in this order.

<figure>
  <img src="/img/blog/four-buckets-en.svg" alt="Three questions sort every step into one of four buckets: delete, code, human or agent" width="760" height="500" loading="lazy">
  <figcaption>The four buckets. An agent only gets what is left after deleting, coding and the decisions people keep.</figcaption>
</figure>

**Is the step needed at all?** Many steps only compensate for another, unreliable step. A second round of alignment by email, say, because nobody trusts the spreadsheet. Steps like that get deleted, not automated.

**Does it follow fixed rules?** Then it becomes plain code. Capacities, holidays and storage limits are rules. Petra's knowledge about the plant before the holiday becomes a rule as well, as soon as someone writes it down.

**Is something decided or approved here?** Then the step stays with a person. Approving, negotiating and taking responsibility are not delegated to a model.

Whatever is left goes to an agent. These are steps with unstructured inputs that need judgment, but judgment that can be checked. The agent's brief is narrow. It prepares, then stops.

The order is the point. Start with the model and you go looking for tasks for the model. Start by deleting and you often find that a good part of the work needs no intelligence at all. It just needs fewer steps.

## Three examples, one pattern

The pattern is always the same: paper versus reality, then sort. The examples are sketches without result figures. They are about the sorting, not about announcing a success.

### From market signal to plant program

| Step in the real process | Bucket | Why |
|---|---|---|
| Agree volumes with the plants in the spreadsheet, then again by email | Delete (the second round) | The email compensates for an unreliable spreadsheet |
| Apply capacities, holidays and blackout periods | Code | fixed rules |
| Petra's knowledge about individual plants | Code, once it is written down | tacit knowledge becomes a rule |
| Classify market signals from the news | Agent | unstructured text, needs judgment, checkable |
| Prepare a distribution proposal with reasons | Agent | prepares, then stops |
| Approve the distribution | Human | responsibility for plants and markets |

The sponsor looked at this table twice. He had requested an AI project, and only two of six rows end up with the agent. He still gets one. It is just smaller than he expected, and the bigger gain sits in rules nobody had written down before.

### Complaints at a machine builder

On paper a complaint has four steps: intake, analysis, action, reply. In the real process every complaint is logged in the ticket system and again in a quality team spreadsheet. Someone asks sales for the serial number. An engineer searches a shared drive for similar old cases. The head of quality decides on goodwill.

| Step in the real process | Bucket | Why |
|---|---|---|
| Copy the complaint into the spreadsheet as well | Delete | duplicate entry |
| Check the serial number, look up build year and warranty | Code | master data lookup |
| Find and summarize similar past cases | Agent | unstructured reports, result checkable |
| Prepare a draft report and reply | Agent | prepares, then stops |
| Confirm the root cause, decide on goodwill, approve the reply | Human | liability and customer relationship |

### From client meeting to proposal at a service provider

This one is closest to me because it is our own business. After a client meeting there are notes in three different forms. The estimate is built from the last similar proposal. The staffing request goes out by email. Approval often passes through the same hands twice.

| Step in the real process | Bucket | Why |
|---|---|---|
| Second approval round although the frame is met | Delete | checks what was already checked |
| Apply day rates, discount limits and mandatory clauses | Code | fixed rules |
| Turn notes into requirements, find similar proposals | Agent | unstructured, checkable |
| Prepare a draft proposal | Agent | prepares, then stops |
| Negotiate scope, approve price, sign | Human | responsibility toward the client |

## Before anything gets built

Sorting builds nothing yet. Three things come first, and they are what separates an FDE engagement from a proof of concept.

First, measure how things run today. Without that baseline nobody can say later whether the system improved anything.

Second, write test cases before the model is chosen. The best source is the corrections made by the experts. Every change Petra has made to a plan over the years is a potential test case: here the system was wrong, and this is what right would have looked like.

Third, the model comes last and stays replaceable. Models change every few months. The sorted process, the rules in code and the test cases stay. With them a new model can be checked in days instead of months.

And at the end comes the handover. The business and operations have to carry the process, not the FDE. That is why, in the case, the head of program planning and Petra present the result to the board. To me, that is the last mile.

## Who can do this

This work asks for three things at once. You have to understand the experts' work well enough to ask the right questions. You have to build software that runs inside existing systems. And you have to judge whether an agent is good enough, which means setting up test cases and measurements.

There is one more thing that never tops a job ad. You have to be able to tell a sponsor that his AI project is getting smaller. That mix is what I mean when I talk about the Forward Deployed Engineer.

## A week to try it

You don't need a client to try this. One of your own processes is enough.

**Monday:** Pick a process that comes back every week. Write down how it runs according to the description. No more than seven boxes.

**Tuesday:** Run through the process for real once, yourself or next to a colleague. Note every step, including follow-up questions and waiting. Note why each step happens.

**Wednesday:** Collect the traces. Emails, tickets, file versions. How long does a case sit idle, and how long does someone work on it?

**Thursday:** Put every step through the three questions. Delete, code, human, agent. Stay honest if the agent bucket turns out small.

**Friday:** Write three test cases from real corrections. And name one person who owns the process.

## Sort it yourself

To finish, five steps from invoice checking. Which bucket does each belong in? The answer is behind each step.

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

**Code.** Matching three documents follows fixed rules and tolerances.

</div>
</details>
<details class="accordion">
<summary class="accordion__title">Accept or reject a deviation above tolerance.</summary>
<div class="accordion__body">

**Human.** Something is decided here, and someone has to own it.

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
</div>

## In short

1. Don't start with the model, start with the process.
2. Find the real process: sit next to the people and read the traces.
3. Measure how long a case sits idle and how long someone works on it.
4. Settle who owns the process.
5. Sort, in this order: delete, code, human, agent.
6. Write test cases from real corrections before choosing a model.
7. Build, measure, hand over.

## Further reading

- **[Why the Forward Deployed Engineer role needs to be understood now](/en/blog/why-the-fde-role-matters-now/).** My post on what defines the role.
