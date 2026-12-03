---
title: 'So I Made an AI Build My Brand Identity'
description: 'How an agent became a branding partner, and why the real leverage is giving cash-strapped founders a way to work in territory they do not know.'
publishedAt: 2026-12-07
author: Vishal Shanbhag
tags:
  - ai
  - branding
  - agents
  - coding-agent
  - founders
  - identity
draft: false
featured: false
locale: en
reviewed: true
ai_assisted: true
human_reviewed: true
---

# So I Made an AI Build My Brand Identity

These days, most programmers (and some non-programmers) are using agentic programming solutions like Claude Code and Codex. I think of these solutions as one thinks of a Handyman. Asking a coding agent to build an application is like bringing in a handyman to do the interiors of your whole house. He can be carpenter one day, electrician next, plumber and painter to finish it all.

However, many of us are still talking to AI chat solutions the same way people used to search for stuff on search engines like Google back in the year 2022. I.e., just asking questions. If you are one of those paying for AI subscriptions and only asking questions, you are literally paying the handyman for the whole month when your only ask is to change a light bulb. In my opinion, we should be doing more. Like at least get that person to help with more jobs, like installing the Christmas decorations.

In my case, the Christmas decoration version was that I needed a brand identity. Purpose, values, voice, palette, typography, a logo direction. I am, to put it mildly, aesthetically challenged. I can tell you when a colour feels wrong, but not why or what other colour would feel right. The usual route: hire a designer, brief them, wait weeks, get something back, ask for revisions, and hope that they get it right.

This time instead, I sat down with an agent and walked out with a complete identity over a few hours of conversation. This article is the log of lessons learned. You can see the result at [weshall.build](https://weshall.build/).

---

## The Unknown Territory

Founders feel this first. Brand, positioning, a logo, a website. If one is not from a marketing or design background, this feels like unknown territory. Yet, all of it sits on the critical path. One cannot ship the product without a name people remember, and one cannot explain the company without words one believes.

The conventional answer is to hire someone. For a one-time job, that is its own project. Find the person, check they are any good, explain the business twice, agree a price, wait for the first draft, chase the second, then settle for the best fit. The coordination takes longer than the work. For a founder wanting to move fast, the cash fee is the visible cost. The weeks of coordination are the pain.

Using an AI agent suddenly offers alternatives. One can hand it a task in territory you do not know and stay in the loop without needing to become an expert overnight. It does not happen in one prompt, though. With some effort, conversation, constraints, and iterations, the same tool goes from writing code to designing a brand, and from there into a website. Suddenly, unfamiliar territory becomes approachable for people who cannot justify a specialist yet.

---

## The Grill Me Skill

When I started this, I asked the AI to ask me questions. Lots of them, and awkward ones too. This is now packaged as a reusable branding skill.

Who is this for, specifically? "CTOs at regulated fintechs" is a different answer from "developers". What pain are you solving, what outcome do you promise, and what makes your approach different? Which brands do you admire, and which ones make you wince? Are there symbols, cultural, religious, or personal, that resonate?

To be honest, my base setting is:

I am a programmer, and I build software solutions

Many of the questions were met with I don't know as an answer. But to an agent, even "I don't know" is data; it tells the agent where to push next.

Then it grills the gut reactions. When you say "not convinced", it asks what is actually wrong. Feels unbalanced. Too trendy. Wrong personality. If you cannot articulate it, the option goes into the maybe pile and comes back later.

The constraints get written down the moment they surface, so every iteration re-applies them mechanically. No hex codes in conversation, because humans do not speak hex: colours get described, then rendered. Logo options pass gates before anyone gets attached: 16px favicon, memorability, no existing common meaning, trademark check, light and dark mode, and fit with the personality.

The skill then carries the result forward through guidelines, messaging, copy examples, and asset specs. In effect, the agent is not guessing at your taste. It is running a process you can inspect. The public of the skill is now available version is at [weshall.build/skills/branding/SKILL.md](https://weshall.build/skills/branding/SKILL.md).

---

## The Insight: Show Me

Branding is a visual medium. One cannot choose between two shades of blue by reading hex codes. One cannot judge a logo from a paragraph describing it. We humans need to see it. A logo evokes emotions, and we need to feel it.

Agents work natively in code. Text and code are their medium. The trick is to make the code present the preview. In other words, I asked the agent to "Show me" what they were describing.

The agent is capable of rendering options as HTML buttons or inline SVGs inside a markdown file: filled and outlined, on light and dark backgrounds, as a link and as a CTA. Then open the file and react.

That is the bridge. The agent builds in the thing it speaks; the human evaluates in the thing they can see. Ask it to show you what it built not as code, but as visuals you can see.

The loop is simple:

1. Agent renders options as HTML or SVG in a markdown file.
2. You open it, look, react.
3. You say what does not work.
4. Agent eliminates, refines, generates new options.
5. Repeat.

---

## The Filter

The hard part was not choosing the colour. It was how logo exploration turned into a Filter.

The agent created 25 concepts across 6 rounds, and we ended with one pick and one backup. Each filter killed something specific. The marks below are the actual snippets from the preview file:

- **16px favicon** — <svg width="22" height="22" viewBox="0 0 44 44" fill="none" aria-hidden="true"><path d="M8 36L8 10H34" stroke="#C2684A" stroke-width="4" stroke-linecap="square"/><path d="M14 36L14 16H34" stroke="#C2684A" stroke-width="2" stroke-linecap="square" opacity="0.5"/></svg> Rising Corner: the two L-lines blurred into one. <svg width="22" height="22" viewBox="0 0 44 44" fill="none" aria-hidden="true"><path d="M8 34L20 34L20 24L30 24L30 14L38 14" stroke="#C2684A" stroke-width="5" stroke-linecap="square" stroke-linejoin="miter"/></svg> Step Ascent: three small steps became a blob.
- **Memorability** — <svg width="22" height="22" viewBox="0 0 44 44" fill="none" aria-hidden="true"><rect x="8" y="10" width="28" height="6" rx="2" fill="#C2684A"/><rect x="14" y="28" width="22" height="6" rx="2" fill="#C2684A"/></svg> Offset Bars: too abstract, unclear what the viewer should see.
- **No pre-existing meaning** — <svg width="22" height="22" viewBox="0 0 44 44" fill="none" aria-hidden="true"><path d="M10 8L32 22L10 36" stroke="#C2684A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg> `>` read as "next" in every UI. <svg width="22" height="22" viewBox="0 0 44 44" fill="none" aria-hidden="true"><path d="M12 8L36 22L12 36Z" fill="#C2684A"/></svg> A filled triangle read as "play". <svg width="22" height="22" viewBox="0 0 44 44" fill="none" aria-hidden="true"><path d="M18 6H10V38H18" stroke="#C2684A" stroke-width="7" stroke-linecap="square"/></svg> A T-shape read as a road sign.
- **Fits the brand** — <svg width="22" height="22" viewBox="0 0 44 44" fill="none" aria-hidden="true"><path d="M12 8H8V14" stroke="#C2684A" stroke-width="5" stroke-linecap="square"/><path d="M32 8H36V14" stroke="#C2684A" stroke-width="5" stroke-linecap="square"/><path d="M12 36H8V30" stroke="#C2684A" stroke-width="5" stroke-linecap="square"/><path d="M32 36H36V30" stroke="#C2684A" stroke-width="5" stroke-linecap="square"/></svg> The corner frame was too busy for a calm brand. <svg width="22" height="22" viewBox="0 0 44 44" fill="none" aria-hidden="true"><path d="M18 6H10V38H18" stroke="#C2684A" stroke-width="7" stroke-linecap="square"/></svg> A single bracket looked incomplete.
- **Likely a known design** — <svg width="22" height="22" viewBox="0 0 44 44" fill="none" aria-hidden="true"><path d="M8 30L20 10L38 34" stroke="#C2684A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg> The swoosh sat too close to familiar marks. We dropped it rather than argue about it.

The constraints were part of the instructions, so every round re-applied them. We discarded many options very objectively.

But the mechanical filter is not the whole story. The decisive vote came from someone outside the conversation: my wife. I showed her five shortlisted candidates. She didn't like any of them. Instead, she picked something the filter had thrown out.

That human filter carries context the filters never ask about. It was the underlying emotion, the reaction that the logo evokes. So, I asked for directions rooted in Hindu iconography. What came out was inspiration from Om, Ganesha, the Bindu. The options were culturally specific, technically sound, and emotionally resonant, yet they passed all the mechanical filters.

The later picks:

- **Inverted Om Arc** — <svg width="22" height="22" viewBox="0 0 44 44" fill="none" aria-hidden="true"><path d="M8 32 Q22 8 36 32" stroke="#C2684A" stroke-width="8" fill="none" stroke-linecap="round"/></svg>
- **Ganesha Trunk** — <svg width="22" height="22" viewBox="0 0 44 44" fill="none" aria-hidden="true"><path d="M12 8V28L32 34" stroke="#C2684A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>
- **Bindu Stone** — <svg width="22" height="22" viewBox="0 0 44 44" fill="none" aria-hidden="true"><rect x="6" y="34" width="32" height="6" rx="1" fill="#C2684A"/><rect x="14" y="14" width="16" height="16" rx="2" fill="#C2684A"/></svg>

Constraints are a floor, but they do not offer a creative solution. Without that creative eye, the strongest option would never have existed.

The Bindu idea won. It was rooted in Hindu iconography, yet was modern enough to go with my brand wording of We Shall Build. The way it showed was like a cross-section of a foundation stone on a slab. It is how most build projects start. With a foundation stone.

We ran it through the filters, and it passed, and it won. The mechanical filter catches technical failures. The human filter catches what resonates.

---

## Where else this works

Brand identity is not the only territory where this works. The pattern fits any task with these characteristics:

1. You need to see options in context to decide. A rendered preview beats a description.
2. The decision depends on known constraints. Our colour selection brought up many colour palettes, but dark mode killed half of them immediately.
3. You want iteration speed. With an AI agent and the kill in place, say "warmer" and see the result in seconds.
4. The output is structured. A brand identity is a document, not a feeling. Once articulated, it is machine-readable and version-controlled.
5. The document structure is itself reusable. All options, a decision log, then deep stories for the top five: reference, reasoning, recommendations. That structure generalises to many other areas of operation.
6. The boring parts of otherwise creative work. Any work where the thinking matters more than the typing.

For founders bootstrapping their way to creating a startup, the budget is always shoestring. This process gets you further along the way. However, hiring a professional is still worth the price. This is for the DIY case, or for a fast prototype before an expert is brought into the room.

---

## The Learning

A coding agent is more useful because it renders thought, not just because it generates code. Point it at work you do not know how to do, and it stops being a typing accelerator and becomes a pathfinder across unfamiliar ground.
