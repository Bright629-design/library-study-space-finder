# Library Study-Space Finder: user research and personas

Dec 12, 2026 · @Emilio

## Problem statement and design opportunity

Students cannot tell before they reach the library which floors or rooms have free seats, are quiet enough, or have power outlets, so they walk floor to floor and group study depends on luck. This is our working hypothesis; the interviews and survey below test it.

**Design opportunity.** A mobile app that shows real-time occupancy of library floors and study rooms, filters spaces by noise level and power-outlet availability, and lets groups book pods.

**Need statement.** Students who need a suitable place to study need to find a matching seat quickly, and to know about it before they leave their hostel or class, because time spent searching and settling for the wrong environment cuts into study time.

**How might we...**

- help a student find a seat with the right noise level and power access in under a minute?
- show occupancy in a way students trust is current?
- make group pod booking quick and fair, so pods are neither hoarded nor left empty?

**Prototype scope.** In: occupancy view, filters, floor-plan navigation, pod booking. Out: catalogue search, book loans and fines.

## Research goals and method

We will run a 5-minute survey (target 30+ students) and 3-5 short interviews to confirm the problem, learn how students choose where to study, and decide which features matter most.

| Research question | How we find out | Feeds into |
| --- | --- | --- |
| How do students currently choose a study space? | Interviews, survey Q3-Q5 | Problem statement, personas |
| What do they need in a space (quiet, power, group size)? | Survey Q6-Q8, interviews | Filter design |
| How often is finding a space frustrating, and why? | Survey Q9-Q10, interviews | Pain points, priorities |
| How do groups arrange study rooms today? | Interviews, survey Q11 | Pod booking flow |
| Would students trust and use a live-occupancy app? | Survey Q12-Q13 | Feature priorities |

**Participants.** Students of different years who use the library at least occasionally. Include at least one heavy library user, one who rarely goes, and one who studies mostly in groups, so the personas reflect different needs.

**Ethics.** Tell each participant what the data is for, keep answers anonymous in the report, and ask permission before taking notes or photos.

## Interview guide

Each interview takes about 10-15 minutes with one student. Ask open questions, let the student talk, and use the probes only when the answer stays short. One person asks, another takes notes.

**Opening (1 min).** Introduce the project, say there are no right answers, and ask permission to take notes.

1. Tell me about the last time you went to the library to study. What happened from the moment you arrived?
   - Probe: Which floor or room did you go to, and why that one?
2. How do you decide where to sit when you arrive?
   - Probe: Do you have a usual spot? What happens when it is taken?
3. What makes a place good or bad for studying for you?
   - Probe: How much do noise and power outlets matter?
4. Tell me about a time you could not find a good space.
   - Probe: What did you do next? How much time did it cost you?
5. How do you study when you work with others?
   - Probe: How do you get a group room or table? What goes wrong?
6. Before leaving for the library, how do you know if it is busy?
   - Probe: Do you ask friends, check social media, or just go?
7. Imagine an app showed how full each floor is and whether it is quiet. What would you want it to tell you?
   - Probe: How would you want to filter? Would you trust it, and what would make you doubt it?
8. If group pods could be booked in an app, what rules would feel fair?
   - Probe: How long per booking? What if people do not show up?
9. Is there anything about studying at the library we did not ask about?

**Closing (1 min).** Thank the student, ask if they would test our prototype next week, and note their contact if they agree.

**Note-taking template.** For each interview record: participant code (P1, P2...), year of study, usual study habit, three direct quotes, top pain point, and any need that surprised us.

## Survey questionnaire

The survey has 14 questions and takes about 5 minutes. Build it in Google Forms, make Q1-Q9 and Q11-Q13 required, and share the link in class WhatsApp groups. Aim for 30 or more responses.

| # | Question | Type | Answer options |
| --- | --- | --- | --- |
| 1 | What year of study are you in? | Single choice | Year 1 / 2 / 3 / 4 / Postgraduate |
| 2 | How often do you use the library to study? | Single choice | Daily / Weekly / A few times a term / Rarely or never |
| 3 | When you arrive to study, how do you choose where to sit? | Multiple choice | Go to my usual spot / Walk floor to floor / Ask friends / Take the first free seat / Other |
| 4 | How long does it usually take to find a seat you are happy with? | Single choice | Under 2 min / 2-5 min / 5-10 min / Over 10 min / I often give up |
| 5 | Where else do you study when you skip the library? | Multiple choice | Hostel / Classroom / Canteen or outdoors / Friend's place / Other |
| 6 | Rank what matters most when choosing a space | Ranking | Quiet / Power outlets / Free seat available / Table space / Good for groups / Lighting and air |
| 7 | Do you usually study alone, in a group, or both? | Single choice | Alone / In a group / Both equally |
| 8 | How much do you need a power outlet when you study? | Single choice | Always / Sometimes / Never |
| 9 | In the past month, how often has finding a good space been frustrating? | Scale 1-5 | 1 Never to 5 Always |
| 10 | Describe the last time finding a space was frustrating. | Short answer | Open text |
| 11 | How do you get a room or table for group study now? | Single choice | I do not / First come, first served / Ask library staff / Book in advance / Other |
| 12 | I would check an app before going to the library to see how busy it is. | Scale 1-5 | 1 Strongly disagree to 5 Strongly agree |
| 13 | What would make you trust the occupancy shown in an app? | Multiple choice | Updates every few minutes / Shows the last-updated time / Matches what I see / Friends confirm it / Other |
| 14 | Anything else you would want from a study-space app? | Short answer | Open text |

**Before sending.** Test the form with two classmates to confirm every question is clear and the time is under 5 minutes, then fix wording before sharing it widely.

## Draft personas

These two personas are hypotheses built from the problem statement. After the interviews and survey, change any detail the data contradicts and add real quotes and percentages. The names are fictional.

|  | Brian, the focused solo studier | Amina, the group coordinator |
| --- | --- | --- |
| Profile | 3rd-year Software Engineering student, 21, uses the library 4-5 days a week | 2nd-year Business student, 20, leads a 5-person project group |
| Goal | Find a quiet seat with a power outlet fast and study uninterrupted | Secure a room where the group can talk and work together |
| Habits | Arrives with a laptop, walks floor to floor, keeps a usual spot | Messages the group chat, arrives early to hold a table |
| Frustrations | Full floors, no outlets near free seats, noise from groups | No way to book, rooms taken without notice, wasted trips |
| Needs from the app | Live occupancy per floor, filters for quiet and outlets | Pod availability, booking, a clear time limit |
| Tech comfort | High, checks his phone for everything | Medium-high, mostly WhatsApp and M-Pesa |
| Quote (to validate) | "I just need one quiet seat with a plug." | "We lose half an hour finding somewhere to meet." |

**Use in the project.** Brian drives the occupancy view and filters; Amina drives the pod booking flow. Usability test tasks in the next phase should map to both.

## Current journey and pain points

Today a student finds a study space in five stages. The pain points are hypotheses; confirm or correct each one with interview and survey data.

| Stage | What the student does today | Likely pain point | App opportunity |
| --- | --- | --- | --- |
| 1. Decide to go | Picks the library without knowing how busy it is | Risk of a wasted trip | Occupancy visible before leaving |
| 2. Arrive | Enters and heads to a usual floor | No overview of the building | Floor-plan map with live status |
| 3. Search | Walks floor to floor looking for a seat | Time lost, interrupts others | Filter by free seats, noise, outlets |
| 4. Settle | Takes the best seat available | Wrong noise level or no outlet | Match seat to stated needs |
| 5. Group study | Looks for a room or table for the group | No booking, rooms taken | Pod booking with time slots |

The survey (Q3, Q4, Q9) and interview questions 1, 2 and 4 give us the evidence for stages 1-4; survey Q11 and interview question 5 cover stage 5.

## Design requirements and next steps

These draft requirements come from the problem statement and the app idea. Keep, drop or reorder them once the research is in.

1. Show live occupancy for each floor and study room on a colour-coded floor plan.
2. Filter spaces by noise level, power outlets, free seats and group suitability.
3. Let a student find a suitable space in under a minute on a phone.
4. Let groups book a pod for a time slot, with a time limit, cancellation, and release of no-show bookings.
5. Show when the occupancy data was last updated, so students can judge how far to trust it.

**Next steps**

- [ ] Sat 12 Dec: assign roles, build the Google Form, test it with two classmates, and send it out
- [ ] Sat 12 - Sun 13 Dec: run 3-5 interviews and take notes on the template
- [ ] Sun 13 Dec: analyse results, finalise the two personas, and sketch paper wireframes
- [ ] Mon 14 - Tue 15 Dec: build the clickable high-fidelity prototype in Figma
- [ ] Wed 16 Dec: run usability tests with 5 students and finish the report
- [ ] Fri 18 Dec: final online presentation (5 min demo + 2 min Q&A)
