# 23 CSS Project

Course time 04:02:21–04:12:02 · [Watch lesson](https://master.dev/courses/web-development-v3/css-project/)

## Reading the Coffee Masters brief

This is a practice checkout page for a coffee shop. Brian asks me to build the HTML and CSS from a design reference and provides the logo and a small input example. I can use sample prices and a static order button for the first pass. Brian cares more about the general layout than an exact match.

| Area | Contents |
| --- | --- |
| Top | A logo and the Coffee Masters heading. |
| Left | An Items card with quantities, item names, options and prices. |
| Right | A Name card above a Payment card. |
| Bottom | Subtotal, tax, total and a wide Place order button. |

## Starting with HTML, then assigning layout

I would use a page heading, headings for the three cards, a list for the items and labels for the inputs. I can open the plain HTML first to check that the reading order makes sense. If a form wraps the checkout, the summary and button can follow the two-column section in the same form.

I can carry the newspaper approach into this project. Grid can place the item card on the left and the stacked form cards on the right. Flexbox fits smaller groups, such as a logo beside the heading or the price on the right of a single item row. I can set up these relationships before changing fonts and colors.

## Adding the visual styles

I can give the cards breathing room with padding, soften corners with `border-radius`, and add a subtle `box-shadow`. I can load Open Sans in the `<head>` and set `font-family: "Open Sans", sans-serif` in the stylesheet. The fallback keeps the page readable if the web font is unavailable.

## Placing a label over the input border

The small label in the example stays visible above the input while I type. Its `for` matches the input’s `id`, so clicking the label focuses the field. The wrapper is the positioning reference. The absolutely positioned label sits across the border, and its background matches the card to cover the line underneath.

```html
<div class="field">
  <label for="order-name">Name for order</label>
  <input id="order-name" name="order-name" type="text">
</div>
```

```css
.field { position: relative; }
.field input { padding: 0.6rem; }
.field label {
  position: absolute;
  top: 0;
  left: 0.75rem;
  transform: translateY(-50%);
  padding: 0 0.25rem;
  background-color: var(--card-background, white);
}
```

This snippet demonstrates the label only. I set `--card-background` to the same color as the containing card and leave room above the input. In DevTools, switching off `position: relative` shows how the label can lose its local positioning reference.

## Browser practice

Build the plain HTML, arrange the cards, then style one input before reusing the pattern. Compare the result with the reference at a wide width. At a narrow width, check for overflow and try stacking the sections if needed. Click each label to confirm focus and press Tab to check the reading order of the controls.

## Quiz review

- **How do I round corners in CSS?** Use `border-radius`. In Coffee Masters, I used `10px` on cards and `25px` on inputs. The amount of rounding also depends on the size of the element.
- **Which CSS property allows precise positioning?** Use `position` to choose a positioning method, then set offsets such as `top` and `left` from the relevant reference box.
- **How do I load a custom web font?** Add the Google Fonts stylesheet link in `<head>`, before the project stylesheet. Then set `font-family: "Open Sans", sans-serif` in CSS. The generic `sans-serif` family provides a fallback.
- **Where would I use Grid and Flexbox?** I used Grid on `.main` to arrange the cards and span the summary across both columns. I used Flexbox to place the logo next to the heading.
- **How do I make a label overlap the input border?** Set `position: relative` on `.name-group` and `position: absolute` on the label. In the project, `top: -7px` and `left: 25px` place it over the line. The matching card background `#ede1d5` and `padding: 0 2px` cover the line beneath the text.
- **Which HTML element labels a form field?** Use `<label>`. In Coffee Masters, `for="customer"` matches `id="customer"`, so clicking the label focuses the field. `class="customer-label"` gives me a CSS styling hook.
- **How do I make an absolutely positioned element use its parent as the reference?** The quiz answer is to set `position: relative` on the parent. In Coffee Masters, this makes `.name-group` the reference for its absolutely positioned label.
- **What does `left: 25px` do with `position: absolute`?** It places the label `25px` to the right of the containing block’s left edge. In Coffee Masters, that reference is `.name-group`.

## Sources

- [Course brief and logo](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/css/project)
- [Reference design](https://btholt.github.io/complete-intro-to-web-dev-v3/images/coffee_masters.png)
