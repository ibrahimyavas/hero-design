# Hero Craft

[Türkçe](README.md) · **English**

A single-purpose skill for AI assistants: it designs, codes and repairs the first screen (hero) of a website, covering layout, headline, picture, entrance animation, phone version and a final check.

Works with Claude, Gemini, ChatGPT and Codex.

![Three heroes made with the skill: a stone hotel, a coffee grinder, a bookkeeping app](docs/trial.webp)

*Three heroes from the trial requests, on desktop and phone. The brands are fictional.*

## What it does

1. Writes the direction, claim, layout and motion in five lines before any code.
2. Builds a still page that already looks finished, and adds motion last.
3. Checks overflow, contrast, the main button on phones and reduced motion before delivery.

## Install

| Where | File |
|---|---|
| Gemini app | [hero-craft-gemini.zip](dist/hero-craft-gemini.zip) |
| ChatGPT | [hero-craft-chatgpt.zip](dist/hero-craft-chatgpt.zip) |
| Claude | [hero-craft-full.zip](dist/hero-craft-full.zip) |
| Gemini CLI, Codex, Claude Code | This repository |

**Gemini app.** On a computer open [gemini.google.com](https://gemini.google.com), then **Customize → Skills → Create → Upload**, and choose the zip. Call it with `/`. Personal accounts, 18 or over; uploading is not available on phones. [Google's help page](https://support.google.com/gemini/answer/17094296)

**ChatGPT.** On the web open [chatgpt.com/plugins](https://chatgpt.com/plugins), choose **Add ZIP file**, then install the plugin and call it with `@`. The option depends on your account and workspace. Business, Enterprise and Edu users can instead upload `hero-craft-gemini.zip` under **Plugins → Skills → Add → Upload from your computer**. [Plugins](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt), [skills](https://help.openai.com/en/articles/20001066)

**Claude.** Upload `hero-craft-full.zip` where you manage your skills.

**Gemini CLI**

```bash
gemini skills install https://github.com/ibrahimyavas/hero-design
```

**Codex** (call it with `$hero-craft`; Gemini CLI reads this folder too)

```bash
git clone https://github.com/ibrahimyavas/hero-design ~/.agents/skills/hero-craft
```

**Claude Code**

```bash
git clone https://github.com/ibrahimyavas/hero-design ~/.claude/skills/hero-craft
```

## Apps and coding agents

The Gemini and ChatGPT packages hold the method, layouts, rules, checklist and plain CSS and JavaScript. They leave out the 24 React heroes ([pictures](contact-sheet.png)) and the script that opens the page in a browser and measures it. In a chat the skill says that nothing was measured and asks for a screenshot. Coding agents give the best results.

## How far it was tested

- Three requests with Claude, with and without the skill: 21 of 21 criteria against 20 of 21. A small difference, for about 31% more tokens.
- The skill was repaired after that trial and has not been compared again.
- The Gemini and ChatGPT packages follow the official upload rules but have not been tried inside those apps yet.
- The measuring script has only run on Windows with Edge.

After changing a file, rebuild the packages with `node scripts/build-packages.mjs`. File list and known faults: [INVENTORY.md](INVENTORY.md).

## Licence

[MIT](LICENSE). Parts adapted from other projects: [THIRD_PARTY_LICENSES.md](kit/THIRD_PARTY_LICENSES.md).
