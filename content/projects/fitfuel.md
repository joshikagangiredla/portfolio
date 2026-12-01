---
# ── Basics ──────────────────────────────────────────────
title: "FitFuel"
slug: "fitfuel"
summary: "A fitness app concept that adapts today's workout to the time, energy and body you actually have, shaped by four weeks of research and testing."
hook: "5 p.m. on a Tuesday. The meeting ran over, your back is stiff, and the plan says 45 minutes."
order: 1
featured: true
card: "UX case study · AI app"   # Small label under the title on the Work grid
status: published

# ── Context ─────────────────────────────────────────────
type: "Class project"
course_name: "AI for UX Design"   # not shown in the page label (Figma label is "Class project · 2026")
client: "FitFuel, a fictional early-stage start-up (course brief)"
year: 2026
duration: "4 weeks, Oct–Nov 2026"
role: "Sole designer and researcher"
team: []
disciplines: ["UX research", "AI product design", "Interaction design", "Accessibility", "Usability testing"]
tools: ["Figma", "Claude", "Zoom", "Clipto"]
methods: ["Literature review", "Market scan", "Interview synthesis", "WCAG 2.2 AA audit", "Wizard-of-Oz usability testing"]
deliverables: ["Research direction brief", "Stakeholder research report", "One-page design brief", "23-screen Figma prototype (light and dark)", "Accessibility audit", "Usability test findings"]

# ── Images (files go in /images/fitfuel/) ───────────────
cover:
  src: "/images/fitfuel/cover.png"
  alt: "FitFuel app screens on a sky-to-lavender background: a daily check-in, a recommended 15-minute seated session, and a Done screen."
thumbnail:
  src: "/images/fitfuel/card.png"
  alt: "A hand holding a phone showing FitFuel's Today screen, with a check-in button and the week's planned sessions."

# ── Links ───────────────────────────────────────────────
links:
  live: ""
  prototype:
    url: "https://www.figma.com/design/4IZR00nviEzovqgt7A4MWG"
    label: "Figma prototype"
  other: ""

# ── SEO ────────────────────────────────────────────────
seo:
  title: "FitFuel: AI fitness app case study"
  description: "How research and Wizard-of-Oz testing shaped a fitness app that adapts each day's workout to your time, energy and body, without making you log."
---

## 01 Setting the scene: A start-up betting that AI can make fitness stick

FitFuel's brief was broad: use AI to make fitness and nutrition routines "more personal, more adaptive, and easier to sustain in busy lives." The starting audiences were time-pressed working adults, people returning after a lapse, and people whose access needs make mainstream fitness apps hard to use.

FitFuel is a fictional start-up from my AI for UX Design course. Over four weeks I was the sole designer and researcher, and I treated two things in the brief as open questions: who it was really for, and whether AI belonged in the product at all.

- **About 70%** of lifestyle-app users stop within 100 days.
- **76%** of one activity app's users came back after 30 or more days away.
- **About 1 in 3** U.S. adults already use a free AI chatbot for health information.

## 02 The problem: Adapt to someone's day without making them report on it

To adapt, an app has to know how your day and your body are. But the people FitFuel is for quit apps that make them log, measure or explain themselves.

In the interviews, four of five people had quit a plan that couldn't bend to an injury or body change, and four of five had quit something over logging: "It took me twenty minutes to log a meal. So I deleted it." Yet all five wanted the day's decision made for them, with a way to override it.

> How little can someone tell the app, and still get a session that fits today?

## 03 Digging in: What people quit over isn't what they complain about most

Each week's output became the next week's input, with one evidence log across all four, so any claim in the design traces back to a source.

- **Week 1, direction:** three provisional user hypotheses, four research questions including "is AI justified?", and a source policy.
- **Week 2, evidence:** about 25 studies, a market scan of 20 products and 117 sources, and 7 interviews synthesized into 13 themes and 83 logged claims.
- **Week 3, design:** a one-page brief, a 23-screen Figma prototype in light and dark, and an accessibility audit.
- **Week 4, testing:** four moderated Wizard-of-Oz sessions, fixes, and this case study.

Three critique rounds against my own drafts changed six findings. "No time" became fatigue plus unpredictable schedules. And the loudest complaint, streaks, caused zero actual quits once I counted them.

I designed for Maya, an illustrative persona: early 30s, nonstop meetings, a desk-job back problem. Two stress-test personas kept the design honest: one with sight loss and long COVID, and one who goes "five times or zero."

![Persona card for Maya: early 30s, senior marketing role with nonstop meetings, and a desk-job back problem](/images/fitfuel/maya-persona.png "Maya, the persona the flow was designed around")

## 04 The turning point: Winning the bad day

Of three opportunities, only one was a place where AI plausibly earned its spot: the day when your plans or your body don't match the plan, and you need a version that still counts.

Before designing a single screen, I locked the AI's role into one sentence:

> FitFuel understands how you feel today, and learns what that means for you.

I labelled that role a hypothesis from the start, because no study shows AI beats a person adjusting their own plan. Testing would have to prove it.

## 05 Making it real: One check-in, one session, one reason

The flow starts at 5 p.m. on a bad Tuesday. Maya says or taps how today is. FitFuel shows back what it heard, recommends one session with a reason in her own words, and lets her change it in one tap. A 5-minute session ends with the same "Done" as a 45-minute one.

![Screen recording of the FitFuel check-in: the Today screen opens a "How's today?" sheet where Maya types and taps how she feels](/images/fitfuel/checkin.mp4 "Entry is the check-in, not a dashboard")

### The App shows its reading
Every input on "Here's what I heard" comes from her own words. When it's unsure, it asks ("stiff, or does it hurt?") instead of guessing.

![FitFuel "Here's what I heard" screen reflecting the user's check-in](/images/fitfuel/heard.png "The AI shows what it understood")

### One session, never a list
"When I have to design the workout myself, I will absolutely not do it." So FitFuel recommends one session, with a reason that names her inputs: "Shorter and seated because you said 15 minutes and your lower back is stiff."

![FitFuel Today's session screen recommending a 15-minute seated session with its reason](/images/fitfuel/session.png "One session with a reason")

### Sharp pain goes to a person
Stiffness gets adapted. Sharp, swollen or new pain is routed to a physio or GP.

![FitFuel screen suggesting a physio or GP check for sharp, swollen or new pain](/images/fitfuel/pain.png "Sharp pain is routed to a human")

### Short counts as done
"Done. 15 minutes, seated." Same wording at any length. No streaks, no comments on gaps, and a quiet welcome back after time away.

![FitFuel Done screen confirming a 15-minute seated session](/images/fitfuel/done.png "A short session ends with the same Done")

### Learning you can see and undo
"Low energy: 15 minutes feels about right." Every learned pattern can be changed, forgotten or reset.

![FitFuel "What I've learned" screen with editable learned patterns](/images/fitfuel/learned.png "Learning you can see, correct and reset")

### Accessible from the start
A scripted scan of all 46 screens checked contrast and tap targets against WCAG 2.2 AA. Coral text on cream (2.47:1) got a darker accent (5.26:1), small targets grew to 44 pt, and "End session" got a confirmation: "What you've done still counts."

### Testing with a wizard behind the curtain
Four moderated Wizard-of-Oz sessions, with me playing the AI.

- **Make the session longer:** 4 of 4 passed.
- **Sharp pain:** everyone who reached it trusted it.
- **Why this session?** works once read, but noticed late.
- **Return after time away:** nobody felt judged.

The surprise: nobody used voice. All four typed or tapped, so the wizard was never triggered and the AI idea went untested. On a bad day, people reach for chips, not a conversation.

All four also asked for the same thing: "reach me, don't wait to be opened."

<!-- figure: slideshow -->
![Usability testing session 1: a remote video call with a participant working through the FitFuel prototype](/images/fitfuel/testing-1.png)
![Usability testing session 2: a participant on the "How's today?" check-in in the Figma prototype, with the moderator and participant on video](/images/fitfuel/testing-2.png)
![Usability testing session 3: a participant moving through the FitFuel prototype over a video call](/images/fitfuel/testing-3.png)
![Usability testing session 4: a participant moving through the FitFuel prototype over a video call](/images/fitfuel/testing-4.png "Four Wizard-of-Oz sessions, November 20 and 21")

### What changed after testing
- Fixed the three bugs testers hit, and added "Pick any that fit, or skip" above the chips.
- Dimmed Shorter and Longer at their limits.
- Designed a reach-out notification that never mentions missed days.

<!-- figure: phone-split -->
![The updated "How's today?" check-in and Today's session screens, next to two FitFuel notifications: "Check in for today's session" and "Got five minutes today? Your session is ready: 5 or 15 min."](/images/fitfuel/notifications.png)
![The updated "How's today?" check-in screen](/images/fitfuel/notif-checkin.png)
![The updated Today's session screen](/images/fitfuel/notif-session.png)
![Two FitFuel notifications: "Check in for today's session" and "Got five minutes today? Your session is ready: 5 or 15 min."](/images/fitfuel/notif-messages.png "A reach-out that never mentions missed days")

## 06 The ending: Honest about what's proven

FitFuel ended as a tested, accessible 23-screen prototype with a clear flow for the bad day, and an honest record of what testing did and didn't prove.

**What comes next**

- **Test the AI before building it.** If fewer than 4 of 5 people accept the app's reading, ship a three-tap check-in.
- **Test the reach-out,** one reminder at a time the user picks.
- **Make the session card clearer,** with labelled rows and action buttons.
- **Get a physio to review the pain triggers.**
- **Finish the accessibility work Figma can't show:** screen-reader labels, 200% text, landscape.

**What I learned**

- **Counting behaviour beats counting opinions.** The loudest complaint caused no quits.
- **Labelling everything was slow, and worth it.** It showed what testing had to prove.
- **My test assumed people would talk.** Next time I'll pilot the method first.
- **AI made the work wider, not automatically better.** The value came from the critique loops.

---

### Sources
- Kidman et al. (2024), *JMIR* 26:e56897
- Lin (2018), return after 30+ days away
- KFF and Pew surveys on AI chatbot use for health information
- Sturm & Cohen (2019), *Preventing Chronic Disease* 16:190017
- W3C, WCAG 2.2 (2024)
- FitFuel is a fictional client from my AI for UX Design course. Testing used 4 participants from my own network; treat results as signals, not proof.
