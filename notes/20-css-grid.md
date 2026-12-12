# 20 CSS Grid

Course time 03:36:59–03:48:30 · [Watch lesson](https://master.dev/courses/web-development-v3/css-grid/)

## Putting blog posts on a grid

I can put the menu links in a Flexbox row and give the blog posts shared column lines with Grid. I add `display: grid` to the wrapper. Its direct children become grid items. In this example the browser places the first two posts in the first row and the third and fourth directly beneath them.

**HTML**

```html
<section class="post-grid" aria-label="Recent posts">
  <article>HTML basics</article>
  <article>CSS Box Model</article>
  <article>Flexbox notes</article>
  <article>Learning Grid</article>
</section>
```

**CSS**

```css
.post-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem 0.75rem;
}
.post-grid > article {
  padding: 1rem;
  border: 1px solid #94a3b8;
}
```

`grid-template-columns` sets the number and width of the explicit columns. I only defined columns, so the browser creates rows as needed. I can use `grid-template-rows` when I want to define row heights myself.

## Reading fr and gaps

I read `fr` as a share of the available space. `1fr 1fr` gives two equal shares after accounting for the column gap, when the contents can fit. In `1fr 2fr`, the second track takes two shares. I can mix a fixed track and a flexible one with `12rem 1fr`.

In `gap: 1rem 0.75rem`, the first value is `row-gap` and the second is `column-gap`. One value sets both. The gaps sit between tracks. I use padding if I want room along the inside edge of the wrapper.

## Sketching a page with named areas

For a page with a heading, posts, a sidebar and a footer, I can draw the plan in `grid-template-areas`. Each quoted line is one row. I connect the direct children to that plan with `grid-area`. The CSS class is my selector, and the area name is the label in the plan.

**HTML**

```html
<div class="page">
  <header class="site-header">My blog</header>
  <main class="entries">Recent posts</main>
  <aside class="topics">Topics</aside>
  <footer class="site-footer">About this blog</footer>
</div>
```

**CSS**

```css
.page {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1rem;
  grid-template-areas:
    "masthead masthead"
    "posts    sidebar"
    "footer   .";
}
.site-header { grid-area: masthead; }
.entries     { grid-area: posts; }
.topics      { grid-area: sidebar; }
.site-footer { grid-area: footer; }
```

`masthead` repeats across the first row, so one header spans both columns. The dot marks an unnamed cell. It stays empty here because all the children have assigned areas. An extra child without a placement rule can still be placed in that cell automatically. Each template row needs the same number of cells, and repeated area names must form rectangles.

## Rearranging the same content on narrow screens

I can use the same HTML and area names for a single-column mobile layout. The media query changes both the widths and the area map. The original HTML already reads from the heading to the posts, sidebar and footer, which is also the order in the mobile layout.

**CSS**

```css
@media (max-width: 40rem) {
  .page {
    grid-template-columns: 1fr;
    grid-template-areas:
      "masthead"
      "posts"
      "sidebar"
      "footer";
  }
}
```

**Practice**

In DevTools, turn on the grid overlay for `.post-grid`. Change `1fr 1fr` to `1fr 2fr` and predict which column gets more space. Then narrow the named-area example and check where the sidebar goes.

## Lesson quiz review

- **How do I turn on Grid?** I set `display: grid` on the container. Its direct children become grid items.
- **What sets the columns?** `grid-template-columns` sets the sizes and number of the explicit columns.
- **What does fr mean?** A fractional share of the available track space. Column gaps use space before the flexible columns share what remains.
- **How do I add gutters?** Use `row-gap` between rows, `column-gap` between columns, or `gap` to set both.
- **Why is Grid useful compared with older layout approaches?** I can declare tracks and areas directly. The browser handles sizing and placement from that plan without manual margin calculations.
- **What does a dot mean in grid-template-areas?** An unnamed cell. It can remain empty or be filled by an item with automatic placement.

[Course notes — Grid](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/css/grid) · [MDN — Grid template areas](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Grid_template_areas) · [MDN — Auto-placement](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Auto-placement)
