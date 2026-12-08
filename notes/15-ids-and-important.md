# 15 IDs & !important

Course time 02:46:01–02:56:56

## [Compare ID and class selectors](https://master.dev/courses/web-development-v3/ids-important/?t=0)

In CSS, `#site-brand` matches the element with `id="site-brand"`. Use each HTML ID once per document. In a specificity comparison, `#site-brand` has weight `(1, 0, 0)` and `h1.branding.featured` has weight `(0, 2, 1)`. The ID column decides the comparison before class or type counts are considered. For a reusable style, start with a class such as `.branding`.

## [Follow the declaration priority](https://master.dev/courses/web-development-v3/ids-important/?t=180)

Given `<h1 id="site-brand" class="branding" style="color: purple">Hakan's Blog</h1>`:

```css
#site-brand { color: navy; }
.branding { color: teal !important; }
```

The heading is teal. The important author declaration takes precedence over the normal inline declaration. Remove `!important` and the heading becomes purple. Remove the inline style too, and the ID selector gives it the navy color, assuming the stylesheet rules are in the same layer. The flag changes the priority of that declaration. When two important author declarations in the same layer compete, compare their selector specificity and use stylesheet order if the remaining criteria tie. Developer tools show which declarations were overridden.

## [Customize a framework component](https://master.dev/courses/web-development-v3/ids-important/?t=394)

For ordinary styles in the same cascade layer, link the framework stylesheet first and the site's stylesheet second. Add a class you own, such as `class="btn blog-button"`, then use `.blog-button` for the custom styles. If the framework's matching selector has greater specificity, inspect it and use a focused selector such as `.btn.blog-button` when needed. Later source order resolves a tie in earlier cascade criteria.

## Lesson quiz review

- **Which selector is more specific?** Compare `(IDs, classes, types)` from left to right. An ID is `(1, 0, 0)` and a class is `(0, 1, 0)`. The quiz's hundreds and tens are a memory aid. Ten classes still count as `(0, 10, 0)`.
- **What does `!important` do?** It changes a declaration's priority before selector specificity is compared. The quiz's “thousands place” is shorthand for that higher priority. An important author stylesheet declaration can win over a normal ID rule or a normal inline declaration.
- **How are conflicts resolved?** For competing stylesheet declarations, the cascade first considers origin, importance, and layer. If those criteria tie, compare specificity. The later declaration wins when all earlier criteria also tie, including scoping proximity when relevant.
- **Why use ID selectors sparingly in stylesheets?** Their high specificity makes later overrides harder. Reusable class rules make styles easier to change and debug.
- **How do you customize Bootstrap?** In the HTML `<head>`, link your CSS after Bootstrap. For normal rules in the same layer, use a matching selector with equal or greater specificity. A class you own, such as `blog-button`, lets you target just the intended component.

[MDN — `!important`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/important)
