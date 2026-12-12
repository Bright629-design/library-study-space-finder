# Library Study-Space Finder: HCI project report

Dec 12, 2026 · @Emilio

## Introduction and problem statement

This report describes the design and evaluation of the Library Study-Space Finder, a mobile app that helps university students find a suitable place to study in the library. It covers our user research, the design process from sketches to an interactive prototype, and a usability test with five students.

**Problem.** Students cannot tell before they reach the library which floors or rooms have free seats, are quiet enough, or have power outlets. They walk from floor to floor looking, and group study depends on luck. **\[Insert: one survey or interview finding that confirms this, with the number of respondents.\]**

**Design opportunity.** A mobile app that shows real-time occupancy of library floors and study rooms, lets students filter spaces by noise level and power-outlet availability, shows a floor plan, and lets groups book pods.

**Aims**

1. Understand how students choose where to study and what frustrates them.
2. Design an interface that lets a student find a suitable space in under a minute.
3. Evaluate the interface with real users and improve it using the findings.

**Scope.** The prototype covers the occupancy overview, filters, floor plan, space details, pod booking, and a bookings screen. It uses sample data and does not connect to a real library system. Catalogue search, book loans and fines are out of scope.

**Team.** **\[Insert: group members' names and registration numbers, and who was responsible for each part.\]**

## User research and personas

**Method.** We combined a short online survey with one-to-one interviews, so that numbers show how common a problem is and conversations explain why it happens.

- **Survey:** 14 questions, about 5 minutes, shared in class groups. **\[Insert: number of respondents, years of study covered, and dates.\]**
- **Interviews:** 3 to 5 students, 10 to 15 minutes each, using an open question guide about their last visit, how they choose a seat, group study and a live-occupancy app. **\[Insert: number of interviewees and how they were chosen.\]**
- **Ethics:** participants were told what the data was for, answers are anonymous, and notes were taken with permission.

**Survey results.** Replace each blank with your real figure from the Google Form summary.

| Finding | Result |
| --- | --- |
| Students who use the library weekly or more |  |
| Most common way of choosing a seat |  |
| Students who need more than 5 minutes to find a seat they like |  |
| Students for whom finding a space was frustrating (4 or 5 out of 5) |  |
| Students who always or sometimes need a power outlet |  |
| Most important factor when choosing a space |  |
| Students who would check an app before going (4 or 5 out of 5) |  |

**Interview themes.** **\[Insert: three to five themes with one short direct quote each.\]**

**Personas.** Two personas summarise the main user needs. **\[Fill in the table below with your two final personas, using the real data above. Start from the draft personas in the research document.\]**

|  | Persona 1 | Persona 2 |
| --- | --- | --- |
| Name, age, course |  |  |
| Library habits |  |  |
| Goals |  |  |
| Frustrations |  |  |
| What they need from the app |  |  |
| Quote from research |  |  |

**Current journey.** Today a student decides to go, arrives, searches floor by floor, settles for the best seat available, and, for group study, tries to find a room. **\[Insert: which of these stages caused the most frustration in your data.\]**

## Design process

We moved from problem to prototype in three steps, testing our thinking against the research at each step.

**1. Ideation.** From the problem statement we asked three how-might-we questions: how might we help a student find a seat with the right noise level and power access in under a minute, show occupancy in a way students trust, and make pod booking quick and fair. **\[Insert: a photo or list of the ideas your group sketched, and which ones you kept or dropped and why.\]**

**2. Low-fidelity wireframes.** We drew six screens in a sketch style so that discussion stayed on layout and flow rather than colour and polish: [low-fidelity wireframes](https://claude.ai/artifact/1DvwEQAqqHCct3BiYFHVb5). **\[Insert: one change you made after discussing the wireframes.\]**

**3. High-fidelity interactive prototype.** The final prototype is a clickable mobile app with working filters, a live-updating occupancy display, a floor plan and a complete pod booking and cancelling flow: [Study-Space Finder prototype](https://claude.ai/artifact/QJe3VJS7aqVQKvV1jrzWV7). It uses sample data.

| Screen | What the student can do |
| --- | --- |
| Home | See how full each floor is, search spaces, apply quick filters, and see how many pods are free now |
| Filters | Set noise level, outlet availability, group size and free-seats-only, with a live count of matching spaces |
| Floor plan | Switch floors, see each zone's status on a map, and tap a zone or pod for details |
| Space details | See free seats, noise, outlets, seating type and typical busy times, then jump to the floor plan |
| Book a pod | Choose a date, group size, duration and start time, then pick from the pods that are free |
| Review and confirmation | Check the booking, confirm it, and see the check-in rule |
| My bookings | Check in, cancel with a confirmation step, or reset the demo |

**Tools.** **\[Insert: tools your group used, for example paper and pen for sketches, and how the prototype was built.\]**

## Design decisions and HCI principles

We designed against Jakob Nielsen's ten usability heuristics, plus a few wider HCI principles. The table shows where each one appears in the prototype.

| Principle | How the prototype applies it |
| --- | --- |
| Visibility of system status | A "Live, updated" label on Home and the floor plan; occupancy bars with percentages and free-seat counts; messages after booking, cancelling and checking in |
| Match with the real world | Library words such as floor, quiet zone, silent reading room and pod; times in 12-hour format with am and pm |
| User control and freedom | Back and close on every sheet; Reset in the filters; cancelling a booking; a Reset demo button |
| Consistency and standards | The same tab bar on main screens, and the same status labels and colours for every space and floor |
| Error prevention | Times with no free pod are disabled and crossed out; group size limited to 1-6; only pods that fit the group are offered; a review step before confirming; a question before a booking is cancelled |
| Recognition rather than recall | Quick filter chips on Home; a badge counting active filters; selected options highlighted; a floor-plan legend |
| Flexibility and efficiency | Quick chips for common needs and a full filter sheet for exact needs; tapping a floor card opens its plan directly |
| Aesthetic and minimalist design | One main action per screen, short labels, and details shown only when a space is opened |
| Recover from errors | A "No spaces match" message with a button that clears the filters |
| Accessibility | Status shown by words and patterns as well as colour; tap targets of at least 44 px; light and dark themes; reduced-motion support |
| Fitts's law | Large primary buttons placed at the bottom of sheets, within thumb reach |
| Hick's law | Few choices at each step: three noise options, two durations, four dates |

**Trade-offs and limits.** Occupancy figures in the prototype are simulated, so a real version would need seat or door sensors, or check-in data, to stay accurate. Showing the last-updated time is meant to build trust in the numbers. The app shows only counts and never tracks individual students, to protect their privacy. **\[Insert: one trade-off your group discussed and the choice you made.\]**

## Usability testing and evaluation

**Method.** We ran moderated usability tests with 5 students on **\[insert date\]**. Each tester worked alone for about 15 minutes, thinking aloud, while one group member facilitated and another took notes and timed the tasks. Testers completed five realistic tasks, then answered the 10-statement System Usability Scale (SUS) and three closing questions. The full plan, script and recording sheets are in the [usability test plan](https://claude.ai/artifact/CdwyiEjEAX4ngX2VuA6bdT).

**Participants.** **\[Insert: a short description of the five testers, for example year of study and how often they use the library. Do not use names.\]**

**Tasks**

1. Find the least busy floor.
2. Find a quiet space with power outlets and open its details.
3. Find that space on the floor plan.
4. Book a pod for 4 people for 2 hours tomorrow afternoon.
5. Cancel the booking.

**Results.** Copy the totals from your recording sheets.

| Task | Success (of 5) | Average time (s) | Target time (s) | Main problem seen |
| --- | --- | --- | --- | --- |
| 1 Least busy floor |  |  | 30 |  |
| 2 Quiet space with outlets |  |  | 60 |  |
| 3 Find it on the floor plan |  |  | 30 |  |
| 4 Book a pod |  |  | 120 |  |
| 5 Cancel the booking |  |  | 45 |  |

**Satisfaction.** Average SUS score: **\[insert\]** out of 100, from five questionnaires. About 68 is commonly cited as the average, so **\[say whether you are above or below it and what that suggests\]**.

**Problems found and changes made**

| # | Problem | Testers affected (of 5) | Severity (0-4) | Change made |
| --- | --- | --- | --- | --- |
| 1 |  |  |  |  |
| 2 |  |  |  |  |
| 3 |  |  |  |  |

**Discussion.** **\[Insert: what worked well, what surprised you, which tasks missed their targets and why, and one limitation of your test, such as a small sample or a prototype with sample data.\]**

## Conclusion and recommendations

We set out to help students find a suitable library space quickly. Research with **\[insert number\]** students showed that **\[insert main finding\]**, and we responded with an app that combines live occupancy, filters for noise and outlets, a floor plan and pod booking. In testing, **\[insert: how many tasks met their target, the average SUS score, and the most important change you made\]**.

**Recommendations for a real version**

- Connect the app to real occupancy data, such as seat sensors or door counters, and show when the data was last updated.
- Link pod booking to the library's own booking and student ID system, with automatic release of no-show pods.
- Add a notification when a floor or quiet space the student cares about has free seats.
- Test with students who use screen readers and with slow mobile connections, because many students use data bundles.
- Repeat the usability test after the changes, with new participants, to check that the fixes worked.

**Limitations.** The prototype uses sample data, the test group was small, and testers were students from **\[insert\]**, so the results show likely problems rather than exact rates.

## References and appendices

**References**

- Brooke, J. (1996). SUS: A quick and dirty usability scale. In P. W. Jordan et al. (Eds.), *Usability Evaluation in Industry*. London: Taylor and Francis.
- Nielsen, J. (1994). Enhancing the explanatory power of usability heuristics. *Proceedings of ACM CHI '94*, 152-158.
- Nielsen, J. and Landauer, T. K. (1993). A mathematical model of the finding of usability problems. *Proceedings of ACM INTERCHI '93*, 206-213.
- Norman, D. A. (2013). *The Design of Everyday Things* (revised and expanded ed.). New York: Basic Books.

**Appendices**

| Appendix | Content | Where to find it |
| --- | --- | --- |
| A | Survey questions and summary of responses | [User research and personas](https://claude.ai/artifact/9PkBJQzuuY3A3XgucfYjEY) and your Google Form |
| B | Interview guide and notes | [User research and personas](https://claude.ai/artifact/9PkBJQzuuY3A3XgucfYjEY) |
| C | Low-fidelity wireframes | [Wireframes](https://claude.ai/artifact/1DvwEQAqqHCct3BiYFHVb5) |
| D | Interactive prototype | [Prototype](https://claude.ai/artifact/QJe3VJS7aqVQKvV1jrzWV7) |
| E | Usability test plan, script and SUS questionnaire | [Usability test plan](https://claude.ai/artifact/CdwyiEjEAX4ngX2VuA6bdT) |
| F | Completed recording sheets and issue log | Your filled-in copy of the test plan |
