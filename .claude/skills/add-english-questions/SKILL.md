---
name: add-english-questions
description: Write or extend English (Cambridge KET/PET) grammar questions for a tense subtopic in ScienceQuiz using the section() helper. Use when adding, replacing or rewriting questions in src/data/english/<tense>/<subtopic>.ts, or when asked to improve English question quality.
---

# Add English questions

Target: `src/data/english/<tense>/<subtopic>.ts`. Argument: tense + subtopic (e.g. `past-simple negative`), and how many questions.

## Steps
1. **Read first.** Open the target file and the matching section of `docs/question-ledger.md` so you don't repeat sentences, verbs or names. Read `src/data/english/helpers.ts` for the `section()` signature.
2. **Check capacity.** Each subtopic is capped at 100 (`ENGLISH_PER_SUBTOPIC` in `scripts/lib/english-checks.ts`). If it is full, either replace weak items or raise the cap deliberately (and the tense cap) — say so in the summary.
3. **Write items** with `const q = section('<topic>', '<subtopic-id>')`:
   `q(difficulty, fmt, question, [correct, wrong1, wrong2, wrong3], [vi clue, vi rule], [en clue, en rule], { p?, trap?, ill? })`
   - Correct answer goes **first**; the helper rotates it across A–D and builds the id (`pa-negative-07`).
   - `fmt`: `s` sentence (one `___`), `d` dialogue (`A: "..."\nB: "... ___ ..."`), `n` notice/message (`p:` passage with one `___`, question text like `Complete the message.`).
   - Mix roughly 40% easy / 40% medium / 20% hard and all three formats where the subtopic allows it.
   - Mark tense-contrast items `trap: true` (aim for ≥12–15% of the batch).
4. **Quality rules** (the validator can't catch these):
   - Exactly one defensible answer; distractors are plausible learner errors from the same family (wrong tense/auxiliary/form), not nonsense and not also correct.
   - A2–B1 vocabulary, kid-friendly contexts, varied names, places, verbs. No Vietnamese in question/passage/options.
   - **Each clue must point at something in that very sentence** (a time word, an auxiliary, a context phrase). Never reuse a generic clue like "The sentence is about the past." across many items.
   - Rule line states the grammar rule in one short sentence (vi and en say the same thing). Each explanation ≤ 320 chars, keeping the `🔎 Dấu hiệu / 📘 Quy tắc` and `Clue / Rule` labels (the helper adds them).
   - Use the curly apostrophe `’` as the existing data does (`didn’t`).
5. **Verify**: run the `/verify` skill (`npm run verify`). Fix dupes by rewriting the sentence; only allowlist a pair with a real `reason`.
6. **Ledger**: `npm run ledger`, then commit data + ledger: `Add <Tense> <subtopic> questions (reaching 100)`.

## Optional review
For batches of 20+ items, launch the `question-reviewer` agent on the file before committing.

## Units 1–4 Review (`unit-review`, school-test style)

The 4th English topic follows the child's grade-3 class book ("Unit 1–4 Review" pages) instead of Cambridge. Every item **must** carry `task` (an `EnglishTask`, metadata in `src/data/schoolTasks.ts`); the play screen shows the task's instruction ("Find the odd one out.", "Listen and choose…") above the question, so `question_en` holds only the item itself. Items are still one-of-four choices.

Extra fields in the 7th argument: `{ task, au?, pic?, p?, trap? }`
- `au` — text the device reads aloud for `listen-*` tasks (required there, forbidden elsewhere). The child does **not** see it until they answer, so the question must not give the answer away.
- `pic` — one to three emoji shown big for `picture-*` tasks (required there). Emoji only, no letters/digits. Only use an emoji that unmistakably shows the target word.
- `p` — reading passage (required for `read-*`, use `fmt = 'n'`; any other item uses `s`, or `d` for an `A:`/`B:` exchange).

### Level and style
- Grade 3 (Pre-A1 → A1): short sentences (≤ 12 words), present/past forms taught in the book only, everyday names (Mai, Nam, Tom, Lucy, Ben, Linh, Anna…), school/home/park/zoo contexts.
- Standard English capitalisation: capitals only for sentence start, `I`, days/months, names of people, pets and places (Main Street, Ha Long Bay). Never capitalise common nouns like penguin, lake.
- Curly apostrophe `’` (`wasn’t`, `didn’t`). Explanations: specific clue from that item + one-line rule, vi and en, ≤ 320 chars.

### Vocabulary from the book (use these; small related extras are fine)
- U1 gadgets: alarm clock, cell phone, computer, keyboard, laptop, mouse, radio, screen, tablet, TV, video game. School places/objects: bookcase, cafeteria, classroom, gym, hallway, language lab, playground, projector, whiteboard.
- U1 grammar: always/often/sometimes/rarely/never, `How often + do/does + S + V?`, present progressive `am/is/are (not) + V-ing`, `Am/Is/Are + S + V-ing?`, I→am, he/she/it→is, you/we/they→are. Writing: `?` ends a question, `.` ends a statement.
- U2 food: cherry, chicken, corn, cupcake, eggplant, fruit, peas, pineapple, rice, sausage, spinach, tomato, lemonade, potato chips, soup. Containers: a bag / bottle / bowl / box / can / carton of. Grammar: countable vs uncountable, a lot of / some (+), many / much / any (− and ?), `How many + plural?`, `How much + uncountable?`, `Are there any…? / Is there any…?`. Writing: commas in a list, capital at sentence start, capitals for names of people, pets, places.
- U3 nature: beach, desert, river, ocean, lake, island, mountain, valley, waterfall, forest, glacier. Animals: bear, chameleon, duck, swan, snake, penguin; body coverings feathers (birds), fur (bears), scales (snakes). Grammar: past of BE — was (I/he/she/it/singular), were (you/we/they/plural), wasn’t/weren’t, `Was/Were + S…? → Yes, it was. / No, it wasn’t.`, `WH + was/were…?`; yesterday, last week, 100 years ago.
- U4 actions: carry, bake, compete, dance, clap, drop, trip, study, start, bounce, play, pack, finish, move, learn, wait, travel, smile, practice. Grammar: past simple regular verbs; -ed spelling (a) verb+e → +d (bake→baked), (b) short vowel+consonant → double + ed (drop→dropped, trip→tripped, clap→clapped), (c) consonant+y → ied (carry→carried, study→studied; but play→played), (d) +ed (finish→finished, pack→packed); `S + didn’t + V`, `Did + S + V…? → Yes, I did. / No, I didn’t.` Writing: capital I and days of the week.

### How each task becomes a one-of-four item
| task | question_en | options (correct first) | notes |
|---|---|---|---|
| `listen-word` | `Which word do you hear?` or a short frame `I can see a ___.` (no blank required) | 4 words, often similar-sounding/looking (swan/snake/scales/sun) | `au`: the word in a short sentence, e.g. `I have a new laptop.` |
| `listen-number` | `How many cupcakes did Tom bake?` | `15`, `50`, `13`, `5` | `au` says the number in words: `Tom baked fifteen cupcakes.` |
| `listen-sentence` | `What does Mai do on Sunday?` | 4 short answers | `au`: 1–2 sentences; answer comes only from the audio |
| `picture-word` | `What is this?` / `What can you see?` | 4 words from the same field | `pic: '🍍'` |
| `circle-word` | sentence with one `___` | 2–4 vocabulary words, one fits the meaning | meaning-based (not grammar) |
| `odd-one-out` | `Which word is different?` | odd word first + 3 from one group | group must be clear (food vs gadgets, past vs base…) |
| `vocab-blank` | sentence with one `___` | vocabulary words | context gives the meaning clue |
| `unscramble` | `Unscramble: t - l - e - b - a - t` | correct spelling + 3 misspellings (`tablet`, `tabelt`, `tablte`, `tbalet`) | letters separated by ` - ` |
| `read-yes-no` | `Was the lake big 100 years ago?` | `Yes, it was.` / `No, it wasn’t.` / two other well-formed but wrong-form or wrong-fact answers | `fmt 'n'`, `p`: 2–4 sentence text |
| `read-true` | `Which sentence is true?` | one true sentence + 3 false ones about the text | `fmt 'n'`, `p` required |
| `read-blank` | `Read and complete.` | words | `fmt 'n'`, `p` contains the only `___` |
| `grammar-choose` | sentence with one `___` | grammar forms (was/were, many/much, is/are…) | |
| `grammar-blank` | sentence with one `___` | grammar words | |
| `verb-form` | `Yesterday Lan ___ (study) for her test.` | `studied`, `studyed`, `studies`, `study` | verb in brackets; any tense taught in the book |
| `match-qa` | the question, e.g. `How often do you play video games?` (or `fmt 'd'` with `A:` line and `B: ___`) | the matching answer + 3 answers to other questions/forms | |
| `find-mistake` | `Find the mistake: She were at the beach yesterday.` | `were → was` + 3 wrong corrections (`She → Her`, `at → in`, `yesterday → tomorrow`) | format `wrong → right` |
| `punctuation` | `Which sentence is written correctly?` | 4 versions of one sentence differing in capitals / `.` / `?` / commas | only one fully correct |
| `correct-sentence` | `Which sentence is correct?` | 4 different sentences, one grammatical | |
| `word-order` | `Put the words in order: often / plays / Tom / football` | 4 orders, exactly one grammatical | words separated by ` / `, all lower case except names and `I` |
| `picture-answer` | `What is the girl doing?` / `What did the bear have?` | one-word answers | `pic` required |

Mark `trap: true` on items whose wrong options are the classic confusions of the unit (was/were, many/much, some/any, is/are, -ed spelling, capital letters) — ≥ 13 per file.
