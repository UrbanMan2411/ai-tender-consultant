# Interaction Model

**Updated:** 2026-04-16
**Sources:** [src/App.jsx](../../src/App.jsx); [src/styles.css](../../src/styles.css)

## State flow

The interaction is a small state machine:

- `idle` - waiting for input
- `thinking` - search is in progress
- `typing` - the answer is revealed character by character
- `result` - a strong match has been found
- `noMatch` - the request needs clarification

## Typewriter behavior

The answer is not revealed all at once.
It is printed into the bubble with a typewriter effect to make the response feel alive.

The cursor is a simple blinking bar, which keeps the motion light and readable.

## Avatar emotions

The avatar changes mood according to the interaction state and query quality.

Observed moods:
- calm
- pondering
- stern
- smile
- wink
- thumbs
- heart

The avatar frame is selected from a 3x3 sprite grid and mapped through background position.

## Mobile layout

The mobile layout keeps two columns for the core scene:
- avatar on the left
- answer bubble on the right

The input bar becomes sticky near the bottom so the user does not lose the typing area on a small screen.

## Related pages

- [Product Overview](overview.md)
- [Knowledge Base](knowledge-base.md)
- [Evaluation Checklist](../llm/evaluation-checklist.md)

