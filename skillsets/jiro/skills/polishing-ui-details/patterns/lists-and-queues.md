# Lists and queues

Applies to task queues, job lists, inboxes, and any list of items with a status and row actions.

Source: a production task-queue redesign that shipped after 5 rounds of feedback. These details come from that pull request's description.

## Details

1. **Status is an icon plus text.** Not color alone, and not a pill. Use a short fixed vocabulary ("Next up", "Awaiting review", "Waiting").

2. **Every cell in a row shares one line box.** Give icons, text, badges, and menu buttons the same line height and vertical alignment. Mixed line boxes are why icons sit 1 to 2px off the text baseline.
   - Check: zoom a screenshot to 400% and compare icon centers with the text x-height across a row.

3. **Status icons sit in one fixed-width column.** On phones too. Icons of different widths otherwise push each label to a different x position.
   - Check: measure the left edge of each status icon and each label in the 360 and 390 captures. They must be equal down the list.

4. **A phone row is two lines, not a squeezed table.** Line one: the identifier. Line two: status and secondary fields. Keep the position number and the row menu on screen.

5. **Filters show counts.** "All 12 · Ready 3 · Held 2" answers the question before the user filters.

6. **Place numbers have no gaps.** When some items are hidden from this viewer, show a gap row that says so. Do not renumber and do not skip numbers silently.

7. **Destructive actions live in a row menu and ask first.** A bare Cancel button on every row invites a misclick, and worse on touch.

8. **Counts stay true after an action fails to refresh.** Update local totals when the action succeeds, so a failed re-fetch does not leave a phantom row or a wrong count.

9. **A summary that leads to the full list is a link.** Use `<a href>`, so phone Back returns to where the user was.

10. **A summary shows a few items and the totals.** "N waiting · M visible", the first 3 items with their place in line, and "View all". Hide the summary when a larger panel takes its space.

11. **Zebra stripes or hairlines, sized for both color modes.** A stripe that reads in light mode often vanishes in dark. Check both.

12. **Hold the surface until it is ready.** No pop-in and no skeleton that changes height. Hold, then fade in.
