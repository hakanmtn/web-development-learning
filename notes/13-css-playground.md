# 13 CSS Playground

Course time 02:20:12–02:34:11

## [Type selectors in CodePen](https://master.dev/courses/web-development-v3/css-playground/?t=0)

CodePen lets me edit the HTML and CSS panels and watch the preview. The JavaScript panel can stay closed for this exercise. A type selector such as `h1` matches every element of that type. In the demo, changing `font-size` or `text-align` in the `h1` rule changes both headings. A type selector is useful for a shared default, such as a consistent style for all links.

## [Styling part of a line](https://master.dev/courses/web-development-v3/css-playground/?t=169)

A `span` is a generic inline container. A phrase inside a `span` can have its own style within a paragraph. `em` indicates semantic emphasis.

## [Properties and inheritance](https://master.dev/courses/web-development-v3/css-playground/?t=225)

A nested heading can inherit the parent's `color` and `font-family` when it has no value of its own for those properties. A `border` on the parent draws a frame around that element. A separate frame requires a border on the heading itself.

## [List markers](https://master.dev/courses/web-development-v3/css-playground/?t=294)

The `list-style` shorthand changes markers. Examples include `square` for bullets, `none` to hide markers, and `upper-roman` for ordered lists. `list-style-type` sets the marker type specifically, and `list-style-position` controls whether the marker sits inside or outside the list item's principal box.

## [Reusable class selectors](https://master.dev/courses/web-development-v3/css-playground/?t=560)

```html
<h1 class="branding">Hakan's Blog</h1>
<p>Read the <span class="branding">Hakan's Blog</span> archive.</p>
```

```css
.branding {
  color: #0f766e;
}
```

The leading dot makes `.branding` a class selector. Both elements match because their HTML `class` contains `branding`. I prefer class names that describe the element's role, so the name still makes sense when the color changes. Keeping the rule in the stylesheet lets both elements share it without repeating a `style` attribute in the HTML.

## Lesson quiz review

- A `span` groups an inline fragment for styling.
- A leading dot selects a class. A type selector such as `a` targets elements by tag. Classes allow a selected group to share a style.
- Purpose-based class names such as `branding`.
- `color` and `font-family` inherit by default. A separate frame requires a `border` on that element.
- `list-style` is the quiz answer for changing list markers. `list-style-type` is its more specific property for the marker type.
