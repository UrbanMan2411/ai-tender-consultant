# Product Overview

**Updated:** 2026-04-16
**Sources:** [src/App.jsx](../../src/App.jsx); [src/styles.css](../../src/styles.css); [src/data/knowledgeBase.js](../../src/data/knowledgeBase.js); [src/lib/search.js](../../src/lib/search.js)

## What this product is

This is a one-screen React product for a tender and procurement consultant.
The left side shows an AI avatar, the right side shows a response bubble, and the bottom area is the input surface.

The product is intentionally compact:
- no technical dashboards
- no extra analytics blocks
- no scrolling on the main desktop composition
- sticky input on mobile

## Core promise

The user asks a question about procurement, tenders, or disputes.
The app looks up the answer in a local knowledge base and returns a short, conversational explanation.

## Visual structure

- Left: avatar cutout with emotion states
- Right: speech bubble with typewriter response
- Bottom: question input and submit button

## Product rules

- Keep the main screen calm and readable
- Keep the avatar visually dominant
- Keep the response short and conversational
- Use local data first
- Change avatar emotion according to the answer state

## Related pages

- [Interaction Model](interaction-model.md)
- [Knowledge Base](knowledge-base.md)
- [Prompting Notes](../llm/prompting-notes.md)

