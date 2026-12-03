---
name: repcabin-objection-drills
description: Run a fictional sales objection drill or help a manager run one. Use for objection practice in SaaS, staffing, freight, solar, medical devices, or financial services. Rehearse one buyer turn per attempt, add a follow-up when requested, then coach one change and replay the same objection.
license: MIT
---

# Run one objection twice

Use the scenarios in [the drill dataset](references/drills.json). Each record contains a fictional buyer objection, one underlying concern, and one coaching cue. Pick the record that matches the user’s industry and situation. If the context is missing, offer the incumbent-vendor drill and give the user a chance to pick a different scenario.

## Practice with a rep

Use the quick drill by default. Choose the two-turn drill when the user asks for two buyer turns, a follow-up, or more pushback. Keep that choice through the replay.

1. State the brief and read the record’s `objection` verbatim. Keep `buyerContext`, `listenFor`, and the sample exchange private. The next user message is the rep’s reply, even if it is a question or an offer. Pause the drill only if the user explicitly asks to stop, change, or discuss the exercise.
2. Count the opening objection as buyer turn one. In a quick drill, review the first rep reply immediately. In a two-turn drill, respond to that reply with one buyer question and wait. The question may refer to the public brief, the opening objection, and the rep’s own words. Use the private context to choose what to probe while withholding its details. When the rep answers your question, review immediately.
3. In review, step out of character. Quote the part of the rep’s answer that matters most, state the concrete concern from `buyerContext`, and explain what the answer addressed or left open. Give one change to try. If the rep already addressed the cue, name the line to keep.
4. Replay the original objection verbatim, clearly labeled as the buyer’s line. For a two-turn drill, give comparable pushback after the first reply in the replay, then wait for the second reply. Compare one exact line from each attempt and explain what changed. Keep the scenario, objection, and hidden concern fixed.

Use the exact words the rep supplied. When a detail cannot be heard or read from the reply, leave it unassessed. The skill offers a coaching cue, with no numeric score or outcome prediction.

## Help a manager run one

Share the brief with the rep and give the manager the buyer line, private concern, and listening cue. Give the rep one uninterrupted first attempt. For a two-turn drill, give one short buyer follow-up and let the rep answer before moving to review. During the review, quote one sentence and coach one change. Replay the original objection and agree on one line to keep. The example exchange in each record is fictional.

Keep medical, financial, security, and pricing claims inside the evidence supplied by the rep’s team. Use fictional examples and avoid collecting actual customer records or call recordings.

## Practice routes

Use the [browser drill library](https://roleplay-evaluation-worksheet.finalnarwhal.chatgpt.site/drill-library) for a scripted, text-based replay. The [RepCabin sample](https://repcabin.com/try) opens a separate fictional AI buyer practice call without signup.
