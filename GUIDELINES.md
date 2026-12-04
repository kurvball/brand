# Usage rules

How Kurvball's open-source marks are built and used. Use the files in this repository rather than redrawing them.

## The family

- **Kurvball** keeps its green tile: Mark Green `#3C9D8E` with a single curve in Deep Forest `#00231F`. Only
  Kurvball's mark has a green tile.
- **Each project** has a white tile with its drawing in Agreement Green `#006F62`, the green Kurvball sets as ink on
  paper. It measures 6.1:1 on white.
- A 1px hairline in `#DCDFD9` edges every project tile at every size, so the white tile shows on white and on paper.

## Construction

Every mark, Kurvball's included, is built the same way:

- a 32-unit tile with corners of 8;
- Kurvball's 24-unit icon grid, set 6 units into the tile;
- one 1.75 stroke with round caps and joins, and no fills;
- a drawing that stays inside 3 to 21 on the grid, where Kurvball's curve runs.

`marks/glyph/` holds each drawing on the 24-unit grid in `currentColor`, so it also works as an icon beside text.

## The lockup

The mark sits beside the project's name in Geist SemiBold, tracked −0.02em, as on kurvball.ca: a 28px mark, 10px of
space, then the name at 17px. Use the files in `lockups/`: `<project>.svg` on light grounds and
`<project>-on-dark.svg` on dark ones. The name is drawn as outlines, so it needs no font.

## Space and size

- Leave clear space of at least a quarter of the mark's height on every side.
- The smallest mark is 16px, in a browser tab. The smallest lockup has a 20px mark.
- On a dark ground, keep the mark as it is and use the `-on-dark` lockup.

## Don't

- Don't recolour a mark: no Mark Green lines, no green tile on a project, no white lines on green.
- Don't outline, rotate, stretch, shadow or animate a mark, or set it on a busy photograph.
- Don't redraw a glyph at another stroke weight, or put two marks in one tile.
- Don't use Kurvball's curve in a project's mark.
- Don't retype a lockup in another font.

## A new mark

1. Draw one thing from the name's world on the 24-unit grid, inside 3 to 21.
2. Use the 1.75 stroke with round caps and joins, four strokes or fewer, and no fills or letters.
3. Check it in a browser tab at 16px before anything else.
4. Add it as `marks/glyph/<project>.svg` and run `pnpm assets <project>`.

## Where each file goes

| Place | File |
| --- | --- |
| Docs header | The theme draws the mark and name; nothing to add. |
| Browser tab | `favicons/<project>/favicon.svg`, `favicon.ico` and `apple-touch-icon.png` in the docs' `public/` folder. |
| README | `readme/<project>-light.png` and `-dark.png` in a `<picture>`, 640px wide. |
| Link previews | `social/<project>.png`, uploaded as the repository's social preview. |
| Slides and posts | `lockups/<project>.svg` or `lockups/<project>-on-dark.svg`. |
