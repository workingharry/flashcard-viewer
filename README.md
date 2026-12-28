# Flashcards (溫習卡) — a Mira plugin

Open any `*.flashcards.json` file in Mira as a flip-card study deck: flip, mark "識咗 / 唔識", shuffle, and watch mastery in a side panel.

![Flashcards viewer](pro.mira/cover.png)

## What it does

- **Viewer** for `*.flashcards.json` — one card at a time, click / `Space` to flip, `1` = 唔識, `2` = 識咗, `←` / `→` to move, shuffle button or `⌥⌘S`. Finishes with a summary and an option to retry only the cards you missed.
- **Mastery panel** (`掌握度`) — known / to-review / new counts, a progress bar and a per-card list.
- **Agent skill** `make-flashcards` — teaches any Mira agent to turn notes, a PDF or a lecture into a deck; ask "把這份筆記做成 flashcards".

## Three setup steps

1. Install: search **Flashcards** in Plugins › Mira plugins (listed under the `mira-plugin` topic), or pack this folder with `mirasim-publish plugin pack .` and add it from a local folder.
2. Make a deck: ask any Mira agent "把這份筆記做成 `<topic>.flashcards.json`" (or write one yourself — see the format below).
3. Open the `*.flashcards.json` file in Mira — the 溫習卡 viewer takes over. Open the **掌握度** panel from the side panel list.

## File format

```json
{
  "title": "Knee anatomy — OSCE review",
  "cards": [
    { "front": "Which ligament resists anterior tibial translation?", "back": "ACL", "tag": "anatomy" }
  ]
}
```

`title` and `tag` are optional. A bare JSON array of `{ "front", "back" }` works too.

## Privacy

The plugin requests `artifact:read` only. Progress is stored in Mira's per-plugin local storage on your computer; nothing leaves the machine and nothing is sent to the network.

## Development

```sh
mirasim-publish plugin check .
mirasim-publish plugin dev .
```
