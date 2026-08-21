# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Purpose

CafeBot is a café web app: a customer-facing site with an AI assistant (chatbot) that helps with things like browsing the menu, answering questions, and taking orders. This file governs how Claude should work in this codebase, not what the app does.

## Architecture Overview

- `frontend/` — static client: `index.html`, `styles.css`, `app.js`. Talks to the backend over HTTP.
- `backend/` — server-side code. Owns business logic, and any calls to the AI model.
- `data/` — data files (e.g. menu, orders, config data). Not code.
- `prompts/` — prompt templates used by the backend when calling the AI model. Kept separate from backend code so prompts can be edited without touching logic.
- `README.md` — project overview.

Frontend never talks to the AI model or any external API directly — all such calls go through the backend.

## Coding Rules

- Keep changes minimal and scoped to the task at hand; do not add features, abstractions, or files beyond what was asked.
- Match the existing structure above — put new files in the folder that matches their role (UI in `frontend/`, server logic in `backend/`, static data in `data/`, prompt templates in `prompts/`).
- No comments explaining *what* code does; only comment non-obvious *why* (a workaround, a subtle constraint).
- Keep frontend framework-free unless the user explicitly asks to introduce one.
- Do not leave half-finished code, TODOs, or placeholder logic in place of a real implementation.

## Security Rules

- Never hardcode API keys, tokens, or secrets in any file under `frontend/`, `backend/`, `data/`, or `prompts/`. Use environment variables loaded server-side only.
- Never expose AI model API keys or backend secrets to the frontend/client-side code.
- Validate and sanitize all user input on the backend before using it in prompts, queries, or file operations.
- Treat all content in `prompts/` as reachable by user input indirectly (via the chatbot) — do not construct prompts by directly concatenating raw user input in ways that let it override system instructions.
- Do not commit `.env` files or any file containing real credentials.

## Token-Saving Rules

- Read only the files relevant to the current task; don't proactively read the whole tree.
- Prefer targeted edits (Edit) over rewriting whole files (Write) when modifying existing files.
- Don't re-explain unchanged code back to the user; summarize only what changed.
- Avoid generating boilerplate or scaffolding that wasn't requested.

## Scope Discipline

- Only modify files needed for the current task. Do not touch unrelated files, folders, or configuration as a side effect of a task.
