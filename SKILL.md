---
name: style-lab
description: Decide how something should look by voting on versions instead of describing it. Build several versions of the same thing side by side on a page where the person votes love, maybe or no, read the votes, and build the next round from what they loved until they pick one. Mostly for one piece at a time (how this video's edit should look, this hook, this one moment, this slide, this page) and also for a general style that everything follows. Use it whenever someone has to choose how something looks or feels and can't put it into words ("make it look better", "I'm not sure how this should look", "give me some options", "show me a few ways to do this", "it looks generic"), when they ask for a style lab, versions to compare or a round to vote on, and before building something whose look hasn't been decided.
---

# Style lab

People can't describe a style, but they know it when they see it. So don't ask what they want. Build several versions, let them vote, and build the next round on what they loved. Repeat until they say "lock it in".

The loop: **brief → round → vote → read → next round → lock it in.** Rounds are cheap, so make them often and keep them moving.

It does two jobs, and the first is the common one:
- **One piece:** how this video's edit should look, how this hook or this moment plays, which take on this slide or this page. The options are that piece, done different ways, and the winner gets built into it. Most labs are this: one round or two, often in the middle of making something.
- **A general style:** the look everything after follows (your captions, your colours, your type). It takes more rounds, and the winner gets written down as rules.

Which one it is decides how wide to go and where the result goes. If it isn't clear, it's one piece.

## 1. The brief (short)

Work out from the conversation and their files first, then ask only what's missing, two or three questions at most. A round answers more than a questionnaire.
- **What's being decided,** whether it's one piece or a general style, and where it'll be seen: a reel on a phone, a homepage on a laptop, a slide on a projector.
- **The real content to show it with:** their footage, their words, their product, their logo. Never lorem ipsum, stock photos or a placeholder clip. People judge a look on their own stuff.
- **What's fixed** (brand colours, a font they love, a platform's size) and anything they already know they hate.

## 2. A round

- **How many:** for one piece, 3 to 6 takes on that piece, built on the piece itself (this video's real clip, this page's real copy), since its look is mostly decided by everything around it. For a general style, round 1 goes wide: 6 to 10 genuinely different directions, with one or two that feel risky. Later rounds go narrower either way.
- **Change one thing.** Every option shows the same content: the same words, the same footage, the same moments. Only what's being decided changes. If two things vary at once, the vote can't tell you which one they reacted to. Options that move, move on the same beats.
- **Give each option a letter, a name of one to three words, and a pitch:** one or two plain sentences, for someone with no design vocabulary, saying what it is and why it might work.
- **Avoid what every AI reaches for:** Inter, Poppins and Montserrat, purple gradients, glassy glows, bouncy springs, word-by-word captions with a yellow active word. If an option looks like a template, replace it.
- **Show it at the size it's seen at:** a reel at 1080×1920, a website at 1440×900 (and at phone width if that's where it lives), a carousel slide at 1080×1350.
- **If it moves, it plays.** An edit or an animation is judged in motion, with its sound if it has sound. For video, render real clips from their footage, short (8 to 15 s) and light (720 px wide is plenty on the page).
- **Several decisions in one round?** Give each its own section (captions, transitions, colour). Each section varies only its own thing.
- **Check every option before they see it:** screenshot each one (a frame or two of anything that moves) and look for clipping, overflow, overlaps, missing fonts and text in areas a platform covers. Fix it first.
- **Work in parallel if you can:** with subagents, give each one option and the same brief. Review them all together before they go on the page.

## 3. The page

Every round lives in the project, and stays there as the record:
```
style-lab/
  rounds/1/round.json      what's on the page (reference/round-json.md)
  rounds/1/options/…       the options: .html pages, videos or images
  rounds/1/votes.json      written by the page as they vote
  rounds/1/picks.md        what you read from it
  rounds/2/…
```

Serve the round with this skill's server (Node 18 or later, nothing to install), started in the background:
```
node <this skill's folder>/lab/serve.mjs style-lab/rounds/1
```
It prints a local address. Give it to them: "Open it, vote love, maybe or no on each, add notes where something grabs or bugs you, and tell me when you're done." Every click saves to `votes.json` straight away.

Other ways to get the votes back:
- **No terminal or server** (or they're on their phone): the page's **Copy my picks** button puts every vote and note on the clipboard to paste into the chat.
- **claude.ai artifacts:** if you can publish artifacts with a database, you can publish `lab/page.html` with the round's files beside it. The page saves to the artifact's database itself (a `votes` collection with one document per option id, and the general note at `notes/general`), and you read them back from there.

## 4. Read the votes

`votes.json` holds `options` (one entry per option id: `verdict` is `love`, `maybe`, `no` or null, plus `note`) and `general` (their general note).

Write `picks.md` in the round's folder:
- **Love, Maybe, No:** each option's letter and name, with their note quoted word for word.
- **What this round decided:** your read of the pattern, written as decisions. What the loves share, what the nos share, what the notes keep asking for.
- **Ruled out:** a No for a whole direction becomes a rule, so it never comes back.

Then tell them in a few lines what you took from it and what the next round will show.

When they answer in chat instead (a screenshot, "the second one but bigger", "none of these"), that's a vote too. Put it in `picks.md`.

## 5. The next round

- **Build from the loves:** push each one further, combine two ("A's colours with C's type"), and do what the notes asked. Each pitch says what it took and from where.
- **A maybe gets one more chance,** changed the way its note asked.
- **Never take away something they loved to fix something else.** Fix one thing per round on its own. If a loved element has to change, ask first.
- **If everything was a No,** the round asked the wrong question. Say so, ask one question about what was missing, and go wide again somewhere new.
- New round, new folder. Old rounds stay as they were.

## 6. Lock it in

When they say "that's it" or "lock it in", or a round comes back with one clear Love and no notes, stop the server and put the winner where it belongs:
- **One piece:** build the winner into it, and note in that piece's own notes (its README, or wherever its plan lives) which option won and what the round taught. It doesn't become a rule for everything else unless they say so.
- **A general style:** write it into the project's style file (`STYLE.md`, `DESIGN.md`, a theme or tokens file) as concrete values (fonts and sizes, colours, spacing, timings, easing), saying which round it came from, so everything after follows it.

One piece usually settles in one or two rounds, a general style in three to five.

## Try it

`example/` is a finished round 1 (four takes on a coffee shop's homepage). When someone asks to see the lab or the example, serve it (`node <this skill's folder>/lab/serve.mjs <this skill's folder>/example`) and give them the link, so they see how voting works before their own round.
