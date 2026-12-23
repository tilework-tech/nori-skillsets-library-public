# Audit axes

Check every axis. Each line is a check. A check passes only when you saw it pass in the browser.

## 1. Input mode

**Mouse**
- Every interactive element has a hover state and a pointer cursor where the platform expects one.
- The hit area covers the whole visible control, including its padding and label.
- Nothing appears or disappears under the pointer in a way that moves the next click target. A control that becomes unavailable stays in place, disabled, while the pointer is on it.
- Horizontal scroll regions are reachable without a trackpad: buttons, a visible scrollbar, or shift-wheel plus a visible cue.

**Touch**
- Targets are at least 44×44px, or have 44px of hit area through padding. Adjacent targets do not overlap.
- Nothing is available only on hover. Tooltips, row actions, and edit affordances have a touch path.
- Scroll regions scroll with one finger and do not trap the page scroll. Check `overscroll-behavior` on nested scrollers.
- Content clears the notch and home indicator (`env(safe-area-inset-*)`), and the on-screen keyboard does not cover the focused field.
- Inputs use at least 16px text on iOS, so focus does not zoom the page. Use the right `inputmode` and `autocomplete`.

**Keyboard**
- Tab order follows visual order. Every action reachable by mouse is reachable by keyboard.
- Every stop shows a focus indicator in both color modes. Use `:focus-visible`.
- The focused element is fully visible: not under a sticky header, a fade, or an overlay. Set `scroll-padding` and `scroll-margin`.
- Composite widgets (tabs, menus, grids, listboxes) use one tab stop and arrow keys. Escape closes popups and returns focus to the trigger.
- Decorative and duplicate controls (scroll chevrons, icon twins of a text link) are out of the tab order.

**Screen reader**
- Controls have an accessible name. Icon-only buttons have `aria-label`.
- State is exposed: `aria-selected`, `aria-expanded`, `aria-current`, `aria-disabled`, `aria-sort`.
- Status changes that happen without navigation use a live region.
- Meaning carried by color or an icon also exists as text.

## 2. Viewport

- No sideways page scroll at 360px. No element is clipped at any width.
- Check one pixel on each side of every breakpoint. Layout must not jump or show two layouts at once.
- At 1920px, line length stays readable (about 45 to 90 characters) and content does not strand in a corner.
- Dense desktop rows become stacked rows on phones. Keep the primary identifier and the status on screen; move secondary fields to a second line.
- At 200% zoom the component reflows and loses no content or action.
- Sticky headers, footers, and action bars leave the content they cover reachable.

## 3. Color and contrast

- Both light and dark are designed, not inverted. Check borders, dividers, disabled states, shadows, and images in each.
- Text meets 4.5:1 (3:1 for large text). Non-text boundaries that carry meaning, focus rings, and icons meet 3:1.
- Hover, selected, focused, and disabled are four different, distinguishable looks in both modes.
- Forced colors mode keeps every boundary and state visible. Borders drawn with `box-shadow` or background color vanish there; add a transparent `border` or `outline`.
- Color is never the only signal. Status has an icon or text.
- Third-party logos and charts stay legible on both backgrounds.

## 4. Content states

- **Empty:** says what belongs here and offers the next action. No bare headers over nothing.
- **One item:** no orphan dividers, plural labels, or pagination.
- **Overflow:** long strings truncate with an ellipsis and stay readable somewhere (title, expand, or wrap). Many items scroll or paginate inside a bounded region.
- **Loading:** the layout holds its final size. Content does not pop in; hold the surface until it is ready, then fade it in. No layout shift when data arrives.
- **Error:** says what failed and what to do. A failed refresh keeps the last good data on screen.
- **Partial and stale data:** missing values show a consistent placeholder (an en dash), never `undefined`, `NaN`, `null`, or a blank that looks like zero.
- **Mutation:** an action shows that it is in progress, cannot fire twice, and confirms the result. Destructive actions ask first or offer undo.

## 5. Scannability

- The answer or primary value comes first and is the strongest thing on screen.
- Elements share edges. Check left edges of text, baselines across a row, and icon columns down a list.
- Numbers that are compared sit in columns with tabular figures, right aligned, at one precision, with the unit stated once.
- Repeated rows have the same structure in the same order. Status sits in a fixed position.
- Group with space first, then a hairline. One level of emphasis per group.
- Labels are short and say what the thing is. Cut filler words.
- Timestamps use one format. Relative time has the absolute time on hover or tap.

## 6. Affordances and feedback

- A thing that scrolls shows that it scrolls: a fade, a partly visible next item, or a scrollbar.
- A thing that can be clicked looks clickable. A thing that cannot does not.
- A disabled control can explain why (tooltip or adjacent text) and stays focusable when it does.
- Navigation is a link (`<a href>`), so Back, open-in-new-tab, and copy-link work. Actions are buttons.
- The current location or selection is marked, and survives a reload when it is part of the URL.
- Every action gives feedback within 100ms, even when the result takes longer.

## 7. Motion and stability

- Nothing moves that the user did not move. Reserve space for conditional content: errors, hints, badges, scrollbars (`scrollbar-gutter: stable`).
- Transitions are 200ms or less and animate opacity and transform only.
- `prefers-reduced-motion` removes travel and keeps the state change.
- Rapid input is safe: double click, fast tab switching, and typing during a refresh do not break state or reorder content under the pointer.
