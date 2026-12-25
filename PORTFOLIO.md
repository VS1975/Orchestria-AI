# Orchestria AI — portfolio notes

**Problem:** Designing repetitive AI-assisted support workflows requires coordination of prompts, routing and review. **Purpose:** An attributed Langflow fork with a support-triage workflow-building starter.

## Technology and architecture

React, TypeScript, Vite and Zustand frontend → Python/FastAPI services → LFX graph execution → model/API/tool integrations and persistence. Visual editing, execution, provider support, authentication and API/MCP services are inherited upstream.

## Actual contributions

- Violet/navy design tokens, custom original SVG, metadata and interface branding using upstream customization seams.
- Editable support-triage assistant starter with existing-text and configured-length protection; does not submit automatically.
- Corrected logo test mocks and added component regression cases; documented setup and limitations.

## Verification and limitations

Cloud Vite production build passed on the original customization; 46 targeted Jest tests and 519/519 accessibility tests (109 suites) passed. The accessibility-fix commit `11a1e65b65091eddef7a1fdb55bbd75bd988d88c` passed the targeted tests and GitHub accessibility workflow (run 51829676384). The full TypeScript check remains failing (exit 2): exact original base `b5ba8b0c219808e92c3d3478fd21886f049a8e8e` and final customization each report 267 diagnostics across 93 files, matching after checkout-path normalization (0 added/removed). No diagnostics were suppressed. Inherited Mend Java setup failed with HTTP 502 and autofix.ci requires an uninstalled app. Full runtime, live model execution, browser smoke tests and visual screenshots remain unverified. Human approval and error handling are prompt instructions, not implemented workflow enforcement. No paid APIs were used.

## Interview questions

1. **How does a graph workflow execute?** Nodes represent operations; edges carry data/dependencies; the runtime resolves dependencies and runs nodes.
2. **What does Zustand handle?** Shared frontend state such as workflow editing, selection and UI settings.
3. **Why require human review?** To validate proposed outputs before consequential external actions; an actual gate must be enforced by the workflow.
4. **What does the starter do?** Fills the assistant text field, respects existing text and length constraints and leaves submission to the user.
5. **How would you test this workflow?** Use fixtures and mocked models, verify routing and structured output, and test that unapproved actions cannot execute.

## Resume-ready bullets

- Customized MIT-licensed Langflow with a violet/navy React/TypeScript interface and original SVG branding.
- Added a support-triage assistant prompt starter with composer safeguards, using the existing workflow-generation pipeline.
- Added regression cases and corrected login accessibility naming; verified targeted and full accessibility tests and documented inherited TypeScript limitations.

Upstream: [langflow-ai/langflow](https://github.com/langflow-ai/langflow). See [LICENSE](LICENSE).
