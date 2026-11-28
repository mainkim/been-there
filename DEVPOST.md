# Been There

*Someone to Ask*

**Elevator pitch** — Explore three real lives. Find a question to take to your adviser.

**Platform** — Web (Chrome).

[Try Been There](https://hackathon-b4455.web.app) · [Public source code](https://github.com/mainkim/crossroads-hybrid)

[Watch the 1:29 demo on YouTube](https://youtu.be/K0JbLljk9xA)

### Inspiration
“Should I take a semester off?” can mean “Can I afford to stay?” or “Will I lose the one class I love?” Students often arrive at a meeting with the first question when the second would get them a more useful answer.

### What it does
A reader chooses a topic or writes a note. For a semester away, the archive pairs Gates leaving a way back to school, Jobs auditing classes, and Curie working before studying in Paris. Readers choose the detail that matters to them, draft a question and save a next step with a review date. A calendar export carries it beyond this browser.

### How we built it
Historical summaries are curated and kept separate from generated questions. The English web app calls Firebase AI Logic from the question editor. A reader can keep a private note on a compatible device, or permit cloud fallback when the local model is unavailable. Switching on cloud fallback also changes the material sent. Only the public topic, selected record and archive question are eligible for cloud processing. Readers can inspect that material first. App Check protects the cloud route. The interface displays the inference source returned by the SDK, and an editable archive question remains available when generation fails.

### What changed during the hackathon
We brought forward the original Korean app’s topic map, source material, decision notebook concept and particle portrait. We rewrote the reader journey in English and built the hybrid question editor, explicit cloud permission, App Check integration, inference-source display and judge walkthrough. The existing prototype and new code are identified in the repository.

### What we verified
On the public site, we took a semester-off question through the three records, requested a real Firebase cloud response with App Check enforced, saved the next step and exported a calendar event. We checked the notebook at phone and desktop widths. The local-only test device reported its model unavailable; its editable archive question remained usable.

### What comes next
We want to sit down with students before and after an advising appointment and see which questions they actually asked, which ones they rewrote, and why.
