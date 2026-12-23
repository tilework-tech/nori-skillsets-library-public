# Scrolling tabs

Applies to tab bars, filter chip rows, segmented controls, and any single-row list that scrolls sideways.

Source: Diego Haz, x.com/diegohaz/status/2122396486835020227 (2026-11-17). The fade CSS below was verified in Chrome on 2026-11-17. The chevron and focus details are from the source and were not re-verified.

## Details

1. **Hide the scrollbar, then replace what it told the user.** A horizontal scrollbar under tabs looks bad. Hiding it removes the only cue that more tabs exist, and removes the only way a mouse user can scroll. Details 2 and 3 replace both.
   - Check: `scrollersWithoutScrollbar` lists the row with `scrollbarHidden: true`. Then confirm details 2 and 3 exist.

2. **Fade the edge that has more content.** Fade only the side that can scroll. No fade at the start edge when scrolled to the start. No fade at all when the tabs fit.
   - Use a CSS mask driven by a scroll timeline. No JavaScript.
   - Check: capture at scroll start, middle, and end. Capture a width where all tabs fit.

   ```css
   @property --fade-start { syntax: "<length>"; inherits: false; initial-value: 0px; }
   @property --fade-end   { syntax: "<length>"; inherits: false; initial-value: 0px; }
   @keyframes fade-edges {
     0%       { --fade-start: 0px;  --fade-end: 48px; }
     5%, 95%  { --fade-start: 48px; --fade-end: 48px; }
     100%     { --fade-start: 48px; --fade-end: 0px; }
   }
   .tabs {
     overflow-x: auto;
     scrollbar-width: none;
     mask-image: linear-gradient(to right,
       transparent, #000 var(--fade-start),
       #000 calc(100% - var(--fade-end)), transparent);
     animation: fade-edges linear both;
     animation-timeline: scroll(self inline);
   }
   ```

   When the row does not overflow, the scroll timeline is inactive and both fades stay at 0px. Check browser support for `animation-timeline` against the repo's browser targets before you ship it. Without support the row has no fade, so add a scroll-listener fallback if a target browser lacks it.

3. **Show chevron buttons on hover-capable devices only.** Touch users swipe; chevrons there waste space. Gate them with `@media (hover: hover) and (pointer: fine)`. Render a chevron only on a side that can scroll.

4. **Keep a spent chevron in place while the pointer is on it.** When the user clicks the chevron until the row reaches the end, removing the chevron puts the tab underneath it under the pointer, and the next click selects that tab by mistake. Keep the chevron disabled at low opacity while it is hovered. Remove it when the pointer leaves.
   - Check: click the end chevron repeatedly past the end. No tab activates.

5. **Keep chevrons out of the tab order.** They duplicate arrow-key and scroll behavior. Set `tabindex="-1"` and `aria-hidden="true"`.

6. **Keep the focused tab clear of the fade and the chevrons.** Set `scroll-padding-inline` on the row to at least the fade width plus the chevron width. Keyboard focus then scrolls each tab fully into the clear area.
   - Check: the `keyboard` report shows no stop with `obscured: true`. Tab or arrow through every tab and look at the first and last.

7. **Scroll the selected tab into view on load and on selection.** A selected tab hidden off-screen reads as no selection. Use `scrollIntoView({ inline: "nearest", block: "nearest" })`.

8. **Size the tabs for touch.** 44px tall hit area on touch widths, even when the visible label is smaller.

9. **Show a partial tab at the edge where possible.** A cut-off label is a stronger scroll cue than a fade alone. Avoid widths where the last visible tab ends exactly at the edge.
