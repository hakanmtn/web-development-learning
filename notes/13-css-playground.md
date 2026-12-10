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

## Testing selectors against actual markup

The playground makes it easy to see which elements a selector matches. I can start with a shared rule for all paragraphs, then give one phrase a class. A type selector affects every matching element; a class selector can match individual instances across tag types. For a specific piece of text, a span creates an inline target. If the text has semantic emphasis, em communicates that meaning to the browser.

```html
<p class="summary">Status: <span class="urgent">Open</span></p>
<p class="summary">Status: Resolved</p>
<ul class="status-list">
  <li>Open</li>
  <li>Resolved</li>
</ul>
```

```css
p { color: #334155; }
.urgent { color: #9f1239; font-weight: bold; }
.summary { border: 1px solid #cbd5e1; }
.status-list { list-style: square outside; }
```

Both paragraphs get a border and the shared text color. The span's own color declaration gives the word Open a different color and weight. The border is on the paragraph; the span does not inherit it. The list shows square markers outside the list-item boxes.

## From a playground to reusable blog styles

I want class names to describe the component or its role. A post-title class remains useful after a design change, while a name tied to a specific color becomes misleading. Inline style attributes are useful to understand in small demonstrations, but repeated rules become easier to maintain in a stylesheet. In my blog, a single class for each post title means the CSS can later change every title together. A general type selector works when I deliberately want the same default for all links or headings.

**Practice.** Change the p selector to .summary and add a third paragraph without that class. The third paragraph will no longer be matched by the shared rule.

## Lesson quiz review

- A `span` groups an inline fragment for styling.
- A leading dot selects a class. A type selector such as `a` targets elements by tag. Classes allow a selected group to share a style.
- Purpose-based class names such as `branding`.
- `color` and `font-family` inherit by default. A separate frame requires a `border` on that element.
- `list-style` is the quiz answer for changing list markers. `list-style-type` is its more specific property for the marker type.
