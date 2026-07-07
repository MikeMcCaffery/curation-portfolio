---
title: One screen, separate signatures
description: Where the title and thumbnail approvals belong — the layout question the prototype existed to answer.
pubDate: 2026-07-13
draft: true
---

*Draft — write-up two. Reasoning captured while building; voice pass still owed.*

Write-up one left a question open on purpose: the pipeline produces three artifacts a human should see before anything goes live — the playlist, the title, the thumbnail. Do the title and thumbnail approvals live on the review screen with the playlist, or as their own steps?

I built it bundled first, because the argument for separate steps sounded better than it felt. Separate steps means the weekly gate becomes three gates. The whole case for exception-first review is that oversight survives contact with a weekly cadence only if it's a thirty-second act; a three-screen approval ceremony spends that budget on navigation instead of judgment.

But bundling has the failure mode write-up one warned about: the rubber stamp. If the title and thumbnail just *appear* on the screen as context, they get approved the way terms of service get accepted. The playlist is the thing the reviewer came to judge; the title would never actually get read.

What the build settled on is a middle that I didn't have a name for until I felt it: **one surface, separate signatures.** The title and thumbnail sit on the review screen as their own cards, each with its own explicit confirm, and the playlist approval stays locked until both are signed. Nothing moved to another screen, so the gate is still one visit. But nothing can be approved by momentum, because the main action physically won't fire until each artifact has had its own one-glance, one-click act of judgment.

Two findings from operating it:

1. **The lock is the design, not the cards.** Without the lock, the cards are decoration and the rubber-stamp risk returns whole. With it, skipping is impossible but the cost is two clicks — friction spent exactly where write-up one said to spend it, on the artifacts the audience actually sees before the music plays.
2. **It rescued the clean cycle.** State three — zero flags — was the case I worried would make the gate feel like theater: nothing to fix, so what is "approve" for? With separate signatures, a clean cycle still asks the reviewer to judge the two subjective artifacts no guardrail can score. Approve stays earned even when the exception list is empty.

The tradeoff, plainly: every cycle costs two extra clicks forever, including perfect ones. I think that's the right price — the title and thumbnail are the only two things a viewer sees before deciding whether to press play, and they're also the two artifacts agents are worst at judging. But it's a standing tax, and if real cycles prove the titles are reliably fine, the lock is the first thing I'd relax — per-artifact, not per-screen.
