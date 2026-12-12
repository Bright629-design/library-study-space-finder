# Library Study-Space Finder

HCI group project (continuous assessment): designing and evaluating a usable digital interface.
A mobile app that lets students check real-time occupancy of library floors and study rooms, filter by noise level or power outlets, see a floor plan, and book group pods.

Final online presentation: 18 Dec 2026 (5 min demo + 2 min Q&A).

## Folder guide

| Folder | What is in it |
|---|---|
| `prototype/` | The hi-fi interactive prototype. One file, no build step. |
| `docs/` | Research and personas, usability test plan, project report (Markdown). |
| `wireframes/` | Source files of the 6 low-fi wireframe screens (design canvas format). |
| `slides/` | Source files of the 8 presentation slides (`deck.json`, `deck.css`, `slides/*.html`). |

## Run the prototype

Open `prototype/index.html` in a browser. In VS Code you can use the Live Server extension, or run:

```bash
cd prototype
python3 -m http.server 8000
# then open http://localhost:8000
```

Use the browser's device toolbar (phone size) for the intended look. Occupancy numbers are simulated and drift every few seconds. "Reset demo" is on the Me tab.

## Still to fill in (needs real data from the group)

- Run the survey and interviews, then update the personas in `docs/01-...md`.
- Run the 5 usability tests using `docs/02-...md`.
- Fill in every `**[Insert: ...]**` in `docs/03-project-report.md`.
- Fill in the `[ ]` and `[__]` blanks in `slides/slides/results.html`, `research.html` and `problem.html`.

## Notes

- The wireframe and slide files are source files for Claude's design canvas and slides editor. They are not meant to open directly in a browser. The finished versions live in the shared Claude artifacts, where slides can be presented and downloaded as PowerPoint or PDF.
- Final submission (18 Dec): report, final interactive prototype, slides, usability findings.

## Team

Add member names here: [ ]
