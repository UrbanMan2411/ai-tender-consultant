# Evaluation Checklist

**Updated:** 2026-04-16
**Sources:** [src/App.jsx](../../src/App.jsx); [src/data/knowledgeBase.js](../../src/data/knowledgeBase.js); [src/lib/search.js](../../src/lib/search.js)

## Functional checks

- empty input returns a clear prompt to уточнить запрос
- 44-ФЗ queries return the right legal anchor
- 223-ФЗ queries mention the corporate procurement context
- complaint queries trigger the FAS / appeal focus
- auction queries mention the procedure path
- security queries mention the guarantee or collateral path
- GOZ queries mention the special regime

## UI checks

- avatar stays fully visible on all frames
- bubble remains attached to the avatar visually
- typewriter does not jump layout
- input is reachable on small screens
- sticky input does not hide the bubble content

## Quality checks

- answer is concise and specific
- the system avoids overexplaining
- the avatar mood matches the result state
- the response feels like a consultant, not a general-purpose bot

## Regression risks

- over-tight avatar crop
- mobile input crowding
- overly long answers in the bubble
- confusing state transitions between thinking and typing

## Related pages

- [Interaction Model](../product/interaction-model.md)
- [Knowledge Base](../product/knowledge-base.md)
- [Prompting Notes](prompting-notes.md)

