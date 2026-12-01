# Style lab

**You can't describe the style you want. You'll know it when you see it.**

Style lab is a skill for Claude Code (and other coding agents that read skills). Ask how something should look and you don't get one version. You get several, side by side, on a page where you vote love, maybe or no. Your agent reads the votes, builds the next round from what you loved, and keeps going until you pick one.

![A round of the lab: four takes on a coffee shop's homepage, with Love, Maybe and No under each](docs/lab.png)

Use it two ways:
- **For one piece:** you're making a video and don't know how its edit should look, or how one moment should play. Get five takes on that exact video and vote. This is what it's best at.
- **For your style:** the captions, colours and type that everything you make follows, settled over a few rounds and written down.

It works on anything with a look: a video's edit, captions, a homepage, a logo, slides, a carousel.

## Install

```
npx skills add LukeRenton/style-lab
```

It asks which agents to add it to, and whether it's for this project or all of them. Or put it in Claude Code's skills folder yourself:

```
git clone https://github.com/LukeRenton/style-lab ~/.claude/skills/style-lab
```

You need Node 18 or later for the voting page. There's nothing else to install.

## Use it

Ask in your own words:

> Run a style lab on this video's edit. Give me a few ways it could look.

> I don't know what I want my captions to look like. Give me options to vote on.

1. **It asks two or three things** (what's being decided, what it should show it with, what's fixed), then builds round 1: several takes, all on your real content, so only the look changes.
2. **It gives you a link.** Open it, vote love, maybe or no, and leave a note when something grabs or bugs you. Votes save as you click.
3. **Tell it you're done.** It reads your votes, says what it took from them, and builds round 2 from your loves: pushed further, mixed ("A's colours with C's type"), fixed where your notes asked.
4. **Repeat until you pick one.** For one piece, it builds the winner in, usually after a round or two. For your style, it writes the winner down as real values (fonts, colours, sizes, timing) so everything after follows it. Every round stays in your project under `style-lab/rounds/`, with its votes and what was decided.

**See it first:** it comes with a finished example round. Ask your agent "show me the style lab example" and open the link it gives you. Or run it yourself from the skill's folder: `node lab/serve.mjs example`.

## Why it works

- **Voting beats describing.** "Make it feel more premium" means something different to everyone. Pointing at the one you love doesn't.
- **One thing changes at a time.** Every option uses the same content, so you're voting on the look and nothing else.
- **Rounds build on each other.** Your loves are pushed further, your nos never come back, and nothing you loved gets taken away to fix something else.

## What's in here

| | |
|---|---|
| `SKILL.md` | What your agent follows: the brief, a round, the page, reading votes, the next round, locking it in. |
| `lab/page.html` | The voting page. It reads a round's `round.json`. |
| `lab/serve.mjs` | Serves a round on your computer and saves the votes to `votes.json`, where your agent reads them. |
| `reference/round-json.md` | The format of `round.json` and `votes.json`. |
| `example/` | A finished round 1, to try the page. |

MIT licence.
