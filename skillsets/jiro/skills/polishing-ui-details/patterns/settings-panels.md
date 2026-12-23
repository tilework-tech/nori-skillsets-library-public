# Settings panels

Applies to settings drawers, preference sheets, and any list of on/off settings with a fixed header or footer.

Source: a settings drawer polish pass on a production web app (2026-11-18). Every detail below was verified in Chrome on that date, with touch emulated. The `visualizing-ui-ux-polish` kit replays this pass.

## Details

1. **One row per setting, grouped under a few headers.** A header plus a card for every setting doubles the height and repeats the title. Group related rows in one outline with a hairline between rows.
   - Check: count the settings fully visible in the 390-wide capture before and after. The drawer went from 2.7 to 4.

2. **The whole row is the target.** A 38×26px switch at the end of a 345px row wastes the row. Put the click handler on the row, and stop the switch's own click from firing it twice.
   - Check: click the label text and the description text. The switch changes.
   - Check: drag-select the description. The switch does not change.

3. **Name the switch by its visible label and describe it by its description.** Use `aria-labelledby` and `aria-describedby`, not a separate `aria-label` that drifts from the visible text. The label never changes with the state.
   - Check: `getByRole('switch', { name: '<visible label>' })` finds it, and `toHaveAccessibleDescription` matches the description.

4. **One control pattern for every on/off setting.** A status badge plus an "Enable" button beside rows that use switches reads as two kinds of setting. A setting gated by a browser permission is still a switch.

5. **A setting that cannot be changed keeps its switch and says why.** Blocked, unsupported, or still loading: keep the switch in place, set `aria-disabled="true"` (not `disabled`, so it stays focusable), and put the reason in the description.
   - Check: Tab reaches the switch, and a click changes nothing and sends no request.

6. **Hold the description while a status loads.** A row that shows "Checking" with no description grows by two lines when the answer arrives. Show the final description from the start.
   - Check: capture the loading state and the loaded state. Row heights are equal.

7. **Forced colors erase a switch drawn with backgrounds.** On and off become identical. Set `forced-color-adjust: none` on the track and paint it with system colors (`ButtonText`, `Highlight`, `HighlightText`, `GrayText`). Override the hover rule inside the same block.
   - Check: capture with forced colors, one switch on and one off. They differ.

8. **A 44px hit area does not need a 44px control.** Enlarging footer buttons to 44px on a phone made the footer taller and hid a setting. Keep the visual size and extend the hit area with an absolutely positioned `::after`. Make the extension smaller than half the gap to the next control.
   - Check: the probe still lists the control under `smallTargets`, because it measures the element box. Measure the effective area with `document.elementFromPoint` walking out from the control's center.
   - A `<select>` cannot have a pseudo-element. Give it the full height on touch.

9. **A fixed footer needs an escape on short screens.** A 165px footer left 170px for settings on a phone on its side, and 1.3 cards at 200% zoom. Below about 600px of height, let the whole panel scroll and the footer follow the list.
   - Check: capture at 844×390 and at 200% zoom. At least three settings are visible.

10. **Fade both edges of a list that scrolls, and make the fade taller than the largest gap.** A fade is a mask, so it shows only where there is text. A 32px fade can land wholly in the gap between two sections and show nothing. Make it taller than the gap plus a heading (56px here). Fade the top edge too, once the list has moved.
    - Drive each edge with its own scroll-timeline animation and an `animation-range` in lengths (`0px 3.5rem` and `calc(100% - 3.5rem) 100%`), so the fade grows with the distance scrolled. One animation over percentages gives a list that overflows by 30px a full fade after 3px.
    - Set `scroll-padding-block` to the fade height, so a focused control clears it.
    - Check: read the two custom properties at scroll 0, 20px, one fade height, and the end. Capture a state short enough not to scroll.

11. **A drawer is a modal: prove it with the keyboard.** Focus moves in on open, Tab and Shift+Tab stay inside, Escape and the scrim return focus to the opener, and the page behind does not scroll.
    - Check: open with Enter, press Tab 40 times, and assert `document.activeElement` is inside the dialog each time. Press Escape and assert the opener has focus.
    - Check: wheel over the header and over the scrim. `window.scrollY` stays 0.
    - The capture script's Tab walk starts outside the drawer. A first stop that is `obscured: true` means there is no focus trap.

12. **Cap a count badge and keep the real number in the name.** A 7-digit count covers the next button. Show "99+" and keep the full count in the accessible name.

13. **Selects need 16px text on touch.** Below 16px, iOS zooms the page when the field takes focus. This is from the platform rule and was applied, not observed: touch was emulated in Chrome.

14. **Limit a description to two lines, and give the rest without moving anything.** Clamp with `line-clamp: 2`. When the text is cut short, show the whole of it in an overlay over the neighbouring rows: after the pointer rests, on a long press, and when Tab reaches the control. Keep the full text in the DOM as the `aria-describedby` target. Write the built-in copy to fit two lines at 360px first; the overlay is for content you do not control.
    - A touch pointer fires `pointerleave` when the finger lifts. Close on `pointerleave` only for a mouse, or the long press closes what it opened.
    - The click that ends a long press must not toggle. Time-box that guard (400ms). A flag that waits for the click sticks when no click comes, and swallows the next tap.
    - Allow about 10px of finger movement before you cancel the press.
    - Escape closes the overlay first and stops there; a second Escape reaches the dialog.
    - Check: send real touch events (`Input.dispatchTouchEvent` over CDP), not synthetic pointer events. A unit test that omits `pointerleave` passes on a state no browser produces.

15. **A status list reads down fixed columns.** A status icon of one width, the name, then the status in words, on every row. Put the rows that need attention first and the totals beside the heading. Show the first five and link to the rest.
    - Do not use brand marks as the leading column unless every row has one. Rows without a mark push their names out of line.
    - Check: measure the left edge of each icon and each name. They are equal down the list.

16. **Use one heading style per product, and check the page next door.** The drawer had mono caps headings while the product's full pages used sans. Before you style a heading or label, open the nearest full page and match it.

## Fixture notes

- Render a drawer on a page that has content behind it and a button that opens it. Without them, focus return and scroll lock cannot be checked.
- Answer `/api/*` inside the fixture page, not with Playwright routes. The capture script loads plain URLs.
- A blank row for a non-Latin name can be a missing font on the capture machine, not a defect. Check `fc-list :lang=ja` before you report it.
