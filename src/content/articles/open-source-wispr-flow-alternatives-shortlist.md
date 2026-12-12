---
title: 'Wispr Flow Alternatives: Open Source, On-Device Audio, Local Model.'
seoTitle: 'Wispr Alternatives: On-Device, Open Source'
description: 'Which open-source app replaces Wispr Flow? Seven candidates pass the bar: an OSI-open licence, an installable app, its own website, 2,000 stars, on-device audio. The requirements and the seven shortlisted for hands-on testing.'
publishedAt: 2026-12-10
author: Vishal Shanbhag
tags: [dictation, open-source, speech-to-text, whisper, wispr-flow, tech-selection]
status: published
archetypes: [tech-selection]
draft: false
featured: true
locale: en
visibility: public
image: ./wispr-shortlist-five-filters.png
imageAlt: 'AI-generated data graphic: twenty-plus candidates pass through five shortlist filters and come out as seven tools'
imageProvenance:
  kind: ai-generated
  disclosure: AI-generated data graphic based on real data from the article and GitHub API counts read 9–10 December 2026
  system: OpenMausBot (HTML/CSS rendered with Playwright)
  systemVersion: '2026-12-12'
  createdOn: 2026-12-12
  prompt: |
    Sixteen-by-nine editorial data graphic on warm off-white. Five labelled filter
    cards — OSI licence, installable app, own website, 2,000 stars, audio on machine —
    between a twenty-plus candidate block and a seven shortlisted block. Caption:
    AI-generated graphic based on real data.
reviewed: true
ai_assisted: true
human_reviewed: true
origin: factory_weshall_build
---

## Requirements, audience, and measurable criteria

We searched for Wispr Flow alternatives in the open-source software world, and seven open-source dictation apps pass the bar: an OSI-approved licence, an installable app, a site of their own, 2,000 GitHub stars, and audio that stays on your machine. That is the shortlist, and the app that triggered this search is not the one with the most stars.

I type fast, so dictation has not really been much of a bother, but these days I see several people using it. So it was too much to pass up as not for me. [Wispr Flow](https://wisprflow.ai/) was suggested to me by a few people. However, as a firm believer in open-source software, I didn't want to sign up without first checking the alternatives.

So I was looking for an app that properly understands my voice when I dictate. I have already tried the built-in dictation tool on Mac, and it doesn't handle my Indian English Mumbai accent well. I also tested Superwhisper that came built in with Omarchy Linux, and I had to speak slowly with less of an accent for it to work.

Up until last year, I found that most language models on hardware had a bias for American or British accents. The Indian accent is actually not one accent but several different and diverse sets of accents depending on which region of India one grew up in.

With the arrival of the [Whisper](https://openai.com/index/whisper/) models, I think the possibility of running speech-to-text locally using something open source became real. I was tinkering with some code on and off, but recently I saw an announcement from OpenCode about their tool [Hex](https://anoma.ly/hex/). Their teaser animation was compelling, so it was time to dive in. My test drive of Hex is in a companion article, but in this one we look at all the alternatives worth consideration.

## The Seven Alternatives, measured

These days, building tools is so easy that almost any software has multiple open-source alternatives.

So here are our picks, with numbers counted from the GitHub API on 9 December 2026. Websites checked live on 10 December:

| Project                                                | Stars  | Contributors | Open issues | Licence  | Last push  | Site                                                     |
| ------------------------------------------------------ | ------ | ------------ | ----------- | -------- | ---------- | -------------------------------------------------------- |
| [Handy](https://github.com/cjpais/Handy)               | 41,975 | 196          | 167         | MIT      | 2026-12-09 | [handy.computer](https://handy.computer)                 |
| [FluidVoice](https://github.com/altic-dev/FluidVoice)  | 13,522 | 58           | 139         | GPL-3.0  | 2026-12-09 | [fluidvoice.com](https://www.fluidvoice.com)             |
| [OpenWhispr](https://github.com/OpenWhispr/openwhispr) | 12,924 | 130          | 519         | MIT      | 2026-12-09 | [openwhispr.com](https://openwhispr.com)                 |
| [Hex](https://github.com/anomalyco/hex)                | 10,137 | 29           | 577         | MIT      | 2026-12-09 | [anoma.ly/hex](https://anoma.ly/hex)                     |
| [VoiceInk](https://github.com/beingpax/VoiceInk)       | 7,320  | 49           | 183         | GPL-3.0  | 2026-12-08 | [tryvoiceink.com](https://tryvoiceink.com)               |
| [openless](https://github.com/Open-Less/openless)      | 4,254  | 70           | 89          | AGPL-3.0 | 2026-12-09 | [openless.top](https://openless.top)                     |
| [FreeFlow](https://github.com/zachlatta/freeflow)      | 3,203  | 18           | 73          | MIT      | 2026-12-07 | [freeflow.zachlatta.com](https://freeflow.zachlatta.com) |

None of these counts in themselves give any real information, but they tell you which tools have a serious following and interest among the software builders and tinkerers.

![Seven open-source dictation tools by GitHub stars, with Handy the most popular right now](./wispr-shortlist-stars.png)

## The Filter Criteria

When I first tasked my AI agent to research options, it came back with 20-odd projects. Testing so many is a bit too much, so I had to do some shortlisting. Wispr's [data controls page](https://wisprflow.ai/data-controls) says: **"Transcription always occurs on the cloud."** That is, of course, a valid choice if you want a no-brainer setup. However, if the audio being recorded is sensitive, you probably don't want that.

So we applied five filters that brought that list down to seven:

1. **Open Source licence.** A licence on the [OSI-approved](https://opensource.org/licenses) list that permits commercial use and embedding.
2. **Installable app.** A downloadable, installable app that runs on users' machines without needing an IT admin.
3. **Own website.** A live page on the project's own domain. Usually this signals that the builders are serious about their product.
4. **2,000 stars.** GitHub API star count of 2,000 or more, counted 9 December 2026. Source: the GitHub API.
5. **Audio on the machine.** The product's README, docs, or privacy policy confirms that the speech-to-text engine can run on the end user's machine.

## Usability and Data Privacy

Then there are a few other criteria around usability and data privacy:

1. **The Single Key usage.** Hold a key, speak, release; text appears in whatever field has the cursor, while you speak or immediately after. This is the pass bar, and it excludes many of the search results that "dictation" returns on GitHub: file transcribers (Buzz, MacWhisper), engines with no interface (whisper.cpp, faster-whisper), and anything that is a script or a CLI rather than a product you install (whisper-writer, PipeVoice). What we want is an app we double-click, with the same on Windows and Linux, likely do some initial setting and then we are ready to go.
2. **On-device Transcription.** Every tool in this segment seems to follow the same two-stage machine: an open-weight audio model (Whisper, Parakeet, Qwen3-ASR) turns speech into text, then an LLM polishes it. Ideally, both stages must run locally, but LLMs might not run well on consumer hardware, so at least Stage one must run on my machine. Stage two may be cloud, but it must be your choice: a local model, your own API key, or opt-in cloud
3. **No meter.** No account, no word cap, no subscription. Wispr's free plan stops at [a word limit that is reset every week](https://docs.wisprflow.ai/articles/4760791189-free-tier-weekly-word-cap-and-bonus-words-remove-desktop-trial-experiment); we do not want that.

## The Features we expect

The criteria, usability and privacy questions act as the primary filters. However, to be a truly competitive product, we compare fourteen key features that Wispr Flow offers and an open-source replacement has to match. They are requirements to help make an objective choice. We have not yet scored any candidate solution against them here. The hands-on tests that follow should apply on top of these checks against every solution that passed the shortlisting criteria.

1. Hotkey push-to-talk or toggle, into any app
2. On-device transcription that survives Wi-Fi being off
3. A post-processing polish step with a choice of AI model (local, your key, cloud)
4. Custom vocabulary that learns names and jargon
5. Snippets: spoken shortcuts to fixed text
6. App-aware formatting, formal in mail, casual in chat
7. Multiple languages supported.
8. Mobile companion for the phone
9. Meeting capture with no bot in the call, plus notes
10. File transcription
11. No account and no word cap
12. CLI, API or MCP surface for automation
13. History that shows the raw transcript against the final text
14. Data controls you can read: what leaves, what is retained, what trains

## The audience

Four buyers, one filter:

- **A · privacy-bound practitioner.** Client work under NDA, regulated data, EU residency. Audio leaving the machine is the disqualifier, so stage one is the whole question.
- **B · the Linux user.** Wispr ships Mac, Windows, iPhone and Android.
- **C · subscription-averse.** Has paid for dictation before, noticed the bill renewing, and wants the same loop for the price of electricity.
- **D · the automator.** Wants dictation as a component: a CLI, an API, an MCP server, a transform stage, rather than an app with opinions.
  All four share the five shortlist criteria above: an OSI-approved licence, an installable app, a website of its own, 2,000 stars, and audio on the machine. What separates them is platform, polish appetite, and whether they're actively improved and maintained.

## Why each one is in

- **Handy** (MIT, Mac/Windows/Linux). Three times the stars of the next entry, free with no tier, one job done offline. The default to beat.
- **FluidVoice** (GPL-3.0, macOS with Windows and iOS in test flight). Claims both stages on the machine: on-device speech recognition plus its own trained enhancement model.
- **OpenWhispr** (MIT, Mac/Windows/Linux). The closest Wispr shape: meetings, notes, and cloud models behind your own key.
- **Hex** (MIT, Mac/Windows/Linux). The one with a programmable output stage, and the one that triggered this exploration. The test drive notes are in a [companion article](https://weshall.build/en/blog/test-driving-hex-first-impressions/), also published in this release.
- **VoiceInk** (GPL-3.0, macOS and iPhone). Polish as an app at a one-time price; local by default, and its cloud step sends text rather than audio.
- **openless** (AGPL-3.0, macOS and Windows). The most direct clone of Wispr's pitch in the field, with an AGPL flag worth reading before you embed it.
- **FreeFlow** (MIT, macOS). Names Wispr Flow in its first line, ships a DMG, and is new and fast-moving.

## Method

1. Candidates come from GitHub's dictation topic at 500 stars or above whose description claims live dictation, plus projects named in published roundups.
2. The five product filters are then applied: all checked using the GitHub page or website of the said app.
3. A 2,000-star floor as the dev community's measure of what people actually use, and audio that stays on the machine. Counts come from the GitHub API on 9 December 2026: stars, contributors, open issues (pull requests included), last push, licence detection, with licence files read.
4. Feature claims come from primary sources: Wispr's [data controls](https://wisprflow.ai/data-controls) and [pricing](https://wisprflow.ai/pricing) pages, Superwhisper's [plans documentation](https://superwhisper.com/docs/billing/plans.md), and each project's own README and licence.
5. Once candidates pass the bar, I'll do test runs which include using the said software for dictating the experience. Of course, if dictation fails, I'll add some carefully selected phrases in my typed notes to express my disappointment.

## What follows

The top three get their own article, hands-on evidence first, against one fixed protocol: the same three languages for testing clips (German, English, Hindi), the same rewrite prompt, latency read from logs rather than stopwatches, a Wi-Fi-off dictation to prove stage one, and one meeting or video recorded end to end. The [Hex test drive](https://weshall.build/en/blog/test-driving-hex-first-impressions/) is the first pass in that series and already holds the raw-against-final history the rest of the field has to match. The full scorecard, every question against every tool with a source per cell, follows after the seven are tested.

## Run It Against Your Own Requirements

This specification used public sources and my machine: macOS first, dictation in English, German and Hindi, audio that never leaves the machine, an app I install rather than a script I maintain, and a rewrite whose model I choose. But as the popular phrase in software development goes, "It works on my machine" does not mean it works for you. Your choices will differ in the details that decide the purchase: your compliance needs, your platforms, your appetite for a hotkey tool versus an always-on Mic, and whoever on your side keeps the thing running.

I hope you found this article useful, and if there are other tool selection reports you want to run, then at weshall.build, we run a sprint and provide [Tech-Selection Report](https://weshall.build/contact) with the scorecard you would otherwise have to build yourself.

[**Let's talk**](https://weshall.build/contact)
