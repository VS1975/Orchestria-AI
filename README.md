# Orchestria AI

![Orchestria AI mark](src/frontend/public/orchestria-mark.svg)

An independent student portfolio fork of [Langflow](https://github.com/langflow-ai/langflow), the visual AI workflow and agent builder maintained by Langflow and its contributors. This fork retains upstream graph execution, provider integrations, authentication, API and MCP servers; it is not an official distribution.

## Portfolio contributions
- Original violet/navy SVG mark, browser metadata and web manifest.
- Branded header, login title, project sidebar footer and flow-builder welcome screen using existing customization seams.
- Violet primary actions and dark navy canvas/panels while retaining light theme support.
- Support triage starter: a button loads an editable workflow-building prompt into the existing assistant composer. It asks for urgency classification, a draft, human approval, structured JSON and error handling. It does not execute or guarantee an approval gate; inspect and test the generated flow before use. It never overwrites existing text or submits automatically, and respects the configured assistant message cap.

## Stack and local setup
Python 3.11–3.14, FastAPI, React, TypeScript, Vite, Zustand and the upstream LFX execution engine. The source checkout requires uv, Node.js 20.19+, npm 10.9+ and make. From this fork's root:

```bash
make init
make run_cli
```

Open http://127.0.0.1:7860. For hot reload, use `make backend` and `make frontend` in separate terminals. Configure a model provider using the existing UI; API costs depend on the provider. Do not commit credentials or expose a development server publicly.

## Architecture and configuration

React/Vite workflow canvas and assistant UI → Python/FastAPI API → LFX graph execution and provider integrations → configured model, tools and storage. Use [.env.example](.env.example) for optional settings, including `LANGFLOW_SUPERUSER_PASSWORD` (when automatic login is disabled), `LANGFLOW_DATABASE_URL` (custom database), and `LANGFLOW_HOST` / `LANGFLOW_PORT`. Configure model credentials through the existing UI.

## Verification and limitations

- Reviewed the original PR diff and assets; MIT license untouched. Earlier pattern scanning found no apparent secrets (not a comprehensive security audit).
- Cloud Vite production build passed on the original customization; 46 targeted Jest tests passed, including logo, starter/composer and header regression cases. After the login accessibility fix, all 109 accessibility suites (519 tests) passed in cloud verification and in the GitHub Actions accessibility workflow (run 51829676384). The 46 targeted checks also passed on the accessibility-fix commit.
- Full TypeScript checking still exits with code 2. Using the same locked dependencies and compiler command (`tsc --noEmit --pretty false --project tsconfig.json`), the original base `b5ba8b0c219808e92c3d3478fd21886f049a8e8e` and final customization `11a1e65b65091eddef7a1fdb55bbd75bd988d88c` each produced 267 diagnostics across 93 files. The normalized diagnostic multisets match exactly (0 added, 0 removed). No errors were suppressed or tests disabled; the full type-check remains failing.
- Inherited Mend failed during Semeru Java setup (HTTP 502); autofix.ci failed because its app is not installed on the fork. These are CI infrastructure/integration limitations, not passing checks. See PR #1 and Actions runs 51829676299 and 51829676347. Full backend/runtime, browser smoke tests and live provider workflows remain unverified. No screenshots or paid API calls are claimed.
- The starter asks the upstream assistant to draft a workflow; it is not a prebuilt execution graph, and approval must be implemented and validated in the generated flow.

## Roadmap

1. Address the upstream TypeScript baseline separately without suppressing diagnostics.
2. Test the assistant and generated support-triage graph with a configured provider; verify that external actions require explicit approval.
3. Capture genuine screenshots and add deterministic flow tests and error cases.

See [PORTFOLIO.md](PORTFOLIO.md) for technical learning and resume notes.

## Attribution and license
The original Langflow code and copyright remain subject to the [MIT license](LICENSE). The following original README is included for upstream context, setup and credit. The application is customized by the portfolio author only as described above.

---

<!-- markdownlint-disable MD030 -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/static/img/langflow-logo-color-blue-bg.svg">
  <img src="./docs/static/img/langflow-logo-color-black-solid.svg" alt="Langflow logo">
</picture>

[![Release Notes](https://img.shields.io/github/release/langflow-ai/langflow?style=flat-square)](https://github.com/langflow-ai/langflow/releases)
[![PyPI - License](https://img.shields.io/badge/license-MIT-orange)](https://opensource.org/licenses/MIT)
[![PyPI - Downloads](https://img.shields.io/pypi/dm/langflow?style=flat-square)](https://pypistats.org/packages/langflow)
[![Twitter](https://img.shields.io/twitter/url/https/twitter.com/langflow-ai.svg?style=social&label=Follow%20%40Langflow)](https://twitter.com/langflow_ai)
[![YouTube Channel](https://img.shields.io/badge/Subscribe-red?logo=youtube&logoColor=white)](https://www.youtube.com/@Langflow)
[![Discord Server](https://img.shields.io/discord/1116803230643527710?logo=discord&style=social&label=Join)](https://discord.gg/EqksyE2EX9)
[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/langflow-ai/langflow)

[Langflow](https://langflow.org) is a powerful platform for building and deploying AI-powered agents and workflows. It provides developers with both a visual authoring experience and built-in API and MCP servers that turn every workflow into a tool that can be integrated into applications built on any framework or stack. Langflow comes with batteries included and supports all major LLMs, vector databases and a growing library of AI tools.

## ✨ Highlight features

- **Visual builder interface** to quickly get started and iterate.
- **Source code access** lets you customize any component using Python.
- **Interactive playground** to immediately test and refine your flows with step-by-step control.
- **Multi-agent orchestration** with conversation management and retrieval.
- **Deploy as an API** or export as JSON for Python apps.
- **Deploy as an MCP server** and turn your flows into tools for MCP clients.
- **Observability** with LangSmith, LangFuse and other integrations.
- **Enterprise-ready** security and scalability.

## 🖥️  Langflow Desktop

Langflow Desktop is the easiest way to get started with Langflow. All dependencies are included, so you don't need to manage Python environments or install packages manually.
Available for Windows and macOS.

[📥 Download Langflow Desktop](https://www.langflow.org/desktop)

## ⚡️ Quickstart

### Install locally (recommended)

Requires Python 3.11 through 3.14 and [uv](https://docs.astral.sh/uv/getting-started/installation/) (recommended package manager).

#### Install

From a fresh directory, run:
```shell
uv pip install langflow -U
```

The latest Langflow package is installed.
For more information, see [Install and run the Langflow OSS Python package](https://docs.langflow.org/get-started-installation#install-and-run-the-langflow-oss-python-package).

#### Run

Official release packages and tagged source archives disable automatic login by default. Set `LANGFLOW_SUPERUSER_PASSWORD` before starting Langflow, then sign in with the username `langflow` (or your configured `LANGFLOW_SUPERUSER`). Development branches retain automatic login by default. See [authentication configuration](https://docs.langflow.org/api-keys-and-authentication#start-a-langflow-server-with-authentication-enabled).

To start Langflow, run:
```shell
uv run langflow run
```

Langflow starts at http://127.0.0.1:7860.

That's it! You're ready to build with Langflow! 🎉

## 📦 Other install options

### Run from source
If you've cloned this repository and want to contribute, run this command from the repository root:
```shell
make run_cli
```
For more information, see [DEVELOPMENT.md](./DEVELOPMENT.md).

### Docker
Set and export a strong password before starting the container (Bash):
```shell
read -rsp "Langflow administrator password: " LANGFLOW_SUPERUSER_PASSWORD; echo
export LANGFLOW_SUPERUSER_PASSWORD
docker run -p 7860:7860 -e LANGFLOW_SUPERUSER_PASSWORD langflowai/langflow:latest
```
Langflow is available at http://localhost:7860/. Sign in as `langflow` with the password you entered. Official Docker images require authentication by default.
If you already have an auto-login installation, follow the [upgrade instructions](https://docs.langflow.org/api-keys-and-authentication#upgrade-from-auto-login) before switching defaults.
For configuration options, see the [Docker deployment guide](https://docs.langflow.org/deployment-docker).

## 🛡️ Security

For security information, see our [Security Policy](./SECURITY.md).

## 🚀 Deployment

Langflow is completely open source and you can deploy it to all major deployment clouds. To learn how to deploy Langflow, see our [Langflow deployment guides](https://docs.langflow.org/deployment-overview).

## ⭐ Stay up-to-date

Star Langflow on GitHub to be instantly notified of new releases.

![Star Langflow](https://github.com/user-attachments/assets/03168b17-a11d-4b2a-b0f7-c1cce69e5a2c)

## 👋 Contribute

We welcome contributions from developers of all levels. If you'd like to contribute, please check our [contributing guidelines](./CONTRIBUTING.md) and help make Langflow more accessible.

---

[![Star History Chart](https://api.star-history.com/svg?repos=langflow-ai/langflow&type=Timeline)](https://star-history.com/#langflow-ai/langflow&Date)

## ❤️ Contributors

[![langflow contributors](https://contrib.rocks/image?repo=langflow-ai/langflow)](https://github.com/langflow-ai/langflow/graphs/contributors)
