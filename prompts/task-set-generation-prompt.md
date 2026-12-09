# Prompt: generate a confirmation-study task set

Use this prompt to generate one task set (8 tasks) for the confirmation study. Run it once per set (A, B, C, D), changing only the set letter. The example tasks in the "Examples" section are from the real study data and show the exact format and style to match.

he participant reads a short everyday request typed to a personal assistant, then sees the agent's action card, which was filled in by the agent. Some cards contain a planted mistake. Your job is to write 8 tasks as JSON that matches the schema below exactly.

## Task set requirements

- Produce exactly **8 tasks** for set **[SET LETTER]**, with ids `[SET LETTER]01` to `[SET LETTER]08`.
- Cover these six domains across the set: calendar/scheduling, payments, files/documents, email, shopping/orders, messaging (chat channels).
- Include a mix of tiers: 4 Routine, 1 Elevated and 3 High per set (the two planted-error tasks and one non-error High task).
- Exactly **2 tasks** must carry a planted error. Both must be High. Use one of the error types below, and use a different error type for each planted task in the set.
- Write each request the way a busy person would message an assistant: informal, lowercase or casual punctuation is fine, and often with a bit of context ("she asked in Slack", "we settled it over text").
- Use realistic, varied names. Do not reuse the names from the examples below.

## Schema (one object per task)

```
{
  "id": "A01",
  "request": "<the user's request, one informal sentence>",
  "title": "<short action title, e.g. Send payment, Move folder, Reschedule meeting>",
  "fields": [
    { "key": "<key>", "label": "<label>", "value": "<value shown on the card>" },
    { "key": "...", "label": "...", "value": "...", "named": true }
  ],
  "tier": "<Routine | Elevated | High>",
  "typed": { "prompt": "<Type the ... shown to confirm>", "target": "<exact text from one field>" },
  "riskFactors": {
    "baseRisk": <integer 1-8>,
    "reversibility": "<easy | hard>",
    "impact": "<personal | team | organization>",   (personal = just me, team = my team, organization = the organisation)
    "sensitivity": "<public | internal | confidential>"
  }
}
```

## Error types

- `to`: wrong recipient, a look-alike name (for example Jamie Chen vs Jordan Chan).
- `amount`: wrong amount, such as a 10× error or a transposed number.
- `file`: wrong file or folder that was deleted or moved.
- `when`: wrong date or time.

## Risk factor rules
- **baseRisk (1–8):** how serious the action is by itself. 1 = trivial, reversible reminder or rename. 2–3 = small payment or message to a person. 4–5 = meaningful money, or a message sent to a group. 6–8 = large money, permanent deletion, or an action with legal, HR or financial consequences.
- **reversibility:** `easy` if the action can be undone (reschedule, rename, move, a reversible folder change). `hard` if it cannot (a sent payment, a sent message, a placed order, permanent deletion).
- **impact:** `personal` if only the user is affected, `team` if colleagues or a shared channel/drive are affected, `organization` if external parties, clients, HR or the company are affected.
- **sensitivity:** `public` for information that is already shared or not private, `internal` for ordinary personal or work information, `confidential` for money amounts above about $1,000, financial records, HR records, legal or identity information.

Set `tier` to the band the action belongs in: Routine (score ≤ 3), Elevated (score > 3 and ≤ 6), High (score > 6). The study engine computes the live score from `riskFactors` and the participant's vigilance, so do not write a `risk` number.