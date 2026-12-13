# 04: Polished, mobile-friendly UI

**What to build:** All three screens (deck list, deck page, study mode) get a deliberate visual design using the frontend-design skill. Visual direction: calm study app, warm off-white background, one strong accent colour, a big readable card in the centre of study mode that flips to show the answer, and clear "Got it" / "Missed it" buttons. It must work well on a phone screen. No behaviour changes; the existing tests keep passing untouched.

**Blocked by:** 03: Study mode with Leitner boxes.

**Status:** ready-for-agent

- [ ] A plan listing the components is shown and approved before coding
- [ ] Warm off-white background with one strong accent colour used consistently
- [ ] Study mode shows a large centred card that flips between front and back
- [ ] "Got it" and "Missed it" buttons are large and clearly distinguishable
- [ ] Layout works on a phone-width screen (no horizontal scrolling, tappable buttons)
- [ ] Error messages and the empty states are styled and readable
- [ ] No tests are deleted or weakened; `npm test`, `npm run lint` and `npm run build` pass
