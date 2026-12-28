# Flashcards (溫習卡) — a Mira plugin

Open any `*.flashcards.json` file in Mira as a flip-card study deck: flip, mark "識咗 / 唔識", shuffle, and watch mastery in a side panel.

## Install

- **Mira market**: search for **Flashcards** in Plugins › Mira plugins (this repository is listed under the `mira-plugin` topic).
- **From this folder**: `mirasim-publish plugin pack .` then add the packed folder in Mira under Plugins › Mira plugins › Add your own › Add from local folder.

## Use

1. Ask any Mira agent: "把這份筆記做成 *.flashcards.json" (the bundled `make-flashcards` skill tells it the format).
2. Open the file in Mira — the Flashcards viewer takes over.
3. `Space` flips the card, `1` = 唔識, `2` = 識咗, `←` / `→` move, `⌥⌘S` shuffles.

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
