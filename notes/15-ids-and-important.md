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

## Quick review

- One ID carries more specificity than any number of classes.
- A normal inline declaration takes precedence over normal author stylesheet rules. An important author stylesheet declaration takes precedence over a normal inline declaration.
- Keep reusable styles in classes and inspect the winning declaration before adding specificity.

[MDN — `!important`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/important)
