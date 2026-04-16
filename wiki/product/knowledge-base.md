# Knowledge Base

**Updated:** 2026-04-16
**Sources:** [src/data/knowledgeBase.js](../../src/data/knowledgeBase.js); [src/lib/search.js](../../src/lib/search.js)

## Coverage

The local knowledge base is focused on procurement and tender work:

- 44-ФЗ
- 223-ФЗ
- 135-ФЗ
- 275-ФЗ
- practical procedure guides

## Guide topics

- electronic auction
- complaint and appeal
- security of application and contract performance

## Search logic

The search layer uses lightweight text matching:

- normalize text
- remove punctuation and common stopwords
- score documents by label, keywords, title, summary, and scope
- boost exact or near-exact matches
- add focus notes for important legal patterns

## Response assembly

The answer builder does three things:

1. picks the strongest match
2. adds a short explanation of why it matched
3. suggests the next clarification when needed

## Why this matters

The product is not trying to be a general chatbot.
It is trying to be a reliable consultant for a narrow legal and procedural domain.

That narrow scope is what keeps answers sharper and the UI simpler.

## Related pages

- [Product Overview](overview.md)
- [Interaction Model](interaction-model.md)
- [Workflow Skills](../skills/workflow-skills.md)

