# Numeric tables

Applies to financial tables, metrics tables, usage and billing tables, and tabular numbers inside chat answers.

Source: Arjun Mahesh, x.com/arjmahesh/status/2111841375343743142 (2026-11-17), plus standard financial-table practice. The `numericCells` probe was verified on a fixture on 2026-11-17. The other details were not verified on a shipped component yet.

## Details

1. **Use tabular figures.** Proportional digits make columns ragged and make values jitter when they update. Set `font-variant-numeric: tabular-nums` on numeric cells, or use the mono face.
   - Check: `numericCells` is empty.

2. **Right-align numbers and their headers.** Digits of the same magnitude then line up. Left-align text columns. Never center numbers.

3. **Use one precision per column.** `12.1%` above `3%` hides the comparison. Pad to the same number of decimals so decimal points align.

4. **State the unit once.** Put the unit and scale in the header ("Revenue, $M") when every row shares it. Repeat a unit in cells only when rows differ.

5. **Use the domain's notation.** Finance: negatives in parentheses or with a true minus sign (−, not a hyphen), basis points as "bps", multiples as "12.4x", fiscal periods as "FY25" and "Q3 FY25". Keep a negative's closing parenthesis outside the digit alignment so digits still line up.

6. **Show a missing value as an en dash.** Never a blank, `0`, `N/A` in one row and `-` in the next, `NaN`, or `undefined`.

7. **Do not rely on red and green.** Add a sign, an arrow, or parentheses. Check both color modes and forced colors.

8. **Identify entities the way the reader knows them.** Company name with ticker and logo. Put third-party logos on a fixed-size well so mixed logo shapes do not break row height or the text edge.

9. **Keep the identifier column and the header visible.** On narrow screens the table scrolls sideways inside its own container; pin the first column and use a sticky header. The page itself must not scroll sideways.
   - Check: `pageOverflowX` is false at 360px, and the first column stays in view at full scroll.

10. **Truncate text columns, never numbers.** A truncated number is a wrong number. Let the text column give up width first and keep the full string available.

11. **Mark totals and subtotals with weight and a rule.** Not with a background color alone.

12. **In a chat answer, put the answer above the table.** One direct sentence with the key number, then the table, then citations. Cut preamble. Make citations short, scannable markers next to the claim they support.

13. **Label what a number is and when.** Period, currency, and whether it is reported, estimated, or trailing. A figure without a period is not usable.
