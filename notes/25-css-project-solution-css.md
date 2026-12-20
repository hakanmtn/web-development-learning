# 25 CSS Project Solution: CSS

Course time 04:17:08–04:35:15 · [Watch lesson](https://master.dev/courses/web-development-v3/css-project-solution-css/)

Brian styles the markup from the previous lesson with Grid at two levels. Flexbox aligns the brand bar and the contents of the totals section. My Coffee Masters version also uses Grid for the page and individual product rows.

## Measuring the border box

The universal `box-sizing: border-box` rule makes a declared `width` include the content, padding and border. Margin sits outside that box. The padding on `.page` and the full-width inputs therefore counts toward their `width: 100%`. In my project I applied this rule to `#customer` and `#card`.

## The page grid and brand bar

`.page` gives the two columns equal shares with `1fr 1fr`. The first area row is `"order payment"`. The second is `"total total"`, so the totals span both columns. My version assigns Name and Payment their own Grid areas. In the lesson, Flexbox centers the brand in `.main-nav` and `position: relative` with `top: 3px` nudges the logo down.

## A nested grid for each product

Each `.item` uses `1fr 8fr 1fr`. The title and options stack in the middle. Quantity and price repeat in the area map, so both span the two rows. My `.items-bought` uses `auto 1fr auto` to size the outer columns to their content. Both versions use `:last-child` to remove the final divider.

## Overlapping labels, transparent inputs and CCV width

`position: relative` on `.input-group` makes it the positioning reference for the absolute label. The `left: 25px`, `top: -7px` and `padding: 0 2px` values match my version. The label background covers the border under the text. The input background uses `rgba(0, 0, 0, 0)` so the card color shows through.

The rule `.short-input { width: 200px; }` does not match the `short-inpurt` class in the lesson 24 snippet. The CCV input gets `width: 100%` from `.user-input`. Using `class="user-input short-input"` lets the later `.short-input` declaration set the width to `200px`.

## Totals and checkout button

`.total` stacks the table and button with Flexbox. The table has a `max-width` of `500px`. `.totals-table td:last-child` selects the last cell in each row, and `text-align: right` aligns the amount within that cell. `.final-totals` makes the last row bold. The lesson button uses `width: 100%`. My version uses Flexbox rows for the totals and a button width of `94%`.

## Rearranging Grid areas on narrow screens

Brian tests `order`, `payment` and `total` in one column using the browser’s device view. A media query can apply the same arrangement by setting `grid-template-columns: 1fr` and giving each area its own row in `grid-template-areas`.

## Quiz review

- **Which CSS declaration makes element sizes easier to calculate?** `box-sizing: border-box` includes padding and borders in the declared width.
- **How do I make an input background fully transparent?** Use `background-color: rgba(0, 0, 0, 0)`. Alpha `0` lets the card show through while text and borders remain visible.
- **How do I turn a square into a circle?** With equal width and height, `border-radius: 50%` is enough. The quiz’s `100%` also works because the browser scales down overlapping corner radii.
- **How do I center content on both axes with Flexbox?** Use `display: flex` with `justify-content: center` on the main axis and `align-items: center` on the cross axis.
- **What does the `a` in `rgba()` stand for?** Alpha. `0` is fully transparent and `1` is fully opaque. Modern `rgb()` also accepts alpha, as in `rgb(0 0 0 / 0.2)` for the lesson’s card shadow.
- **What layout technique did the lesson use for the page?** CSS Grid. `.page` uses `display: grid` and `grid-template-areas` to place the main sections.
- **How do I align text to the right inside a cell?** `text-align: right` aligns the text within the cell. In Flexbox, `justify-content` aligns items along the main axis.

## Sources

- [Course CSS walkthrough](https://master.dev/courses/web-development-v3/css-project-solution-css/)
- [My Coffee Masters CSS](../coffee-masters/style.css)
- [MDN rgb()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/rgb)
