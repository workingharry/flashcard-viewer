---
name: make-flashcards
description: Turn notes, a document, or a list of questions into a *.flashcards.json deck that opens in Mira's Flashcards viewer.
---

# Make a Flashcards deck

Create a single file named `<topic>.flashcards.json` in the same folder as the source material (or in the workspace root when there is no source file). The Flashcards plugin opens it as flip cards.

## Format

```json
{
  "title": "Knee anatomy — OSCE review",
  "cards": [
    { "front": "Which ligament resists anterior tibial translation?", "back": "Anterior cruciate ligament (ACL)", "tag": "anatomy" },
    { "front": "正常膝關節屈曲 ROM 是多少？", "back": "0–135°", "tag": "ROM" }
  ]
}
```

- `title` (string, optional) is shown at the top of the deck.
- `cards` (array, required) holds objects with `front` and `back` (both strings, required) and an optional `tag` (string).
- Each card tests **one** fact or one reasoning step. Keep a side under ~120 characters; split long answers into multiple cards.
- Use the language of the source material. For bilingual study, write the question in one language and the answer in the other.
- Do not invent facts that are not in the source. If the source is a PDF or image you cannot read, say so instead of guessing.

## Steps

1. Read the source the person named.
2. List the key facts, definitions, and "what would I be asked in an exam" points.
3. Write the deck to `<topic>.flashcards.json` — plain JSON, no comments, valid UTF-8.
4. Tell the person the file name and how many cards the deck has; they open it in Mira to study.
