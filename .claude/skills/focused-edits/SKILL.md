---
name: focused-edits
description: Change only the code for the topic being discussed. Use on every code change in this repo, for edits, fixes, tweaks and new features. Keeps diffs small, code simple and token use low.
---

# Focused edits

Change only what the current request is about. Nothing else.

## Rules

1. **Stay on topic.** Touch only the files and lines the request needs. If you notice
   something else worth fixing, mention it in one line. Don't fix it.
2. **Edit, don't rewrite.** Use small `Edit` replacements. Never rewrite a whole file
   to change a few lines.
3. **Reuse first.** Use the existing components, tokens and patterns. Create something new
   only when nothing existing fits, or when the same thing now repeats.
4. **Rework only when needed.** Refactor only if the request can't be done cleanly without it,
   or the user asks. Say why before doing it.
5. **Keep code simple.** Plain names, few layers, no clever tricks. Someone should be able to
   open the file and edit it by hand.
6. **Read only what you need.** Search first (`grep`), then read the relevant part of a file
   with offset/limit. Don't reread files you just edited.
7. **Short replies.** Say what changed and where. No long recaps.
8. **Respect removals.** It's okay if the user removes or undoes something you changed.
   Treat the file as it is now. Don't add it back or ask why.

## Before you finish

- Is every change tied to the request? Undo anything that isn't.
- Did formatting, renames or reordering sneak in? Remove them.
