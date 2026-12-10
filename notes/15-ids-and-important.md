# 15 IDs & !important

Course time 02:46:01–02:56:56

## [ID and class selector specificity](https://master.dev/courses/web-development-v3/ids-important/?t=0)

In CSS, `#site-brand` matches the element with `id="site-brand"`. Each HTML ID must occur only once per document. In a specificity comparison, `#site-brand` has weight `(1, 0, 0)` and `h1.branding.featured` has weight `(0, 2, 1)`. The ID column decides the comparison before class or type counts are considered. For reusable styling in my blog, a class such as `.branding` makes sense.

## [Declaration priority](https://master.dev/courses/web-development-v3/ids-important/?t=180)

Given `<h1 id="site-brand" class="branding" style="color: purple">Hakan's Blog</h1>`:

```css
#site-brand { color: navy; }
.branding { color: teal !important; }
```

The heading is teal. The important author declaration takes precedence over the normal inline declaration. Without `!important`, the heading becomes purple. Without the inline style as well, the ID selector gives it the navy color, assuming the stylesheet rules are in the same layer. The flag changes the priority of that declaration. When two important author declarations in the same layer compete, the selector specificity decides, followed by stylesheet order if all remaining criteria tie. Developer tools show which declarations were overridden.

## [Framework component overrides](https://master.dev/courses/web-development-v3/ids-important/?t=394)

For ordinary styles in the same cascade layer, the framework stylesheet comes first and my stylesheet second. A custom class such as `class="btn blog-button"` gives me a target for the custom rules. If the framework selector has greater specificity, inspecting it helps me choose a focused selector such as `.btn.blog-button`. Later source order resolves a tie in earlier cascade criteria.

## Testing priority in stages

The specificity tuple counts ID, class and type components independently. Even a long list of classes cannot carry over into the ID column. Inline declarations are a separate precedence case, and !important changes the priority of a declaration before specificity is compared. I can experiment with a blog heading to see how these rules interact in ordinary author CSS.

```html
<h1 id="site-brand" class="branding" style="color: purple">
  Hakan’s Blog
</h1>
```

```css
#site-brand { color: navy; }
.branding { color: teal !important; }
#site-brand { color: crimson !important; }
```

With these unlayered author rules, crimson wins because both important declarations compete and the ID selector is more specific. If the last rule is removed, teal wins over the normal inline style. If the importance flag is removed from the class declaration too, the inline purple wins. Without the inline style, the remaining normal ID rule supplies navy.

## Working with framework styles

If I later use Bootstrap, a custom CSS file linked after the framework and a descriptive class on my component give me a convenient starting point. For normal declarations in the same layer, a selector with equal specificity wins if it appears later. I can inspect the framework selector and adjust my own selector only as far as necessary. Important user declarations can override author-important declarations, and CSS transitions also have their own precedence, so !important is best treated as a deliberate choice. The main thing I want to retain from this lesson is a manageable stylesheet that is easy to debug.

**Practice.** Toggle declarations individually in DevTools and observe the winning color in Computed. This makes the cascade easier to follow before I write more selectors.

## Lesson quiz review

- **Which selector is more specific?** Specificity is compared from left to right as `(IDs, classes, types)`. An ID is `(1, 0, 0)` and a class is `(0, 1, 0)`. The quiz's hundreds and tens are a memory aid. Ten classes still count as `(0, 10, 0)`.
- **What does `!important` do?** It changes a declaration's priority before selector specificity is compared. The quiz's “thousands place” is shorthand for that higher priority. An important author stylesheet declaration can win over a normal ID rule or a normal inline declaration.
- **How are conflicts resolved?** For competing stylesheet declarations, the cascade first considers origin, importance, and layer. If those criteria tie, specificity decides. The later declaration wins when all earlier criteria also tie, including scoping proximity when relevant.
- **Why use ID selectors sparingly in stylesheets?** Their high specificity makes later overrides harder. Reusable class rules make styles easier to change and debug.
- **How do you customize Bootstrap?** In the HTML `<head>`, my CSS goes after Bootstrap. For normal rules in the same layer, the matching selector needs equal or greater specificity. My own class, such as `blog-button`, targets the intended component.

[MDN — `!important`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/important)
