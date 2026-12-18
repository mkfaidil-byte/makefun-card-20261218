# Emberfall Sigils

An original single-file card duel for the browser. You face **the Warden** across a dark felt table: chain matching sigils to ignite Resonance, build shield, and reduce the Warden from 28 HP to zero before he does the same to you. One duel takes about five minutes.

![Title screen](screenshots/01-title.png)
![Mid-duel at the table](screenshots/02-table.png)

## How to play

- Both duelists start at **28 HP** with a shuffled 26-card deck and a 5-card hand. The Warden's hand is shown face-down at the top of the table; yours is face-up at the bottom.
- Every card shows its **energy cost** (gold circle, top-left), its **sigil** — ▲ Ember, ● Tide, ◆ Thorn, ★ Star — and its effect with readable numbers (damage, shield, healing, draw).
- On your turn, click a glowing card (or press `1`–`7`) to play it if you can pay its energy. Energy refills each turn and grows from 3 to 6 as rounds pass. Press **End Turn** (or `Enter`) when you are done; the Warden then plays his own turn card by card.
- **Resonance** is the heart of the game: if a card's sigil matches the previous card *you* played this turn, it gains **+2** to its damage, shield or healing, and the chain counter climbs. Cheap same-sigil cards become finishers when sequenced well — the Warden uses the same rule against you.
- **Shield** absorbs damage before HP and fades by 3 at the start of its owner's turn, so turtling forever does not work. You draw 2 cards per turn, hand limit 7; an empty deck reshuffles the discard pile.
- Score is tracked live for both sides. Winning adds bonuses for remaining HP and a fast finish. Victory and defeat screens show the final score, with **Play Again** (or `R`) for an instant rematch.

Card pool (12 original designs): Ember Spark, Thorn Needle, Tide Veil, Ember Lance, Thorn Aegis, Star Insight, Tide Current, Tide Drain, Thorn Bloom, Star Nova, Ember Phoenix and Star Eclipse — a mix of strikes, shields, healing, card draw and energy tricks across the four sigils.

## Run it

No build, no dependencies, no network. Open the game directly in any desktop browser:

```text
game/index.html
```

It is a single self-contained HTML file (embedded CSS/JS, zero network requests) and works fully offline with mouse + keyboard.

For the make.fun pipeline, `main.ts` (Node 22+, standard library only) copies `game/` and `screenshots/` into the output directory:

```bash
node main.ts
# MAKEFUN_BOT_DIR     source root containing game/ and screenshots/ (default /bot)
# MAKEFUN_OUTPUT_DIR  destination directory (default /output)
```

## Screenshots

| File | Screen |
| --- | --- |
| `screenshots/01-title.png` | Title screen with rules |
| `screenshots/02-table.png` | Mid-duel: both hands, HP/shield/energy, Resonance chain |
| `screenshots/03-victory.png` | Victory screen with final score |
| `screenshots/04-defeat.png` | Defeat screen |

Screenshots were rendered from the real game in a headless browser using its built-in state presets (`?screen=title|table|win|lose`); opening the game normally always starts at the title screen.

## License

MIT — see [LICENSE](LICENSE). Game design, card names, text and code are original.
