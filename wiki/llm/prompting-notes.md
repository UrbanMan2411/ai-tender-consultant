# Prompting Notes

**Updated:** 2026-04-16
**Sources:** [src/App.jsx](../../src/App.jsx); [src/lib/search.js](../../src/lib/search.js)

## Current state

The app currently uses local retrieval instead of an external LLM call.
If a model is added later, the prompt should stay narrow and practical.

## Prompt shape

Recommended model behavior:

- answer only from the local knowledge base
- keep the response short
- mention the most relevant law or procedure first
- ask for clarification when the request is ambiguous
- avoid long generic disclaimers

## Good response format

Use a stable structure like:

- direct answer
- why it matches
- legal or procedural anchor
- one next step

## Structured output idea

If an external model is added, a structured output like this would fit well:

- `answer`
- `mood`
- `summary`
- `relatedLaws`
- `needsClarification`

## Related pages

- [Knowledge Base](../product/knowledge-base.md)
- [Evaluation Checklist](evaluation-checklist.md)
- [Workflow Skills](../skills/workflow-skills.md)

