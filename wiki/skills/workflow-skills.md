# Workflow Skills

**Updated:** 2026-04-16

## Installed skills

- [karpathy-llm-wiki](https://skills.sh/astro-han/karpathy-llm-wiki/karpathy-llm-wiki) - wiki structure for raw and compiled knowledge
- [prompt-engineering-patterns](https://skills.sh/wshobson/agents/prompt-engineering-patterns) - prompt design, structured outputs, few-shot patterns
- [llm-evaluation](https://skills.sh/wshobson/agents/llm-evaluation) - testing answer quality and regression handling
- [create-llms](https://skills.sh/github/awesome-copilot/create-llms) - documentation patterns for LLM-facing projects

## How they fit this project

- Use `karpathy-llm-wiki` for the wiki structure and growth model
- Use `prompt-engineering-patterns` when an external model or structured prompt layer is introduced
- Use `llm-evaluation` when checking answer quality, edge cases, and regressions
- Use `create-llms` when generating or maintaining LLM-oriented project documentation

## Practical note

For this project, the safest workflow is:

1. keep the local retrieval layer as the source of truth
2. document the product behavior in the wiki
3. add model prompts only after the retrieval behavior is stable

## Related pages

- [Product Overview](../product/overview.md)
- [Prompting Notes](../llm/prompting-notes.md)
- [Evaluation Checklist](../llm/evaluation-checklist.md)

