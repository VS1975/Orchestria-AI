# Orchestria AI — portfolio notes

**Problem:** Designing repetitive AI-assisted support workflows requires coordination of prompts, routing and review. **Purpose:** An attributed Langflow fork with a support-triage workflow-building starter.

## Technology and architecture

React, TypeScript, Vite and Zustand frontend → Python/FastAPI services → LFX graph execution → model/API/tool integrations and persistence. Visual editing, execution, provider support, authentication and API/MCP services are inherited upstream.

## Actual contributions

- Violet/navy design tokens, custom original SVG, metadata and interface branding using upstream customization seams.
- Editable support-triage assistant starter with existing-text and configured-length protection; does not submit automatically.
- Corrected logo test mocks and added component regression cases; documented setup and limitations.

## Verification and limitations

Previous SVG/manifest checks passed. Six isolated assertions of extracted starter logic with simulated state passed. React/Jest component tests were added but not executed. No full frontend build, type-check, lint, backend, visual smoke test or screenshots. The original PR head had no recorded CI runs; cloud source checkout failed with a certificate-chain error. A configured model provider is needed for assistant execution. Human approval and error handling are instructions, not implemented enforcement in a flow. No paid APIs used.

## Interview questions

1. **How does a graph workflow execute?** Nodes represent operations; edges carry data/dependencies; the runtime resolves dependencies and runs nodes.
2. **What does Zustand handle?** Shared frontend state such as workflow editing, selection and UI settings.
3. **Why require human review?** To validate proposed outputs before consequential external actions; an actual gate must be enforced by the workflow.
4. **What does the starter do?** Fills the assistant text field, respects existing text and length constraints and leaves submission to the user.
5. **How would you test this workflow?** Use fixtures and mocked models, verify routing and structured output, and test that unapproved actions cannot execute.

## Resume-ready bullets

- Customized MIT-licensed Langflow with a violet/navy React/TypeScript interface and original SVG branding.
- Added a support-triage assistant prompt starter with composer safeguards, using the existing workflow-generation pipeline.
- Added component regression cases and verified six isolated starter assertions; documented unverified build and runtime checks.

Upstream: [langflow-ai/langflow](https://github.com/langflow-ai/langflow). See [LICENSE](LICENSE).
