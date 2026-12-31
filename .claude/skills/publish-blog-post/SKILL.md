---
name: publish-blog-post
description: Write and publish a blog post to the NeuraFlow website (neuraflow.tech). Use when asked to write, draft, publish, or schedule a blog post or article for the site.
---

# Publish a NeuraFlow blog post

Posts are Markdown files in `src/content/blog/`. They are bundled at build time; pushing to `main` triggers a Netlify deploy, and the post goes live on the homepage Blog section and at `/#/blog/<slug>`.

## 1. Write the file

Path: `src/content/blog/YYYY-MM-DD-short-kebab-slug.md`. The filename (without `.md`) is the URL slug, so use only lowercase letters, digits and hyphens.

```markdown
---
title: Post title (plain text, one line)
date: YYYY-MM-DD
excerpt: One or two sentences shown on cards and under the title.
author: NeuraFlow
tags: [AI Agents, Automation]
cover: /blog/<slug>.jpg
draft: false
---

Body in Markdown. Start with an intro paragraph, then use ## and ### headings.
```

- `title`, `date`, `excerpt` are required. `cover` is optional; if used, put the image in `public/blog/` and reference it as `/blog/<file>`. Do not hotlink images from other sites.
- `draft: true` keeps the post out of the site.
- Frontmatter values are single-line. Do not put a line break inside a value.
- Colons and quotes inside a value are fine. If a value starts with a quote mark, wrap the whole value in the other quote type, e.g. `title: '"Not a Chatbot": What Founders Mean'`.
- Do not use an `# H1` in the body; the title is rendered as the H1.
- Never overwrite an existing post file unless asked to edit that post.

## 2. Voice

Audience: soloprenuers and brand owners. Brand themes: buying back time, AI agents, growth infrastructure, owned leads, attention, sales systems. Direct, confident, practical. 600–1200 words unless told otherwise. End with a short line tying back to what NeuraFlow installs. Don't invent client names, statistics or testimonials.

## 3. Verify and publish

```bash
npm run build
git checkout main && git pull --ff-only
git add src/content/blog/<file>.md public/blog/   # only the files for this post
git commit -m "blog: <title>"
git push origin main
```

If the build fails, fix the post and rebuild; don't push a failing build. If running unattended (scheduled task), commit and push without asking. If running interactively, show the draft and confirm before pushing.
