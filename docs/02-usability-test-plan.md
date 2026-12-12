# Library Study-Space Finder: usability test plan

Dec 12, 2026 · @Emilio

## Test goals and approach

We will test the clickable prototype with 5 students on Wednesday 16 December to find usability problems in the occupancy view, filters, floor plan and pod booking, then fix the biggest ones before the report and presentation on Friday 18 December.

**Prototype to test:** [Study-Space Finder prototype](https://claude.ai/artifact/QJe3VJS7aqVQKvV1jrzWV7). The link is private to whoever published it. Either open it on that person's phone or laptop and hand the device to each tester, or use the Share menu on the prototype page to give your group and your lecturer access. Reload the page before every session so each tester starts fresh.

**Each session:** about 15 minutes, one tester at a time, thinking aloud while they work through 5 tasks, followed by a 10-question questionnaire and 3 closing questions.

| Measure | How we record it | Our target |
| --- | --- | --- |
| Task success | Facilitator marks Success, Partial or Fail | At least 4 of 5 testers succeed on each task |
| Time on task | Stopwatch from "go" until the goal screen | See the target time in each task |
| Errors | Count wrong taps and detours | Note each one with the screen |
| Satisfaction | SUS score from the questionnaire | 68 or higher, the commonly cited average |
| Opinions | Note-taker writes direct quotes | At least 2 quotes per tester |

## Participants and session setup

Recruit 5 students from outside your project group who use the university library at least sometimes. Choose different kinds of users so the results do not describe only one type.

| Tester | Who to recruit | What it tests |
| --- | --- | --- |
| T1 | A heavy library user who goes most days | Speed of the filters and occupancy view |
| T2 | A student who rarely uses the library | Whether the app is clear to a newcomer |
| T3 | A student who often studies in a group | The pod booking flow |
| T4 | A first-year student | Learnability without knowing the building |
| T5 | A final-year student | Feedback from an experienced, critical user |

**Roles in each session**

- **Facilitator:** reads the script and tasks aloud, and never helps with the app.
- **Note-taker:** records success, errors and direct quotes on the recording sheet.
- **Timer:** runs the stopwatch for each task. The note-taker can do this too.

**Materials**

- The prototype open on a phone, reloaded before each tester
- One printed card per task, so testers can reread the scenario
- A stopwatch, the recording sheets and the SUS questionnaire (paper or Google Form)
- The consent line below, read aloud before starting
- A screen recording of the session, only if the tester agrees

Run the sessions in a quiet place, ideally near the library, so testers can picture using the app there.

## Facilitator script

Follow the same script with all five testers so the results can be compared.

**1. Introduction and consent (2 min).** Read this aloud:

> Thank you for helping us. We are students testing a mobile app that helps people find a place to study in the library. We are testing the app, not you, so nothing you do is wrong. Please think aloud: tell us what you are looking at, what you expect to happen and anything that confuses you. We cannot help during the tasks, and you can stop at any time. We will take notes and time each task, and your name will not appear in our report. Is it all right if we start, and may we record the screen?

**2. Warm-up (1 min).** Ask: How often do you study in the library, and how do you usually choose where to sit?

**3. Tasks (8 min).** Hand over one task card at a time and say: Please tell me when you think you have finished. Start the stopwatch when the tester begins, and stop it when they reach the goal screen or say they are done.

- If the tester goes quiet, ask: What are you thinking?
- If they ask where to tap, answer: What would you try?
- If a task takes more than twice its target time, or the tester gives up, mark it Fail and move to the next task.

**4. Questionnaire (3 min).** Give the SUS questionnaire straight after the last task, before any discussion.

**5. Closing questions (2 min).** Ask all three, then thank the tester.

1. What did you like most about the app?
2. What was the most confusing or frustrating part?
3. If you could change one thing, what would it be?

## Test tasks

The five tasks follow one realistic visit: check the library, find a space, find it in the building, book a pod, then change plans. Print the task card text on separate cards. Do the tasks in this order, because task 3 builds on task 2.

| # | Task card (read to the tester) | Counts as success when | Target time | Tests |
| --- | --- | --- | --- | --- |
| 1 | You are leaving your hostel to study at the library. Find out which floor is the least busy right now. | The tester names the floor that the app currently shows as least full. Check the screen, because the numbers change every few seconds. | 30 s | Occupancy overview on Home |
| 2 | You need a quiet place with power sockets for your laptop. Find a space that fits and open its details. | The tester opens a space that is Quiet or Silent and has outlets at half or more of its seats. The details screen shows both. | 60 s | Noise and outlet filters |
| 3 | Now find where that space is in the building. | The floor plan opens with that space highlighted. | 30 s | Floor-plan navigation |
| 4 | You and 3 friends need a group pod for 2 hours tomorrow afternoon. Book one. | The "Pod is yours" screen appears with tomorrow's date, 4 people, 2 hours and a start time from 12:00 pm to 5:00 pm. | 120 s | Pod booking flow |
| 5 | Your plans have changed. Cancel that booking. | The booking shows Cancelled in My bookings. | 45 s | Cancel flow and confirmation step |

**Mark each attempt** as Success (reached the goal alone), Partial (reached it after a hint or a long detour) or Fail (gave up or hit the time limit). Do not give hints during a task. If you must step in, mark the task Partial at best.

## SUS questionnaire

Every tester answers these 10 statements after the last task. This is the System Usability Scale (SUS) by John Brooke, with the word "system" changed to "app". Ask testers to answer quickly with their first reaction, using 1 for strongly disagree and 5 for strongly agree. Copy the statements into a Google Form or print the table once per tester.

| # | Statement | Score (1-5) |
| --- | --- | --- |
| 1 | I think that I would like to use this app frequently. |  |
| 2 | I found the app unnecessarily complex. |  |
| 3 | I thought the app was easy to use. |  |
| 4 | I think that I would need the support of a technical person to be able to use this app. |  |
| 5 | I found the various functions in this app were well integrated. |  |
| 6 | I thought there was too much inconsistency in this app. |  |
| 7 | I would imagine that most people would learn to use this app very quickly. |  |
| 8 | I found the app very cumbersome to use. |  |
| 9 | I felt very confident using the app. |  |
| 10 | I needed to learn a lot of things before I could get going with this app. |  |

**Scoring one questionnaire.** For odd-numbered statements subtract 1 from the score. For even-numbered statements subtract the score from 5. Add the ten results and multiply by 2.5, which gives a score from 0 to 100.

```latex
\text{SUS} = 2.5 \times \left( \sum_{i \in \{1,3,5,7,9\}} (s_i - 1) + \sum_{i \in \{2,4,6,8,10\}} (5 - s_i) \right)
```

Score each tester separately, then average the five scores. A result of about 68 is commonly cited as the average for SUS, so aim for that or higher. Note that SUS is a score, not a percentage.

## Recording sheets

The note-taker fills these tables during the sessions. Type directly into the cells. Use S for Success, P for Partial and F for Fail.

**Task success**

| Task | T1 | T2 | T3 | T4 | T5 | Successes (of 5) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 Least busy floor |  |  |  |  |  |  |
| 2 Quiet space with outlets |  |  |  |  |  |  |
| 3 Find it on the floor plan |  |  |  |  |  |  |
| 4 Book a pod |  |  |  |  |  |  |
| 5 Cancel the booking |  |  |  |  |  |  |

**Time on task (seconds)**

| Task | Target | T1 | T2 | T3 | T4 | T5 | Average |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 Least busy floor | 30 |  |  |  |  |  |  |
| 2 Quiet space with outlets | 60 |  |  |  |  |  |  |
| 3 Find it on the floor plan | 30 |  |  |  |  |  |  |
| 4 Book a pod | 120 |  |  |  |  |  |  |
| 5 Cancel the booking | 45 |  |  |  |  |  |  |

**Errors and SUS**

| Tester | Year and library use | Errors (count) | SUS score | Best quote |
| --- | --- | --- | --- | --- |
| T1 |  |  |  |  |
| T2 |  |  |  |  |
| T3 |  |  |  |  |
| T4 |  |  |  |  |
| T5 |  |  |  |  |

## Analysis plan and issue log

After the fifth session, group every problem the testers hit, rate how serious it is, and fix the most serious ones first. Anything you cannot fix before Friday goes in the report as a recommendation.

**Severity scale.** This is the widely used 0-4 scale from Jakob Nielsen.

| Rating | Meaning | Action |
| --- | --- | --- |
| 4 | Catastrophe: tester cannot finish a task | Fix before the presentation |
| 3 | Major: tester struggles or loses much time | Fix before the presentation |
| 2 | Minor: tester notices it but recovers quickly | Fix if time allows |
| 1 | Cosmetic: small annoyance | Record only |
| 0 | Not a usability problem | Ignore |

**Rules for the log.** A problem seen by 3 or more of the 5 testers is a pattern, so rate it at least 3. A problem that blocked a task, whatever the count, is rated 4. For each issue, name the heuristic it breaks, for example visibility of system status, match with the real world, consistency, error prevention or recognition rather than recall.

**Issue log**

| # | Screen | What happened | Testers affected (of 5) | Severity (0-4) | Heuristic broken | Fix made |
| --- | --- | --- | --- | --- | --- | --- |
| 1 |  |  |  |  |  |  |
| 2 |  |  |  |  |  |  |
| 3 |  |  |  |  |  |  |
| 4 |  |  |  |  |  |  |
| 5 |  |  |  |  |  |  |

**After the fixes.** Update the prototype, then record in the report what you changed and why. Examiners reward a clear link from each finding to a design change.
