# 14 CSS Cascade

Course time 02:34:12–02:46:00

## [Linking a stylesheet](https://master.dev/courses/web-development-v3/css-cascade/?t=20)

For my blog, the two pages can share a stylesheet by including `<link rel="stylesheet" href="styles.css">` in their `<head>`. This example assumes the HTML and CSS files are in the same folder.

## [Conflicts are resolved per property](https://master.dev/courses/web-development-v3/css-cascade/?t=117)

The cascade determines which declaration supplies the value for each property on an element. Example markup: `<h3 class="title featured">A walk with the dogs</h3>`. Both of these normal rules are in the same cascade layer:

```css
.featured {
  color: #9f1239;
  border: 1px solid #444;
}

.title {
  color: #0f766e;
}
```

Both selectors have specificity `(0, 1, 0)`. With all other cascade criteria tied, the later `.title` declaration supplies the color. The border comes from `.featured`. Changing the order of the class names in the HTML has no effect on the result.

## [Specificity of matching selectors](https://master.dev/courses/web-development-v3/css-cascade/?t=266)

Specificity is compared from left to right as a tuple of ID, class, and type counts. Attribute selectors and pseudo-classes usually count in the class column, and pseudo-elements count in the type column. One class outweighs a selector made entirely of type selectors, such as `article h3`. Adding a matching rule with a more specific selector can change the color even if that rule comes earlier in the stylesheet.

| Selector | Specificity | What it matches |
| --- | --- | --- |
| `article h3` | `(0, 0, 2)` | An `h3` inside an `article` |
| `.title` | `(0, 1, 0)` | An element with the `title` class |
| `h3.title` | `(0, 1, 1)` | An `h3` with the `title` class |
| `.title.featured` | `(0, 2, 0)` | One element with both classes |
| `.title .featured` | `(0, 2, 0)` | A `featured` descendant of an element with the `title` class |

The full cascade also considers origin, importance, and layer before comparing specificity, and scoping proximity before source order.

## Predicting the cascade on a blog title

I find it easier to reason about the cascade with one property at a time. In this example the featured title matches both a type-plus-class selector and a two-class selector. The CSS rules share the same author origin, normal importance and layer. The selector with two classes has higher specificity, so its color applies even though it appears earlier. The font size comes from the other matching rule.

```html
<h3 class="title featured">Learning CSS</h3>
<h3 class="title">Walking in Munich</h3>
```

```css
.title.featured { color: #0f766e; }
h3.title { color: #334155; font-size: 20px; }
```

For the first heading, specificity (0,2,0) beats (0,1,1) for color. For the second heading, only h3.title matches, so it uses #334155. Both have a 20px font size. If I write .title .featured with a space, it looks for a descendant and these headings no longer satisfy that selector.

## Debugging conflicting styles

DevTools is a useful way to find the declaration that wins for a particular property. In the Styles panel, declarations overridden by the cascade are normally crossed out; the Computed panel shows the resolved property value. Before making a rule more specific, I can check whether it matches the element, whether it competes with a declaration in a different origin or layer, and which declaration appears later if the other criteria tie. Keeping everyday selectors simple makes future changes easier.

**Practice.** Swap the two CSS rules in the example. With equal origin, importance and layer, the featured title still has the teal color because its selector has higher specificity.

## Lesson quiz review

- The cascade resolves conflicts per property. Different matching rules can supply the color and border.
- With all earlier cascade criteria tied, the last declaration in stylesheet order wins.
- A class selector has greater specificity than a selector made up only of element types.
- Brian recommends starting with one class and keeping examples to about one to three classes per element for readability. HTML allows more.
- A linked CSS file allows styles to be shared across HTML pages.

[Course notes — Selectors and the Cascade](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/css/selectors-and-the-cascade) · [MDN — Introduction to the CSS cascade](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction)
