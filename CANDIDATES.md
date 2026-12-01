# Candidates — The Monday Morning Commit Message

Judge brief, in order: (1) reads as a git commit message explaining why production
broke on Monday morning; (2) earns a real laugh — surprise, sharp reversal,
well-aimed exaggeration; (3) the excuse stays plausible, something an engineer
would actually type; (4) lands fast, readable in one glance; (5) feels fresh,
not the oldest excuse in the book. Gate: 1–200 chars, one sentence.

| # | Line | Chars | Notes against the brief |
|---|------|-------|--------------------------|
| 1 | fix: deployed Friday, debugged Monday — the calendar did exactly what we told it to | 84 | On-brief and plausible, but the Friday-deploy joke is well worn (weak on 5). |
| 2 | revert: the weekend — it was load-bearing | 41 | Very short, sharp reversal; a bit abstract, thin on the "why" (weak on 3). |
| 3 | fix: prod is down because Friday-me merged "one small change" and Monday-me believed him | 88 | Split-self gag is relatable; lands mid-line rather than at the end. |
| 4 | hotfix: "works on my machine" was load-bearing, and my machine was asleep | 73 | Good reversal on a classic phrase; "my machine was asleep" is a soft ending. |
| 5 | fix: the cron job ran every Monday and the server took it personally | 68 | Personification is cute but the mechanism is vague (weak on 1/3). |
| 6 | chore: production read Friday's deploy notes and chose violence | 64 | Meme phrasing, likely dated; doesn't quite explain a cause (weak on 1). |
| 7 | fix: the deploy was perfect — production broke when all the users showed up at once on Monday | 93 | Blaming users is funny and plausible; slightly long, dash slows the glance. |
| 8 | fix: Friday's "temporary workaround" turned out to be load-bearing — it had tenure, benefits, and root access | 110 | Reads exactly like a real commit message; the excuse is painfully plausible; the triple escalation (tenure, benefits, root access) is the laugh and it lands on the last words; the "temporary fix that became infrastructure" angle is fresh rather than the standard Friday-deploy gag. |
| 9 | fix: prod broke because the database was still in weekend mode, like the rest of us | 83 | Warm and relatable, but the joke is gentle rather than a reversal. |
| 10 | hotfix: merged at 4:59pm Friday — the bug just waited for a Monday-sized audience | 81 | Strong personification and a clean ending; close second. |

## Pick

**#8** — "fix: Friday's \"temporary workaround\" turned out to be load-bearing — it had tenure, benefits, and root access"

It wins on criterion 1 (unmistakably a commit message naming the cause), criterion 3
(every engineer has inherited exactly this), and criterion 2 (the personification
escalates three beats and pays off on "root access"). #10 is the runner-up.
