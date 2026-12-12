---
title: 'Test Driving Hex – First Impressions'
description: 'Two sessions with Hex 3.4.0 and 3.5.2: on-device transcription, a two-second AI rewrite, and a prompt that kept translating my Hindi. One model now dictates English, German and Hindi, and where Wispr Flow and Superwhisper differ.'
publishedAt: 2026-12-11
author: Vishal Shanbhag
status: published
tags: [dictation, open-source, speech-to-text, whisper, hex, ai-agent, tech-selection]
archetypes: [tech-selection]
draft: false
featured: false
locale: en
visibility: public
image: ./hex-eight-checks.png
imageAlt: 'AI-generated data graphic: eight Hex checks verified in two hands-on sessions, all ticked'
imageProvenance:
  kind: ai-generated
  disclosure: AI-generated data graphic based on real data from the author's own Hex test sessions on 25 November and 8 December 2026
  system: OpenMausBot (HTML/CSS rendered with Playwright)
  systemVersion: '2026-12-12'
  createdOn: 2026-12-12
  prompt: |
    Sixteen-by-nine editorial data graphic on warm off-white. Eight ticked tiles:
    hotkey, Wi-Fi off, post-processing, three languages, meetings, file transcription,
    CLI/API, and raw-versus-final history. No untested or partial items. Caption:
    AI-generated graphic based on real data.
reviewed: true
ai_assisted: true
human_reviewed: true
origin: factory_weshall_build
---

**Verdict:** [Anomaly's Hex](https://anoma.ly/hex/) is worth keeping, and making it behave as expected requires configuration, not code. On-device transcription, a post-processing stage to improve transcription, and a fallback that pastes the raw transcript instead of blocking. One gap to know about before one plans to use it: spoken commands like "press enter" were removed in v3.0. Two AI agent sessions, five prompt revisions, and one version update later, my dictation turns spoken points into formatted lists in about two seconds, in English, German and Hindi, from a single model.

**Test drive:** Hex 3.4.0 → 3.5.2 (stable channel), 25 November and 8 December 2026, macOS on Apple Silicon. Used the OpenCode CLI agent to run much of the setup and automated checks.

## What worked

- **Transcription stays on the machine.** Whisper large-v3-turbo runs on-device via Metal. Audio never leaves, and the first-run model download is the only network hit.
- **The output pipeline is the real deal.** Every dictation gets converted to text, then an optional AI rewrite does cleaning and polish on raw spoken text. A failed rewrite pastes the raw transcript instead of blocking you.
- **Spoken formatting works out of the box.** "New line", "new paragraph", "comma", "underscore" all convert correctly, with the Labs toggles on by default.
- **The rewrite earns its keep.** Dictate "point one, I am typing something, point two…" and it pastes as a clean numbered list. The prompt took five revisions (preserve line breaks, never drop words, pass key instructions verbatim, never translate, write Hindi in Devanagari) to work as I needed it. That, however, was what I would call "matching my preferences". The software itself works.
- **Three languages, one model.** Just one model: `whisper_large_v3_turbo`, and the same 886 MB model transcribed German, English and Hindi test clips correctly, then handled live dictation in German and Hindi. No second download, no mode switching.

## What didn't

- **Spoken commands are gone.** Saying "press enter" used to press Enter. [PR #424](https://github.com/anomalyco/hex/pull/424) removed the feature in the 3.0 strip-down (merged 30 October 2026); [issue #650](https://github.com/anomalyco/hex/issues/650) asks for it back behind a Labs flag and is still open; the restoration PR was closed without merging. The binary still ships the strings and type definitions, so my AI agent first suggested that this option was configurable in the UI. So I spent some time hunting for a UI pane that does not exist. Making it work needed a custom script that was added by my AI agent.
- **The default rewrite model was slow.** Median 4.0s, worst 17.0s, before a single word reached the clipboard. I had my AI run a few tests to figure out which one works best.
- **Local models made it worse.** Through Hex's real path, my Ollama models needed 10.7 to 55.7 seconds and loaded gigabytes of RAM for that purpose. The same model called directly: 0.64s. A December candidate, lfm3, repeated it at scale: 56 to 64 seconds through the path, 1.2 seconds called directly. In short, on my hardware, rewrite using local models was a NO GO. It also translated my German sample into English while glm-5.3-flash kept it German. Latency and quality both went the wrong way. Benchmark the path you actually use.
- **The rewrite mangled my trigger phrases.** Raw "Key enter" arrived as `<enter>`; "Hit enter." arrived as a single replacement character. Fixed with a verbatim-preservation clause in the prompt and tolerant matching in the transform.
- **The rewrite translated my Hindi.** Asked to clean up a Hindi transcript, the model answered in English. One prompt sentence fixed the translation; a second fixed the script, after Whisper wrote a Hindi dictation in Urdu's Nastaliq once. Hindi and Urdu have many common words, so I'll give the benefit of the doubt to the models.
- **The first rewrite of the day pays the start-up cost.** One morning the pipeline felt faster, and the configuration had not changed. Logs suggested that my own benchmarking test on the same day had already woken up the service. A cold service adds seconds to first transcription, which feels like model slowness. Check the log before you ask your AI agent to tune it.

## What I tried

**Model bake-off**, same prompt through Hex's endpoint, three quality tests each: numbered list, bulleted list, prose that must stay prose. All candidates passed, so it became a pure latency decision:

| Model                          | Avg latency |
| ------------------------------ | ----------- |
| claude-haiku-5-5               | 1.1s        |
| gpt-6-luna                     | 1.2s        |
| **glm-5.3-flash (chosen)**     | **1.9s**    |
| hy4-flash                      | 4.9s        |
| mimo-v2.6-flash (default)      | 5.2s        |
| qwen3.8-flash                  | 5.8s        |
| local Ollama, through the path | 8.2–55.7s   |

Result: rewrite latency from a 4-second median to about 2 seconds, worst case 17.0s down to 5.1s.

**Why GLM.** Claude Haiku 5.5 and GPT-6 Luna were faster (1.1s and 1.2s) and list a lower input price, $0.10 against GLM's $0.15 per million tokens, but their rate changes with the size of the request: Haiku goes from $0.10 / $0.50 to $0.50 / $2.50 over 100K tokens, GPT-6 Luna from $0.10 / $0.50 to $0.20 / $0.75 over 272K. Neither is zero-data-retention on [OpenCode Go](https://opencode.ai/console/go#pricing). GLM-5.3-Flash has one flat rate, $0.15 input and $0.50 output per million tokens, with no training on my requests and 0 days of retention. A hundred thousand tokens is the context of one request — the prompt, the transcript and the expected answer together — not a monthly allowance; a dictation rewrite is a few hundred tokens, so the tier never enters this test. I was buying a predictable bill and text the provider does not keep, not the lowest sticker price.

![Rewrite latency and model prices with context tiers and data-retention labels](./hex-model-bakeoff.png)

**Three languages, one morning.** Whisper large-v3-turbo lists its coverage as `*` with auto detection, so I pointed it at auto, replacing an English-only setting, and fed it a German, an English and a Hindi clip through `hex transcribe`. All three came back correct. Live dictation agreed: a German morning message pasted in German, a Hindi one in Devanagari. Two prompt sentences were needed to keep it that way.

**Where it sits.** Voice Transcription / Dictation as a category: hold a key, speak, text at the cursor.

- [Wispr Flow](https://wisprflow.ai/pricing) sells polish without setup for \$15 a month, free capped at a limit, and keeps everything off the machine: its own [data controls page](https://wisprflow.ai/data-controls) says **"Transcription always occurs on the cloud."**
- [Superwhisper](https://superwhisper.com/docs/billing/plans.md) keeps transcription on-device for free but gates the polish: free is _"up to two modes without AI processing"_.
- Hex is the only one of the three that is free and [MIT-licensed](https://github.com/anomalyco/hex), with 10,137 stars counted on 9 December 2026, and the polish step exposed as configuration instead of a subscription.

|          | Hex                     | Superwhisper              | Wispr Flow                         |
| -------- | ----------------------- | ------------------------- | ---------------------------------- |
| Audio    | on-device               | on-device (free tier)     | always to Wispr's servers          |
| Polish   | your model, your prompt | language model, Pro only  | vendor-managed                     |
| Meetings | free, off by default    | Pro only                  | free, weekly limit, 30-day history |
| Price    | free, MIT               | free local; Pro \$8.49/mo | free 2,000 words/week; Pro \$15/mo |

All three are roughly the same two-stage machine: an open-weight audio model turns speech into text; a language model polishes it. The differences are where transcription and polish runs and how much that costs.

**Privacy pass.** Transcription is local; the rewrite travels Hex → a loopback-only OpenCode service → the model provider, which [does not store prompts](https://opencode.ai/legal/privacy-policy). For scale, three competitors: [Superwhisper](https://superwhisper.com/privacy) guarantees no training and zero retention of content; [Wispr Flow](https://wisprflow.ai/data-controls) trains on free and pro data by default behind a toggle; [ElevenLabs](https://elevenlabs.io/privacy-policy) trains on self-serve data by default and sells transcription only, with no cleanup stage at all.

**The rebuild.** With the vendor's keystroke feature gone, I had my agent rebuild it on the extension point they left behind; it only triggers on a full-utterance match, it sends a genuine key event, and the logs prove each case distinguishably. Whole-utterance phrases like "press enter" or "control j" fire real keystrokes through `osascript` and paste nothing.

**Meetings, by ear.** I listened to sixteen minutes and fifty-two seconds of a Udemy tutorial, English only, captured as system audio with meetings switched on. The live transcript lagged behind the speaker the whole way; the finished transcript came back as twenty-one clean turns with notes attached, nothing dropped and nothing mangled. The lag matters only if you were expecting captions to match exactly the spoken word. For meeting transcriptions, I'd say acceptable.

## Hex against the criteria

The article [Wispr Flow Alternatives shortlist](https://weshall.build/en/blog/open-source-wispr-flow-alternatives-shortlist/) sets the bar: five filters, three usability and privacy gates, fourteen features. It promises a scorecard with a source in every cell. Hex is the first candidate through it. Nothing is weighted, averaged or ranked here; the marks say what I checked. ✓ means verified in my sessions, ~ means partial or conditional, ? means I have not assessed it. "Vendor claim" means I read it and did not test it myself.

### The five filters

| Filter                                                | Hex                                                                                              | Basis                                                                        | Source                                                                                                     |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| OSI-approved licence for commercial use and embedding | MIT, on the OSI list; both uses permitted                                                        | Verified from source. Repo licence and detection; no separate embedding test | [GitHub repo](https://github.com/anomalyco/hex) · [OSI-approved licences](https://opensource.org/licenses) |
| Installable end-user app                              | Installed and ran 3.4.0 and 3.5.2 on macOS Apple Silicon; site advertises Mac, Windows and Linux | ✓ own test for macOS; Windows and Linux are vendor claim                     | [Hex](https://anoma.ly/hex) · own test                                                                     |
| Own website                                           | anoma.ly/hex, HTTP 200 on 10 December 2026                                                       | ✓ verified link                                                              | [Hex](https://anoma.ly/hex)                                                                                |
| 2,000 stars                                           | 10,137 counted 9 December 2026                                                                   | ✓ GitHub API count                                                           | [GitHub repo](https://github.com/anomalyco/hex)                                                            |
| Audio on the machine                                  | Whisper large-v3-turbo, Q8_0 GGUF, 886 MB on Metal; model files local                            | ✓ own test; the first-run download is the only network hit                   | own test · [GitHub repo](https://github.com/anomalyco/hex)                                                 |

### The usability and privacy gates

| Gate                                     | Hex                                                                                                                                         | Basis                                             | Source                                                                         |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------ |
| Hotkey                                   | Hold shortcut, speak, text at the cursor; I tested it in a text area and the OpenCode TUI                                                   | ✓ own test                                        | own test · [Hex](https://anoma.ly/hex)                                         |
| Stage one on-device, Wi-Fi off           | Whisper on Metal, audio never leaves; Wi-Fi-off dictation tested                                                                            | ✓ own test                                        | own test · [GitHub repo](https://github.com/anomalyco/hex)                     |
| Stage two local, own key or opt-in cloud | Post-processing through my own OpenCode service with bearer auth; cloud models and local Ollama through the same path, glm-5.3-flash chosen | ✓ own test                                        | own test · [OpenCode privacy policy](https://opencode.ai/legal/privacy-policy) |
| No account, no word cap                  | No account needed to install and run; policy says no analytics or tracking (mobile scope); no cap stated and never stress-tested            | ~ own test for account, vendor claim for the rest | [GitHub repo](https://github.com/anomalyco/hex) · own test                     |

### The fourteen features

| Feature                                                   | Hex                                                                                                                                                                         | Basis                                    | Source                                                                                                             |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Hotkey push-to-talk                                       | Hold-to-talk works and pastes at the cursor; I tested it in a text area and the OpenCode TUI                                                                                | ✓ own test                               | own test · [Hex](https://anoma.ly/hex)                                                                             |
| On-device transcription that survives Wi-Fi off           | On-device Whisper on Metal verified; Wi-Fi off tested                                                                                                                       | ✓ own test                               | own test · [GitHub repo](https://github.com/anomalyco/hex)                                                         |
| Post-processing polish with a choice of model             | Bake-off above across cloud, own-key and local models; glm-5.3-flash chosen, 4.0s median down to about 2s                                                                   | ✓ own test                               | own test · [OpenCode privacy policy](https://opencode.ai/legal/privacy-policy)                                     |
| Custom vocabulary that learns names and jargon            | Vocabulary list exists and both stages read it; none added, so "learns" untested.                                                                                           | ? capability claim, no test              | [GitHub repo](https://github.com/anomalyco/hex)                                                                    |
| Snippets: spoken shortcuts to fixed text                  | No snippet test recorded. Replacements and transforms are extension points; voice-keys is a transform I wrote myself for keystrokes, so this likely works as well           | ~ partial                                | own test · [Hex docs](https://anoma.ly/hex/docs/transforms)                                                        |
| App-aware formatting, formal in mail, casual in chat      | Per-app modes are part of the pipeline I set up; no formal-versus-casual run recorded                                                                                       | ~ configuration seen, behaviour untested | own test · [Hex](https://anoma.ly/hex)                                                                             |
| Multiple languages supported                              | German, English and Hindi clips through hex transcribe, all correct; live dictation in German and Hindi on one model with auto detection                                    | ✓ own test                               | own test · [GitHub repo](https://github.com/anomalyco/hex)                                                         |
| Mobile companion for the phone                            | ios/ and android/ trees in the repo; no phone companion installed or tested                                                                                                 | ? repo claim only                        | [GitHub repo](https://github.com/anomalyco/hex)                                                                    |
| Meeting capture with no bot in the call, plus notes       | 16:52 of system audio, 21 turns, notes generated, English only; live view lagged, final transcript clean; no call with a bot joined                                         | ✓ own test, one pass                     | own test · [Hex](https://anoma.ly/hex)                                                                             |
| File transcription                                        | hex transcribe on three synthesised clips on 8 December, German, English and Hindi                                                                                          | ✓ own test, short clips only             | own test · [GitHub repo](https://github.com/anomalyco/hex)                                                         |
| No account and no word cap                                | No account to install and run; policy says no analytics or tracking (mobile scope); no cap stated and never stress-tested                                                   | ~ own test plus vendor claim             | [GitHub repo](https://github.com/anomalyco/hex) · own test                                                         |
| CLI, API or MCP surface for automation                    | CLI covers settings, model, transcribe, history --raw, logs, meetings and labs; local API on port 51592; MCP surface not assessed                                           | ✓ CLI and API own test, MCP ?            | [GitHub repo](https://github.com/anomalyco/hex)                                                                    |
| History showing raw against final text                    | hex history --raw caught the rewrite mangling my trigger phrases; this is the benchmark the rest of the field must match                                                    | ✓ own test                               | own test · [shortlist](https://weshall.build/en/blog/open-source-wispr-flow-alternatives-shortlist/)               |
| Data controls you can read: what leaves, retained, trains | Path traced: audio local, rewrite via loopback OpenCode to the provider, prompts not stored per policy; no Hex-side controls pane verified and provider retention unaudited | ~ traced plus vendor policy claims       | [OpenCode privacy policy](https://opencode.ai/legal/privacy-policy) · [Hex repo](https://github.com/anomalyco/hex) |

## First impressions

Hex is a serious tool with one honest scar: it stripped a feature some users loved, then left the extension points standing, so a determined operator can point an AI agent at it and rebuild it in an afternoon with minimal effort. The pipeline shape, AI assisted model rewrite, scripted transforms, is the right approach, and the CLI makes it perfect for use with AI agents. Two sessions in, the same model has dictated English, German and Hindi without complaint. I am keeping it.

---

_If you are evaluating AI tooling and want a second opinion on what to configure, what to benchmark, and what to rebuild yourself before the runway commits, [Let's talk](https://weshall.build/contact)._
