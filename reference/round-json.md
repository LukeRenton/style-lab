# round.json

What one round's page shows. It sits in the round's folder, beside the options' files, and every path in it is relative to that folder.

```json
{
  "title": "Captions for my reels",
  "project": "@yourhandle",
  "round": 2,
  "intro": "Round 1 loved B's weight and D's colour. These are both, five ways.",
  "how": ["<b>Turn the sound on</b> on each one.", "<b>Love, maybe or no</b> on each."],
  "frame": { "width": 1080, "height": 1920 },
  "notePrompt": "What's missing? A reel with the feel you're after?",
  "sections": [
    {
      "id": "captions",
      "title": "Five caption styles",
      "short": "Captions",
      "intro": "The same 12 seconds of your take. Only the captions change.",
      "frame": { "width": 1080, "height": 1920 },
      "options": [
        { "id": "a", "name": "Heavy and warm", "pitch": "B's weight in D's colour, one line at a time.", "video": "options/a.mp4" },
        { "id": "b", "name": "Whole line", "pitch": "The whole line at once, the spoken word in bold.", "html": "options/b.html" },
        { "id": "c", "name": "Stamped", "pitch": "Each key word lands on its beat.", "image": "options/c.png" }
      ]
    }
  ]
}
```

| Field | What it is |
|---|---|
| `title` | What's being decided, as the page's headline. |
| `project` | Optional: shown beside the round number. |
| `round` | The round's number. |
| `intro` | One or two sentences: what this round is and what it built on. |
| `how` | Optional: the steps under the intro, as short lines (`<b>` allowed). The default says look at all of them first, then love, maybe or no, then a note. |
| `frame` | The size the options are made at, in pixels. Decides their shape on the page: tall (a reel), square, or wide (a website). Defaults to 1080×1920. A section or an option can set its own. |
| `notePrompt` | Optional: the placeholder in the general note. |
| `sections` | One per decision. Each has an `id` (used in the page's address), a `title`, an optional `short` title for the toolbar, an optional `intro`, and its `options`. |

**An option** has an `id` (unique across the whole round; its vote is saved under it), a `name`, a `pitch`, an optional `code` (the letter shown; defaults to the id in capitals), and exactly one of:
- `html`: a self-contained page made at the frame's size (1440×900 means `body { width: 1440px; height: 900px }`). The page scales it down to fit. It can load fonts and animate with CSS or JavaScript; an animation should loop, or hold on its last frame, because "From the top" reloads it. The viewer can open it full size.
- `video`: an .mp4 (H.264) or .webm. It plays muted and looped while it's on screen, with a button for sound and one to play it from the top. Only one plays with sound at a time.
- `image`: a .png, .jpg, .webp or .svg.

# votes.json

Written by the page through the lab's server on every vote and note, a moment after typing stops. Don't edit it while they're voting.

```json
{
  "title": "Captions for my reels",
  "round": 2,
  "updated": "2026-12-01T14:05:09.120Z",
  "options": {
    "a": { "verdict": "love", "note": "this one, but smaller", "code": "A", "name": "Heavy and warm", "section": "captions", "at": "…" },
    "b": { "verdict": "no", "code": "B", "name": "Whole line", "section": "captions", "at": "…" }
  },
  "general": "Less movement overall."
}
```

An option with no entry, or with a `verdict` of null, hasn't been voted on. A note without a verdict still counts.
